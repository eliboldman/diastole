import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";

import { sendToApple } from "@/lib/apple/send";
import { resendWorkoutToGarmin, sendWorkoutToGarmin } from "@/lib/garmin/training";
import { retireWorkout } from "@/lib/workouts/retire";
import type { Brick, PoolUnit, Sport, Step } from "@/lib/workouts/garmin-format";

// Applies and reverts Spotter changes with the service role. Callers have already checked who is
// asking: the athlete for their own row (the update is also pinned to athlete_id), or their coach.
// Devices get the change the same way coach edits do: Garmin delete + resend, Apple at next sync.

export type Snapshot = { title: string; sport: Sport; scheduled_date: string; description: string | null; steps: Step[]; brick?: Brick; pool_length?: number | null; pool_unit?: PoolUnit | null; deleted?: boolean };
export type ChangeRow = { id: string; athlete_id: string; coach_id: string | null; workout_id: string | null; kind: string; summary: string; before: Snapshot | null; after: Snapshot };

type Admin = SupabaseClient;
const COLS = "id, athlete_id, title, sport, scheduled_date, description, steps, brick, status, pool_length, pool_unit, deleted_at, external_id";

async function device(admin: Admin, athleteId: string) {
  const { data } = await admin.from("device_connections").select("source").eq("athlete_id", athleteId).maybeSingle();
  return (data?.source ?? null) as "garmin" | "apple" | null;
}

async function version(admin: Admin, w: { id: string } & Snapshot, change: string, by: string) {
  const { data: last } = await admin.from("workout_versions").select("version").eq("workout_id", w.id).order("version", { ascending: false }).limit(1).maybeSingle();
  await admin.from("workout_versions").insert({
    workout_id: w.id,
    version: (last?.version ?? 0) + 1,
    change: change.slice(0, 200),
    title: w.title,
    sport: w.sport,
    scheduled_date: w.scheduled_date,
    description: w.description,
    steps: w.steps,
    brick: w.brick ?? null,
    pool_length: w.pool_length ?? null,
    pool_unit: w.pool_unit ?? null,
    created_by: by,
  });
}

/** Put an edited workout back on the watch. Returns a note for the athlete, or "" when nothing to do. */
async function resync(admin: Admin, w: { id: string; athlete_id: string; status: string }): Promise<string> {
  if (w.status !== "sent") return "";
  const d = await device(admin, w.athlete_id);
  if (d !== "garmin") return "";
  try {
    await resendWorkoutToGarmin(w.id);
    return "";
  } catch (e) {
    return ` Saved, but Garmin didn't take the update yet: ${(e as Error).message}`;
  }
}

/** Overwrite a workout with a snapshot (an edit, a move, or a revert). Pinned to the athlete. */
async function writeSnapshot(admin: Admin, athleteId: string, workoutId: string, s: Snapshot, label: string, by: string): Promise<string | null> {
  const { data } = await admin.from("planned_workouts").select(COLS).eq("id", workoutId).eq("athlete_id", athleteId).maybeSingle();
  if (!data) return "That workout is gone.";
  if (data.status === "completed") return "That workout is already done.";
  const wasDeleted = !!data.deleted_at;
  const patch = {
    title: s.title,
    sport: s.sport,
    scheduled_date: s.scheduled_date,
    description: s.description,
    steps: s.steps,
    brick: s.brick ?? null, // a replaced session doesn't keep the old brick run
    ...(s.sport === "swim" ? {} : { pool_length: null, pool_unit: null }),
    ...(wasDeleted ? { deleted_at: null, removal_status: null, removal_error: null } : {}),
  };
  const { error } = await admin.from("planned_workouts").update(patch).eq("id", workoutId).eq("athlete_id", athleteId);
  if (error) return error.message;
  await version(admin, { id: workoutId, ...s, brick: s.brick ?? null, pool_length: s.sport === "swim" ? data.pool_length : null, pool_unit: s.sport === "swim" ? data.pool_unit : null }, label, by);
  if (wasDeleted && data.status === "sent") {
    // Restored after a removal: back on the watch.
    const d = await device(admin, athleteId);
    if (d === "garmin") await sendWorkoutToGarmin(workoutId).catch(() => {});
    return null;
  }
  await resync(admin, { id: workoutId, athlete_id: athleteId, status: data.status });
  return null;
}

/** A new session on the athlete's calendar, approved and sent like a coach's. */
async function addWorkout(admin: Admin, athleteId: string, coachId: string, s: Snapshot): Promise<{ id: string } | { error: string }> {
  const { data, error } = await admin
    .from("planned_workouts")
    .insert({ athlete_id: athleteId, coach_id: coachId, title: s.title, sport: s.sport, scheduled_date: s.scheduled_date, description: s.description, steps: s.steps, status: "approved", approved_at: new Date().toISOString() })
    .select("id")
    .single();
  if (error || !data) return { error: error?.message ?? "Couldn't add it." };
  const d = await device(admin, athleteId);
  if (d === "garmin") await sendWorkoutToGarmin(data.id).catch(() => {});
  else if (d === "apple") await sendToApple(admin as never, data.id);
  await version(admin, { id: data.id, ...s }, "added by Spotter", athleteId);
  return { id: data.id };
}

/** Do one change. Returns the workout id it touched (a new one for an add), or an error. */
export async function applyRow(admin: Admin, row: ChangeRow, by: string): Promise<{ workoutId: string } | { error: string }> {
  if (row.kind === "add") {
    const r = await addWorkout(admin, row.athlete_id, row.coach_id ?? row.athlete_id, row.after);
    return "error" in r ? r : { workoutId: r.id };
  }
  if (!row.workout_id) return { error: "Nothing to change." };
  if (row.kind === "remove") {
    const { data } = await admin.from("planned_workouts").select("id").eq("id", row.workout_id).eq("athlete_id", row.athlete_id).maybeSingle();
    if (!data) return { error: "That workout is gone." };
    const r = await retireWorkout(admin as never, row.workout_id);
    return r.ok ? { workoutId: row.workout_id } : { error: r.error ?? "Couldn't take it off the watch." };
  }
  const err = await writeSnapshot(admin, row.athlete_id, row.workout_id, row.after, `Spotter: ${row.summary}`, by);
  return err ? { error: err } : { workoutId: row.workout_id };
}

/** Undo one applied change: the workout goes back to exactly how it was. */
export async function revertRow(admin: Admin, row: ChangeRow, by: string): Promise<string | null> {
  if (!row.workout_id) return "Nothing to undo.";
  if (row.kind === "add") {
    const { data } = await admin.from("planned_workouts").select("id").eq("id", row.workout_id).eq("athlete_id", row.athlete_id).maybeSingle();
    if (!data) return null;
    const r = await retireWorkout(admin as never, row.workout_id);
    return r.ok ? null : (r.error ?? "Couldn't take it off the watch.");
  }
  if (!row.before) return "Nothing to undo.";
  return writeSnapshot(admin, row.athlete_id, row.workout_id, row.before, `Reverted Spotter: ${row.summary}`, by);
}
