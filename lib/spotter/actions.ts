"use server";

import { revalidatePath } from "next/cache";

import { applyRow, revertRow, type ChangeRow } from "@/lib/spotter/apply";
import { loadContext, sessionOf } from "@/lib/spotter/context";
import { guard, weekStart } from "@/lib/spotter/guard";
import { notifyCoach, runSpotter, type SpotterAnswer, type Turn } from "@/lib/spotter/run";
import { createAdminClient, createClient, requireCoach, requireUser } from "@/lib/supabase/server";

// Spotter's server actions. Who may act is always taken from the session: an athlete acts only on
// rows with their own athlete_id; a coach only on their athletes' rows (row-level security).

const UUID = /^[0-9a-f-]{36}$/i;
const COLS = "id, athlete_id, coach_id, workout_id, kind, summary, before, after, status, created_at, plan_change_id";
type Result = { ok: true; message: string } | { ok: false; error: string };

function refresh(athleteId: string) {
  revalidatePath("/me");
  revalidatePath("/calendar");
  revalidatePath("/spotter");
  revalidatePath(`/athlete/${athleteId}`);
}

/** The athlete talks to Spotter. */
export async function askSpotter(input: { text: string; history: Turn[]; workoutId?: string | null }): Promise<SpotterAnswer> {
  const me = await requireUser();
  if (me.role === "dietitian") return { ok: false, error: "Spotter is for athletes." };
  const history = Array.isArray(input.history) ? input.history.slice(-20) : [];
  const r = await runSpotter(me, { text: String(input.text ?? ""), history, workoutId: input.workoutId && UUID.test(input.workoutId) ? input.workoutId : null });
  if (r.ok && r.cards.some((c) => c.status === "applied")) refresh(me.id);
  return r;
}

/** Suggest mode: the athlete taps Do it. The guardrails run again on the calendar as it is now. */
export async function confirmSpotterChange(id: string): Promise<Result> {
  const me = await requireUser();
  if (!UUID.test(id)) return { ok: false, error: "Not found." };
  const admin = createAdminClient();
  const { data } = await admin.from("spotter_changes").select(COLS).eq("id", id).eq("athlete_id", me.id).maybeSingle();
  if (!data || data.status !== "proposed") return { ok: false, error: "That change was already handled." };
  if (Date.now() - Date.parse(data.created_at) > 24 * 3_600_000) {
    await admin.from("spotter_changes").update({ status: "dismissed" }).eq("id", id);
    return { ok: false, error: "That suggestion is more than a day old. Ask again." };
  }
  const ctx = await loadContext(me);
  if (ctx.mode === "off") return { ok: false, error: "Spotter is turned off for you right now." };

  const row = data as unknown as ChangeRow & { status: string };
  const w = row.workout_id ? ctx.workouts.get(row.workout_id) : null;
  const s = sessionOf({ id: row.workout_id ?? "new", title: row.after.title, sport: row.after.sport, scheduled_date: row.after.scheduled_date, steps: row.after.steps, status: "approved", plan_meta: w?.plan_meta ?? null, test_kind: row.kind === "replace" ? null : (w?.test_kind ?? null), pool_length: null, pool_unit: null }, ctx.facts.zones as never);
  const [v] = guard([{ kind: row.kind as never, workoutId: row.workout_id, date: row.after.scheduled_date, after: row.kind === "remove" ? null : { minutes: s.minutes, load: s.load, hard: s.hard } }], ctx.guard);
  // The workout changed since Spotter suggested this: don't write over it.
  if (w && row.before && (w.scheduled_date !== row.before.scheduled_date || JSON.stringify(w.steps) !== JSON.stringify(row.before.steps) || w.title !== row.before.title)) {
    await admin.from("spotter_changes").update({ status: "dismissed", reasons: ["The session changed since this was suggested."] }).eq("id", id);
    return { ok: false, error: "That session changed since Spotter suggested this. Ask again." };
  }
  if (v.status === "block" || (v.status === "coach" && ctx.coachId)) {
    await admin.from("spotter_changes").update({ status: "blocked", reasons: v.reasons }).eq("id", id);
    return { ok: false, error: v.reasons.join(" ") || "That can't happen right now." };
  }

  const res = await applyRow(admin, row, me.id);
  if ("error" in res) return { ok: false, error: res.error };
  await admin.from("spotter_changes").update({ status: "applied", applied_at: new Date().toISOString(), workout_id: res.workoutId }).eq("id", id);
  await notifyCoach(admin, me, ctx.coachId);
  refresh(me.id);
  return { ok: true, message: "Done. Your calendar and watch are updated." };
}

export async function dismissSpotterChange(id: string): Promise<Result> {
  const me = await requireUser();
  if (!UUID.test(id)) return { ok: false, error: "Not found." };
  await createAdminClient().from("spotter_changes").update({ status: "dismissed" }).eq("id", id).eq("athlete_id", me.id).eq("status", "proposed");
  return { ok: true, message: "Kept as planned." };
}

/** The athlete undoes a change Spotter made for them. */
export async function undoSpotterChange(id: string): Promise<Result> {
  const me = await requireUser();
  if (!UUID.test(id)) return { ok: false, error: "Not found." };
  const admin = createAdminClient();
  const { data } = await admin.from("spotter_changes").select(COLS).eq("id", id).eq("athlete_id", me.id).maybeSingle();
  if (!data || data.status !== "applied") return { ok: false, error: "Nothing to undo." };
  const err = await revertRow(admin, data as unknown as ChangeRow, me.id);
  if (err) return { ok: false, error: err };
  await admin.from("spotter_changes").update({ status: "reverted", reverted_at: new Date().toISOString(), reverted_by: me.id }).eq("id", id);
  await notifyCoach(admin, me, me.coach_id && me.coach_id !== me.id ? me.coach_id : null);
  refresh(me.id);
  return { ok: true, message: "Undone. It's back the way it was." };
}

/** The coach reverts a Spotter change in one tap. */
export async function revertSpotterChange(id: string): Promise<Result> {
  const coach = await requireCoach();
  if (!UUID.test(id)) return { ok: false, error: "Not found." };
  const supabase = await createClient();
  // Row-level security: only the coach's own athletes' rows come back.
  const { data } = await supabase.from("spotter_changes").select(COLS).eq("id", id).maybeSingle();
  if (!data || data.status !== "applied") return { ok: false, error: "Nothing to revert." };
  const admin = createAdminClient();
  const err = await revertRow(admin, data as unknown as ChangeRow, coach.id);
  if (err) return { ok: false, error: err };
  await admin.from("spotter_changes").update({ status: "reverted", reverted_at: new Date().toISOString(), reverted_by: coach.id }).eq("id", id);
  await admin.rpc("server_notify", {
    p_user: data.athlete_id,
    p_kind: "workout_changed",
    p_title: "Coach put a session back",
    p_body: `“${data.summary}” was undone. Your calendar and watch have the original.`,
    p_href: "/calendar",
    p_key: `spotter_revert:${id}`,
  });
  refresh(data.athlete_id);
  return { ok: true, message: "Reverted. It's back to your plan." };
}

/** The coach sets how much Spotter may do for one athlete. */
export async function setSpotterMode(athleteId: string, mode: "off" | "suggest" | "auto"): Promise<Result> {
  const coach = await requireCoach();
  if (!UUID.test(athleteId) || !["off", "suggest", "auto"].includes(mode)) return { ok: false, error: "Something's off." };
  const supabase = await createClient();
  const { data: p } = await supabase.from("profiles").select("id, coach_id").eq("id", athleteId).maybeSingle();
  if (!p || p.coach_id !== coach.id) return { ok: false, error: "That athlete isn't yours." };
  const { error } = await supabase.from("athlete_coaching").upsert({ athlete_id: athleteId, coach_id: coach.id, spotter_mode: mode }, { onConflict: "athlete_id" });
  if (error) return { ok: false, error: error.message };
  revalidatePath(`/athlete/${athleteId}`);
  return { ok: true, message: mode === "off" ? "Spotter is off for them." : mode === "suggest" ? "Spotter suggests; they confirm each change." : "Spotter makes allowed changes on its own." };
}

/** After pain talk: rest is always allowed, even on a key day. Today's open sessions come off (undoable). */
export async function restToday(): Promise<Result> {
  const me = await requireUser();
  const ctx = await loadContext(me);
  const admin = createAdminClient();
  const open = [...ctx.workouts.values()].filter((w) => w.scheduled_date === ctx.today && ["approved", "sent"].includes(w.status));
  if (!open.length) return { ok: true, message: "Nothing else is planned today. Rest up." };
  const batch = crypto.randomUUID();
  for (const w of open) {
    const before = { title: w.title, sport: w.sport, scheduled_date: w.scheduled_date, description: w.description, steps: w.steps ?? [] };
    const s = ctx.sessions.get(w.id);
    const { data: row } = await admin
      .from("spotter_changes")
      .insert({ athlete_id: me.id, coach_id: ctx.coachId, workout_id: w.id, batch_id: batch, kind: "remove", summary: `Rest today: ${w.title} off`.slice(0, 200), why: "Mentioned pain, so resting instead.", request: "", before, after: { ...before, deleted: true }, minutes_delta: -(s?.minutes ?? 0), load_delta: -(s?.load ?? 0), week_start: weekStart(ctx.today), status: "proposed", reasons: ["pain: rest is always allowed"] })
      .select("id")
      .single();
    if (!row) continue;
    const res = await applyRow(admin, { id: row.id, athlete_id: me.id, coach_id: ctx.coachId, workout_id: w.id, kind: "remove", summary: w.title, before, after: before }, me.id);
    await admin.from("spotter_changes").update("error" in res ? { status: "blocked", reasons: [res.error] } : { status: "applied", applied_at: new Date().toISOString() }).eq("id", row.id);
  }
  await notifyCoach(admin, me, ctx.coachId);
  refresh(me.id);
  return { ok: true, message: `Today's ${open.length === 1 ? "session is" : "sessions are"} off your calendar and watch. Rest up.` };
}
