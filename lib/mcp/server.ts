import "server-only";

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { sendToApple } from "@/lib/apple/send";
import { resendWorkoutToGarmin, sendWorkoutToGarmin } from "@/lib/garmin/training";
import { createAdminClient } from "@/lib/supabase/server";
import { leafToStep, type AiLeaf } from "@/lib/workouts/ai-steps";
import { describe } from "@/lib/workouts/describe";
import { validateSteps, type Pool, type Sport, type Step } from "@/lib/workouts/garmin-format";
import { annotate, stripRel, ZONE_COLUMNS, type RelZones } from "@/lib/workouts/relative";
import { retireWorkout } from "@/lib/workouts/retire";
import { cleanWeek, windowFor } from "@/lib/week-prefs";

// The Diastole MCP connector: the coach's own Claude (claude.ai and the Claude apps) reads everything
// and changes workouts the same way the coach's buttons do (versions kept, Garmin/Apple updated).
// Every workout tool is limited to the coach's own athletes. The route checks the token first.

export type McpCoach = { id: string; full_name: string | null };
type Admin = ReturnType<typeof createAdminClient>;

const INSTRUCTIONS = `Diastole is Eli's coaching platform (diastole.app) for a small group of endurance athletes (run, bike, swim, triathlon).
Start with get_overview (the roster with ids), then athlete_snapshot for one athlete. query_database runs read-only SQL over every table (public schema)
for anything else; list tables with: select table_name from information_schema.tables where table_schema='public'.
Key tables: profiles (athletes; role, coach_id, units, timezone), planned_workouts (the plan; status draft/approved/sent/completed/skipped; steps JSON; deleted_at = removed),
activities (completed sessions from Garmin/Apple), daily_wellness (HRV, resting HR, sleep, stress, body battery), readiness_scores (daily flags),
athlete_zones (ftp_w, threshold_speed_mps, threshold_hr, max_hr, css_sec_per_100m), athlete_goals, races, workout_library, workout_versions, messages/conversations,
body_weights, meal_logs, strength_logs, workout_checkins (RPE/feel after sessions), plan_templates/plan_applications.
Changing the plan: create_workout, update_workout, move_workout, delete_workout, send_workout. Rules from the coach:
- Bike workouts always use power targets (power_pct_ftp or power_watts), never heart rate.
- Never send a workout to an athlete's watch (send=true or send_workout) unless Eli has said to send it in this conversation. Drafts are fine.
- Sent workouts that you change are re-sent to the watch automatically; say so when you do it.`;

const Leaf = z.object({
  kind: z.literal("step"),
  intensity: z.enum(["WARMUP", "ACTIVE", "INTERVAL", "RECOVERY", "REST", "COOLDOWN", "MAIN"]),
  duration_type: z.enum(["time", "distance", "open", "sendoff"]).describe("open = until lap button; sendoff = swim rest that leaves on the clock"),
  seconds: z.number().optional().describe("for time and sendoff"),
  distance: z.number().optional().describe("for distance, in distance_unit"),
  distance_unit: z.enum(["m", "km", "yd", "mi"]).optional(),
  target_type: z.enum(["none", "hr_zone", "hr_range", "pace_range", "power_pct_ftp", "power_watts", "swim_effort", "swim_pace"]).default("none"),
  hr_zone: z.number().int().optional().describe("1-5"),
  low: z.number().optional().describe("bpm (hr_range), % of FTP (power_pct_ftp) or watts (power_watts)"),
  high: z.number().optional(),
  pace_fast: z.string().optional().describe("m:ss per pace_unit, faster end"),
  pace_slow: z.string().optional().describe("m:ss per pace_unit, slower end"),
  swim_effort: z.number().int().optional().describe("1-10"),
  swim_pace_per_100: z.string().optional().describe("m:ss per 100 of the pool's unit"),
  stroke: z.enum(["FREESTYLE", "BACKSTROKE", "BREASTSTROKE", "BUTTERFLY", "IM", "RIMO", "MIXED", "CHOICE"]).optional(),
  drill: z.enum(["KICK", "PULL"]).optional(),
  equipment: z.enum(["SWIM_FINS", "SWIM_KICKBOARD", "SWIM_PADDLES", "SWIM_PULL_BUOY", "SWIM_SNORKEL"]).optional(),
  note: z.string().optional().describe("short cue shown on the watch"),
});
const Repeat = z.object({ kind: z.literal("repeat"), times: z.number().int().min(1), steps: z.array(Leaf).min(1) });
const Steps = z.array(z.union([Leaf, Repeat])).min(1).describe("Workout steps in plain units; repeats hold leaf steps");
type LeafIn = z.infer<typeof Leaf>;
type StepIn = z.infer<typeof Leaf> | z.infer<typeof Repeat>;

const Date_ = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "YYYY-MM-DD");

const text = (v: unknown) => ({ content: [{ type: "text" as const, text: typeof v === "string" ? v : JSON.stringify(v, null, 1) }] });
const fail = (msg: string) => ({ content: [{ type: "text" as const, text: msg }], isError: true });
const daysAgo = (n: number) => new Date(Date.now() - n * 86400_000).toISOString().slice(0, 10);
const poolOf = (w: { pool_length: number | null; pool_unit: string | null }): Pool =>
  w.pool_length && w.pool_unit ? { length: Number(w.pool_length), unit: w.pool_unit as "METER" | "YARD" } : null;

function toLeaf(s: LeafIn): AiLeaf {
  return {
    kind: "step",
    intensity: s.intensity,
    duration_type: s.duration_type,
    seconds: s.seconds ?? null,
    distance: s.distance ?? null,
    distance_unit: s.distance_unit ?? null,
    target_type: s.target_type,
    hr_zone: s.hr_zone ?? null,
    low: s.low ?? null,
    high: s.high ?? null,
    pace_fast: s.pace_fast ?? null,
    pace_slow: s.pace_slow ?? null,
    swim_effort: s.swim_effort ?? null,
    swim_pace_per_100: s.swim_pace_per_100 ?? null,
    stroke: s.stroke ?? null,
    drill: s.drill ?? null,
    equipment: s.equipment ?? null,
    note: s.note ?? null,
  };
}

function convert(steps: StepIn[], ctx: { paceUnit: "mi" | "km"; ftp: number | null; pool: Pool }): Step[] | string {
  const leaves = steps.flatMap((s) => (s.kind === "repeat" ? s.steps : [s]));
  if (!ctx.ftp && leaves.some((l) => l.target_type === "power_pct_ftp")) return "This athlete has no FTP in Diastole yet: use power_watts, or set their FTP first.";
  const out = steps.map((s) => (s.kind === "repeat" ? { kind: "repeat" as const, times: s.times, steps: s.steps.map((l) => leafToStep(toLeaf(l), ctx)) } : leafToStep(toLeaf(s), ctx)));
  // A target that didn't convert (missing low/high, bad m:ss) would silently vanish from the watch.
  const outLeaves = out.flatMap((s) => (s.kind === "repeat" ? s.steps : [s])) as { target?: unknown }[];
  const lost = leaves.findIndex((l, i) => l.target_type !== "none" && !outLeaves[i]?.target);
  if (lost >= 0) return `Step ${lost + 1} (counting inside repeats): its ${leaves[lost].target_type} target is missing values (low/high, hr_zone 1-5, pace m:ss, swim_effort 1-10).`;
  return out;
}

function refresh(athleteId: string, workoutId?: string) {
  try {
    revalidatePath(`/athlete/${athleteId}`);
    if (workoutId) revalidatePath(`/athlete/${athleteId}/workouts/${workoutId}`);
    revalidatePath("/workouts");
    revalidatePath("/dashboard");
    revalidatePath("/calendar");
  } catch {
    // Revalidation is best effort outside a page render.
  }
}

async function myAthlete(admin: Admin, coach: McpCoach, athleteId: string) {
  const { data } = await admin.from("profiles").select("id, full_name, coach_id, units, timezone, is_test").eq("id", athleteId).maybeSingle();
  if (!data || (data.coach_id !== coach.id && data.id !== coach.id)) return null;
  return data as { id: string; full_name: string | null; coach_id: string | null; units: "mi" | "km" | null; timezone: string; is_test: boolean };
}

const WCOLS = "id, athlete_id, coach_id, title, sport, scheduled_date, start_time, description, why, steps, brick, strength, status, approved_at, sent_at, external_id, deleted_at, pool_length, pool_unit";
type WRow = {
  id: string; athlete_id: string; coach_id: string; title: string; sport: string; scheduled_date: string; start_time: string | null; description: string | null; why: string | null;
  steps: Step[]; brick: unknown; strength: unknown; status: string; approved_at: string | null; sent_at: string | null; external_id: string | null; deleted_at: string | null;
  pool_length: number | null; pool_unit: string | null;
};

async function myWorkout(admin: Admin, coach: McpCoach, id: string) {
  const { data } = await admin.from("planned_workouts").select(WCOLS).eq("id", id).maybeSingle();
  const w = data as WRow | null;
  if (!w || !(await myAthlete(admin, coach, w.athlete_id))) return null;
  return w;
}

function readable(w: WRow, paceUnit: "mi" | "km") {
  const steps = Array.isArray(w.steps) ? w.steps : [];
  return {
    id: w.id, athlete_id: w.athlete_id, date: w.scheduled_date, start_time: w.start_time, sport: w.sport, title: w.title, status: w.status,
    description: w.description, why: w.why, pool: poolOf(w), on_device: !!w.external_id || w.status === "sent", deleted: !!w.deleted_at,
    plan: w.sport === "strength" ? w.strength : describe(steps, paceUnit, poolOf(w), w.sport === "swim"),
  };
}

async function snapshot(admin: Admin, w: WRow, change: string, by: string) {
  const { data: last } = await admin.from("workout_versions").select("version").eq("workout_id", w.id).order("version", { ascending: false }).limit(1).maybeSingle();
  await admin.from("workout_versions").insert({
    workout_id: w.id, version: (last?.version ?? 0) + 1, change, title: w.title, sport: w.sport, scheduled_date: w.scheduled_date,
    description: w.description, steps: w.steps, brick: w.brick, pool_length: w.pool_length, pool_unit: w.pool_unit, created_by: by,
  });
}

async function deviceOf(admin: Admin, athleteId: string) {
  const { data } = await admin.from("device_connections").select("source").eq("athlete_id", athleteId).maybeSingle();
  return (data?.source ?? null) as "garmin" | "apple" | null;
}

/** After a sent workout changes: Garmin gets a fresh copy, Apple picks it up at the next app sync. */
async function resync(admin: Admin, w: WRow): Promise<string> {
  if (w.status !== "sent") return "";
  const device = await deviceOf(admin, w.athlete_id);
  if (device === "garmin") {
    try {
      await resendWorkoutToGarmin(w.id);
      return " Re-sent to Garmin; the watch gets it at its next sync.";
    } catch (e) {
      return ` Saved, but re-sending to Garmin failed: ${(e as Error).message}`;
    }
  }
  if (device === "apple") return " The athlete's iPhone app picks up the change at its next sync.";
  return "";
}

async function deliver(admin: Admin, workoutId: string, athleteId: string): Promise<string> {
  const device = await deviceOf(admin, athleteId);
  if (device === "garmin") {
    try {
      await sendWorkoutToGarmin(workoutId);
      return "Sent to Garmin. It appears on the watch after the next sync.";
    } catch (e) {
      return `Approved, but sending to Garmin failed: ${(e as Error).message}`;
    }
  }
  if (device === "apple") {
    const failed = await sendToApple(admin as never, workoutId);
    return failed ?? "Sent. It goes on their Apple Watch the next time they open the Diastole app.";
  }
  return "Approved. The athlete has no device connected yet.";
}

export function buildServer(coach: McpCoach) {
  const server = new McpServer({ name: "diastole", version: "1.0.0" }, { instructions: INSTRUCTIONS });
  const admin = createAdminClient();
  const ro = { readOnlyHint: true, openWorldHint: false };

  server.registerTool(
    "get_overview",
    { description: "Coaching guide plus the roster: every athlete with id, device, zones, goals, today's readiness and next race. Call this first.", inputSchema: {}, annotations: ro },
    async () => {
      const { data: athletes } = await admin.from("profiles").select("id, full_name, email, role, units, timezone, is_test, created_at").or(`coach_id.eq.${coach.id},id.eq.${coach.id}`).order("full_name");
      const ids = (athletes ?? []).map((a) => a.id);
      const today = new Date().toISOString().slice(0, 10);
      const [dev, zones, goals, ready, races] = await Promise.all([
        admin.from("device_connections").select("athlete_id, source, last_synced_at").in("athlete_id", ids),
        admin.from("athlete_zones").select(`athlete_id, ${ZONE_COLUMNS}`).in("athlete_id", ids),
        admin.from("athlete_goals").select("athlete_id, race_name, race_date, block_name, block_ends").in("athlete_id", ids),
        admin.from("readiness_scores").select("athlete_id, date, overall, note").in("athlete_id", ids).gte("date", daysAgo(2)).order("date", { ascending: false }),
        admin.from("races").select("athlete_id, name, race_date, priority, sport, distance_km").in("athlete_id", ids).gte("race_date", today).order("race_date"),
      ]);
      const by = <T extends { athlete_id: string }>(rows: T[] | null, id: string) => (rows ?? []).filter((r) => r.athlete_id === id);
      const roster = (athletes ?? []).map((a) => ({
        ...a,
        is_coach_self: a.id === coach.id,
        device: by(dev.data, a.id)[0] ?? null,
        zones: by(zones.data, a.id)[0] ?? null,
        goal: by(goals.data, a.id)[0] ?? null,
        readiness: by(ready.data, a.id)[0] ?? null,
        next_race: by(races.data, a.id)[0] ?? null,
      }));
      return text({ guide: INSTRUCTIONS, coach: coach.full_name, today, athletes: roster });
    },
  );

  server.registerTool(
    "athlete_snapshot",
    {
      description: "Everything current for one athlete: profile, zones, goals, races, recent wellness and readiness, recent activities, and planned workouts (past week to the next few weeks) in plain language.",
      inputSchema: { athlete_id: z.string().uuid(), days_back: z.number().int().min(1).max(90).default(14), days_ahead: z.number().int().min(0).max(120).default(21) },
      annotations: ro,
    },
    async ({ athlete_id, days_back, days_ahead }) => {
      const a = await myAthlete(admin, coach, athlete_id);
      if (!a) return fail("Not one of your athletes.");
      const from = daysAgo(days_back);
      const to = new Date(Date.now() + days_ahead * 86400_000).toISOString().slice(0, 10);
      const [zones, goals, races, wellness, ready, acts, plan, checkins, device] = await Promise.all([
        admin.from("athlete_zones").select(ZONE_COLUMNS).eq("athlete_id", a.id).maybeSingle(),
        admin.from("athlete_goals").select("*").eq("athlete_id", a.id).maybeSingle(),
        admin.from("races").select("id, name, race_date, sport, distance_km, goal_seconds, priority, notes").eq("athlete_id", a.id).gte("race_date", from).order("race_date"),
        admin.from("daily_wellness").select("date, hrv_ms, resting_hr, sleep_seconds, sleep_score, stress_avg, body_battery_high, body_battery_low, vo2_max, training_readiness").eq("athlete_id", a.id).gte("date", from).order("date"),
        admin.from("readiness_scores").select("date, overall, recovery, sleep, stress, load, note").eq("athlete_id", a.id).gte("date", from).order("date"),
        admin.from("activities").select("id, name, sport, start_time, duration_s, distance_m, avg_hr, max_hr, avg_power, normalized_power, avg_speed_mps, training_load, elevation_gain_m, planned_workout_id").eq("athlete_id", a.id).gte("start_time", from).order("start_time"),
        admin.from("planned_workouts").select(WCOLS).eq("athlete_id", a.id).is("deleted_at", null).gte("scheduled_date", from).lte("scheduled_date", to).order("scheduled_date"),
        admin.from("workout_checkins").select("*").eq("athlete_id", a.id).gte("created_at", from).order("created_at"),
        admin.from("device_connections").select("source, last_synced_at").eq("athlete_id", a.id).maybeSingle(),
      ]);
      const unit = a.units === "km" ? "km" : "mi";
      return text({
        athlete: a, device: device.data, zones: zones.data, goals: goals.data, races: races.data,
        wellness: wellness.data, readiness: ready.data, activities: acts.data, checkins: checkins.data ?? [],
        planned: ((plan.data ?? []) as WRow[]).map((w) => readable(w, unit)),
      });
    },
  );

  server.registerTool(
    "list_workouts",
    {
      description: "Planned workouts in a date range, for one athlete or all of them, with steps in plain language.",
      inputSchema: { athlete_id: z.string().uuid().optional(), from: Date_, to: Date_, include_deleted: z.boolean().default(false) },
      annotations: ro,
    },
    async ({ athlete_id, from, to, include_deleted }) => {
      let ids: string[];
      if (athlete_id) {
        if (!(await myAthlete(admin, coach, athlete_id))) return fail("Not one of your athletes.");
        ids = [athlete_id];
      } else {
        const { data } = await admin.from("profiles").select("id").or(`coach_id.eq.${coach.id},id.eq.${coach.id}`);
        ids = (data ?? []).map((r) => r.id);
      }
      let q = admin.from("planned_workouts").select(WCOLS).in("athlete_id", ids).gte("scheduled_date", from).lte("scheduled_date", to).order("scheduled_date").limit(500);
      if (!include_deleted) q = q.is("deleted_at", null);
      const { data, error } = await q;
      if (error) return fail(error.message);
      return text(((data ?? []) as WRow[]).map((w) => readable(w, "mi")));
    },
  );

  server.registerTool(
    "get_workout",
    { description: "One planned workout in full: raw steps JSON, plain-language steps, version history and the completed activity linked to it.", inputSchema: { workout_id: z.string().uuid() }, annotations: ro },
    async ({ workout_id }) => {
      const w = await myWorkout(admin, coach, workout_id);
      if (!w) return fail("Workout not found.");
      const [versions, act] = await Promise.all([
        admin.from("workout_versions").select("version, change, created_at, title, scheduled_date").eq("workout_id", w.id).order("version"),
        admin.from("activities").select("id, name, start_time, duration_s, distance_m, avg_hr, avg_power, normalized_power").eq("planned_workout_id", w.id),
      ]);
      return text({ ...readable(w, "mi"), raw_steps: w.steps, brick: w.brick, versions: versions.data, activities: act.data });
    },
  );

  server.registerTool(
    "query_database",
    {
      description:
        "Run one read-only SQL SELECT over Diastole's database (public schema, all rows, up to 500 rows returned). Use for anything the other tools don't cover: history, trends, nutrition, strength, messages, library, plans. Discover columns with information_schema.columns. Device/push tokens are not readable.",
      inputSchema: { sql: z.string().min(1).max(20000) },
      annotations: ro,
    },
    async ({ sql }) => {
      const { data, error } = await admin.rpc("mcp_read_sql", { q: sql });
      if (error) return fail(`SQL error: ${error.message}`);
      return text(data);
    },
  );

  server.registerTool(
    "create_workout",
    {
      description:
        "Add a run, bike or swim workout to an athlete's plan. Saved as a draft unless send=true, which approves it and sends it to the athlete's Garmin/Apple watch (only when Eli has said to send). Paces are m:ss per pace_unit. Bike targets must be power.",
      inputSchema: {
        athlete_id: z.string().uuid(),
        date: Date_,
        sport: z.enum(["run", "bike", "swim"]),
        title: z.string().min(1).max(80),
        description: z.string().max(1000).optional().describe("message the athlete sees"),
        why: z.string().max(400).optional().describe("one or two sentences: what the session is for"),
        steps: Steps,
        pace_unit: z.enum(["mi", "km"]).optional().describe("unit for pace_fast/pace_slow; defaults to the athlete's units"),
        pool_length: z.number().min(10).max(100).optional().describe("swims"),
        pool_unit: z.enum(["METER", "YARD"]).optional().describe("swims"),
        start_time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/).optional().describe("HH:MM; default the athlete's training window"),
        send: z.boolean().default(false),
      },
    },
    async (input) => {
      const a = await myAthlete(admin, coach, input.athlete_id);
      if (!a) return fail("Not one of your athletes.");
      const pool: Pool = input.sport === "swim" && input.pool_length && input.pool_unit ? { length: input.pool_length, unit: input.pool_unit } : null;
      const [{ data: zones }, { data: wk }] = await Promise.all([
        admin.from("athlete_zones").select(ZONE_COLUMNS).eq("athlete_id", a.id).maybeSingle(),
        admin.from("athlete_week").select("days").eq("athlete_id", a.id).maybeSingle(),
      ]);
      const z_ = zones as (RelZones & { ftp_w?: number | null }) | null;
      if (input.sport === "bike" && input.steps.some((s) => (s.kind === "repeat" ? s.steps : [s]).some((l) => l.target_type.startsWith("hr") || l.target_type === "pace_range")))
        return fail("Bike workouts use power targets only (power_pct_ftp or power_watts).");
      const steps = convert(input.steps, { paceUnit: input.pace_unit ?? (a.units === "km" ? "km" : "mi"), ftp: z_?.ftp_w ?? null, pool });
      if (typeof steps === "string") return fail(steps);
      const errors = validateSteps(steps, 0, input.sport as Sport, pool);
      if (errors.length) return fail([...new Set(errors)].join(" "));
      const start = input.start_time ?? windowFor(cleanWeek(wk?.days), input.date)?.start ?? null;
      const { data: row, error } = await admin
        .from("planned_workouts")
        .insert({
          athlete_id: a.id, coach_id: coach.id, title: input.title.trim(), sport: input.sport, scheduled_date: input.date,
          description: input.description?.trim() || null, steps: annotate(stripRel(steps), z_, pool), brick: null, strength: null, start_time: start,
          pool_length: pool?.length ?? null, pool_unit: pool?.unit ?? null, status: "draft",
          ...(input.why?.trim() ? { why: input.why.replace(/\s+/g, " ").trim(), why_updated_at: new Date().toISOString() } : {}),
        })
        .select(WCOLS)
        .single();
      if (error || !row) return fail(error?.message ?? "Couldn't save.");
      const w = row as WRow;
      await snapshot(admin, w, "created (Claude connector)", coach.id);
      let message = "Saved as a draft. Eli can review and send it from diastole.app, or ask to send it.";
      if (input.send) {
        await admin.from("planned_workouts").update({ status: "approved", approved_at: new Date().toISOString() }).eq("id", w.id);
        message = await deliver(admin, w.id, a.id);
      }
      refresh(a.id, w.id);
      return text({ message, workout: readable({ ...w, steps }, a.units === "km" ? "km" : "mi") });
    },
  );

  server.registerTool(
    "update_workout",
    {
      description:
        "Change a planned workout's title, description, why and/or steps (steps replace the whole list). A version is kept. If it was already on the athlete's watch it is re-sent automatically.",
      inputSchema: {
        workout_id: z.string().uuid(),
        title: z.string().min(1).max(80).optional(),
        description: z.string().max(1000).optional(),
        why: z.string().max(400).optional(),
        steps: Steps.optional(),
        pace_unit: z.enum(["mi", "km"]).optional(),
        change_note: z.string().max(120).optional().describe("short label for the version history"),
      },
    },
    async (input) => {
      const w = await myWorkout(admin, coach, input.workout_id);
      if (!w || w.deleted_at) return fail("Workout not found.");
      if (w.status === "completed") return fail("That workout is already done.");
      const a = (await myAthlete(admin, coach, w.athlete_id))!;
      const patch: Record<string, unknown> = {};
      let steps = w.steps;
      if (input.steps) {
        if (w.sport === "strength") return fail("Strength workouts don't use steps.");
        if (w.sport === "bike" && input.steps.some((s) => (s.kind === "repeat" ? s.steps : [s]).some((l) => l.target_type.startsWith("hr") || l.target_type === "pace_range")))
          return fail("Bike workouts use power targets only.");
        const { data: zones } = await admin.from("athlete_zones").select(ZONE_COLUMNS).eq("athlete_id", w.athlete_id).maybeSingle();
        const z_ = zones as (RelZones & { ftp_w?: number | null }) | null;
        const converted = convert(input.steps, { paceUnit: input.pace_unit ?? (a.units === "km" ? "km" : "mi"), ftp: z_?.ftp_w ?? null, pool: poolOf(w) });
        if (typeof converted === "string") return fail(converted);
        const errors = validateSteps(converted, 0, w.sport as Sport, poolOf(w));
        if (errors.length) return fail([...new Set(errors)].join(" "));
        steps = annotate(stripRel(converted), z_, poolOf(w));
        patch.steps = steps;
      }
      if (input.title) patch.title = input.title.trim();
      if (input.description !== undefined) patch.description = input.description.trim() || null;
      if (input.why !== undefined) Object.assign(patch, { why: input.why.replace(/\s+/g, " ").trim() || null, why_updated_at: input.why.trim() ? new Date().toISOString() : null });
      if (!Object.keys(patch).length) return fail("Nothing to change.");
      const { error } = await admin.from("planned_workouts").update(patch).eq("id", w.id);
      if (error) return fail(error.message);
      const updated = { ...w, ...patch, steps } as WRow;
      await snapshot(admin, updated, input.change_note ?? "edited (Claude connector)", coach.id);
      const extra = patch.steps || patch.title || patch.description !== undefined ? await resync(admin, updated) : "";
      refresh(w.athlete_id, w.id);
      return text({ message: `Updated.${extra}`, workout: readable(updated, a.units === "km" ? "km" : "mi") });
    },
  );

  server.registerTool(
    "move_workout",
    { description: "Reschedule a planned workout to another date. If it was on the watch it is re-sent for the new date.", inputSchema: { workout_id: z.string().uuid(), date: Date_ } },
    async ({ workout_id, date }) => {
      const w = await myWorkout(admin, coach, workout_id);
      if (!w || w.deleted_at) return fail("Workout not found.");
      if (w.status === "completed") return fail("That workout is already done.");
      if (w.scheduled_date === date) return fail("It's already on that date.");
      const { error } = await admin.from("planned_workouts").update({ scheduled_date: date }).eq("id", w.id);
      if (error) return fail(error.message);
      const updated = { ...w, scheduled_date: date };
      await snapshot(admin, updated, `rescheduled from ${w.scheduled_date} (Claude connector)`, coach.id);
      const extra = await resync(admin, updated);
      refresh(w.athlete_id, w.id);
      return text(`Moved "${w.title}" from ${w.scheduled_date} to ${date}.${extra}`);
    },
  );

  server.registerTool(
    "send_workout",
    { description: "Approve a draft and send it to the athlete's watch (Garmin or Apple). Only when Eli has said to send it.", inputSchema: { workout_id: z.string().uuid() } },
    async ({ workout_id }) => {
      const w = await myWorkout(admin, coach, workout_id);
      if (!w || w.deleted_at) return fail("Workout not found.");
      if (w.status === "sent") return fail("Already sent.");
      if (w.status !== "draft" && w.status !== "approved") return fail(`Can't send a ${w.status} workout.`);
      if (w.status === "draft") await admin.from("planned_workouts").update({ status: "approved", approved_at: new Date().toISOString() }).eq("id", w.id);
      const message = await deliver(admin, w.id, w.athlete_id);
      refresh(w.athlete_id, w.id);
      return text(message);
    },
  );

  server.registerTool(
    "delete_workout",
    {
      description: "Remove a planned workout from the plan and from the athlete's watch. It lands in Recently removed on diastole.app, where Eli can undo it.",
      inputSchema: { workout_id: z.string().uuid() },
      annotations: { destructiveHint: true },
    },
    async ({ workout_id }) => {
      const w = await myWorkout(admin, coach, workout_id);
      if (!w) return fail("Workout not found.");
      if (w.deleted_at) return text("Already removed.");
      const r = await retireWorkout(admin as never, w.id);
      refresh(w.athlete_id, w.id);
      return r.ok ? text(`Removed "${w.title}" (${w.scheduled_date}).`) : fail(`Removed from the plan, but not from the watch yet: ${r.error}`);
    },
  );

  return server;
}
