import "server-only";

import { guideForAi } from "@/lib/ai/redact-numbers";
import { redTrend } from "@/lib/autocoach/week-call";
import { createAdminClient, type Profile } from "@/lib/supabase/server";
import { isKeySession } from "@/lib/training/alerts";
import { getLoad } from "@/lib/training/load-data";
import { cleanWeek, weekForPrompt } from "@/lib/week-prefs";
import type { Brick, Pool, PoolUnit, Sport, Step } from "@/lib/workouts/garmin-format";
import { sealed, titleFor } from "@/lib/workouts/mystery";
import { summarize, workoutTotals } from "@/lib/workouts/totals";
import { addDays, estimateLoad, weekStart, type Flag, type GuardCtx, type Session } from "@/lib/spotter/guard";

// Everything Spotter knows about one athlete, read with the service role but always filtered by
// the signed-in athlete's own id (never an id from the model or the browser). Two outputs: the
// facts Claude reasons from, and the numbers the guardrails check against.

export type SpotterMode = "off" | "suggest" | "auto";
export type Workout = {
  id: string;
  title: string;
  sport: Sport;
  scheduled_date: string;
  description: string | null;
  steps: Step[];
  status: string;
  brick: Brick;
  pool_length: number | null;
  pool_unit: PoolUnit | null;
  plan_meta: { is_key?: boolean; week_type?: string; category?: string } | null;
  test_kind: string | null;
  coach_id: string | null;
  external_id: string | null;
  mystery?: boolean | null;
  revealed_at?: string | null;
};
export type SpotterContext = {
  me: Profile;
  coachId: string | null; // null = self-coached
  coachFirst: string;
  mode: SpotterMode;
  today: string;
  tz: string;
  units: "mi" | "km";
  workouts: Map<string, Workout>;
  sessions: Map<string, Session>;
  guard: GuardCtx;
  philosophy: string | null;
  facts: Record<string, unknown>; // what Claude sees
  paused: boolean;
};

const DAY = 86_400_000;
const COLS = "id, title, sport, scheduled_date, description, steps, status, brick, pool_length, pool_unit, plan_meta, test_kind, coach_id, external_id, mystery, revealed_at";
const avg = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null);
const weekday = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
const fam = (s: string | null) => (/swim/i.test(s ?? "") ? "swim" : /run|treadmill|track|trail/i.test(s ?? "") ? "run" : /cycl|bike|ride|spin/i.test(s ?? "") ? "bike" : "other");
export const poolOf = (w: { pool_length: number | null; pool_unit: PoolUnit | null }): Pool => (w.pool_length && w.pool_unit ? { length: Number(w.pool_length), unit: w.pool_unit } : null);

/** Minutes, load and hard/key flags for one workout, as the guardrails count them. */
export function sessionOf(w: Pick<Workout, "id" | "title" | "sport" | "scheduled_date" | "steps" | "status" | "plan_meta" | "test_kind" | "pool_length" | "pool_unit">, zones: { ftp_w?: number | null; threshold_speed_mps?: number | null } | null): Session {
  const t = workoutTotals(w.steps ?? [], w.sport, poolOf(w), zones);
  const intervals = (w.steps ?? []).some((s) => s.kind === "repeat" && s.steps.some((c) => c.kind === "step" && c.intensity === "INTERVAL"));
  const hard = !!w.test_kind || t.hardSeconds >= 8 * 60 || intervals;
  const key = w.plan_meta?.is_key === true || !!w.test_kind || (!w.plan_meta && isKeySession(w.title, w.steps ?? [], w.sport));
  return {
    id: w.id,
    date: w.scheduled_date,
    minutes: Math.round(t.seconds / 60),
    load: estimateLoad(t.seconds, t.hardSeconds),
    hard,
    key,
    test: !!w.test_kind,
    done: ["completed", "skipped"].includes(w.status),
  };
}

export async function loadContext(me: Profile): Promise<SpotterContext> {
  const admin = createAdminClient();
  const tz = me.timezone || "America/Chicago";
  const today = new Date().toLocaleDateString("en-CA", { timeZone: tz });
  const from = weekStart(today);
  const to = addDays(today, 14);
  const coachId = me.coach_id && me.coach_id !== me.id ? me.coach_id : null;
  const since84 = new Date(Date.now() - 84 * DAY).toISOString();

  const [coachRow, settings, coaching, week, zones, readiness, wellness, acts, checkins, races, planned, applied, pause] = await Promise.all([
    coachId ? admin.from("profiles").select("full_name").eq("id", coachId).maybeSingle() : Promise.resolve({ data: null }),
    me.coach_id ? admin.from("coach_settings").select("philosophy").eq("coach_id", me.coach_id).maybeSingle() : Promise.resolve({ data: null }),
    admin.from("athlete_coaching").select("notes, spotter_mode").eq("athlete_id", me.id).maybeSingle(),
    admin.from("athlete_week").select("days").eq("athlete_id", me.id).maybeSingle(),
    admin.from("athlete_zones").select("ftp_w, threshold_speed_mps, css_sec_per_100m, max_hr, threshold_hr").eq("athlete_id", me.id).maybeSingle(),
    admin.from("readiness_scores").select("date, overall, note").eq("athlete_id", me.id).order("date", { ascending: false }).limit(14),
    admin.from("daily_wellness").select("date, hrv_ms, resting_hr, sleep_seconds").eq("athlete_id", me.id).gte("date", addDays(today, -28)),
    admin.from("activities").select("sport, start_time, duration_s, avg_hr, avg_power").eq("athlete_id", me.id).gte("start_time", since84).order("start_time").limit(600),
    admin.from("workout_checkins").select("created_at, feel, rpe, pain, note").eq("athlete_id", me.id).order("created_at", { ascending: false }).limit(10),
    admin.from("races").select("name, race_date, sport, distance_km, priority").eq("athlete_id", me.id).gte("race_date", today).order("race_date").limit(6),
    admin.from("planned_workouts").select(COLS).eq("athlete_id", me.id).is("deleted_at", null).gte("scheduled_date", addDays(from, -7)).lte("scheduled_date", to).order("scheduled_date").limit(200),
    admin.from("spotter_changes").select("week_start, minutes_delta, load_delta, applied_at").eq("athlete_id", me.id).eq("status", "applied").gte("week_start", addDays(from, -7)),
    admin.from("profiles").select("health_pause").eq("id", me.id).maybeSingle(),
  ]);

  const z = zones.data;
  const workouts = new Map<string, Workout>();
  const sessions = new Map<string, Session>();
  for (const row of (planned.data ?? []) as Workout[]) {
    // Drafts belong to the coach until they're sent; Spotter only works on the athlete's real calendar.
    if (row.status === "draft") continue;
    workouts.set(row.id, row);
    sessions.set(row.id, sessionOf(row, z));
  }

  // The week as the coach planned it: the calendar now, minus what Spotter changed.
  const baseline: GuardCtx["baseline"] = {};
  const weekTypes: GuardCtx["weekTypes"] = {};
  for (const [id, s] of sessions) {
    const wk = weekStart(s.date);
    const b = (baseline[wk] ??= { minutes: 0, load: 0 });
    b.minutes += s.minutes;
    b.load += s.load;
    const wt = workouts.get(id)!.plan_meta?.week_type;
    if (wt && !weekTypes[wk]) weekTypes[wk] = wt;
  }
  let appliedToday = 0;
  for (const c of applied.data ?? []) {
    const b = baseline[c.week_start];
    if (b) {
      b.minutes -= c.minutes_delta;
      b.load -= c.load_delta;
    }
    if (c.applied_at && new Date(c.applied_at).toLocaleDateString("en-CA", { timeZone: tz }) === today) appliedToday++;
  }

  const flags = (readiness.data ?? []) as { date: string; overall: string; note: string | null }[];
  const todayFlag = (flags.find((r) => r.date === today)?.overall ?? null) as Flag;
  const lastThree = [0, 1, 2].map((n) => flags.find((r) => r.date === addDays(today, -n))?.overall);
  const raceDates = (races.data ?? []).filter((r) => r.priority !== "C").map((r) => r.race_date as string);

  // Facts for Claude.
  const wl = wellness.data ?? [];
  const recent = wl.filter((w) => w.date >= addDays(today, -6));
  const real = (acts.data ?? []).filter((a) => (a.duration_s ?? 0) >= 300);
  const weeks = new Map<string, { hours: Record<string, number>; sessions: number }>();
  for (const a of real) {
    const k = weekStart(new Date(a.start_time).toLocaleDateString("en-CA", { timeZone: tz }));
    const w = weeks.get(k) ?? { hours: {}, sessions: 0 };
    const f = fam(a.sport);
    w.hours[f] = Math.round(((w.hours[f] ?? 0) + (a.duration_s ?? 0) / 3600) * 10) / 10;
    w.sessions++;
    weeks.set(k, w);
  }
  const load = await getLoad(admin, me.id, tz).catch(() => null);
  const pastWeek = [...sessions.values()].filter((s) => s.date >= addDays(today, -7) && s.date < today);
  const units = me.units === "km" ? "km" : "mi";
  const per = units === "mi" ? 1609.344 : 1000;
  const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

  const facts = {
    today: `${today} (${weekday(today)})`,
    pace_unit: units,
    zones: {
      ftp_watts: z?.ftp_w ?? null,
      threshold_pace: z?.threshold_speed_mps ? `${clock(per / Number(z.threshold_speed_mps))} per ${units}` : null,
      css_per_100: z?.css_sec_per_100m ? clock(Number(z.css_sec_per_100m)) : null,
      max_hr: z?.max_hr ?? null,
      threshold_hr: z?.threshold_hr ?? null,
    },
    readiness_today: todayFlag,
    readiness_last_14_days: flags.map((r) => `${r.date}: ${r.overall}${r.note ? ` (${r.note})` : ""}`),
    recovery_trend: {
      hrv_7d: avg(recent.map((w) => Number(w.hrv_ms)).filter((n) => n > 0)),
      hrv_28d: avg(wl.map((w) => Number(w.hrv_ms)).filter((n) => n > 0)),
      hrv_last_4_days: wl.filter((w) => w.date >= addDays(today, -3)).map((w) => `${w.date}: ${w.hrv_ms ?? "?"} ms`),
      resting_hr_7d: avg(recent.map((w) => Number(w.resting_hr)).filter((n) => n > 0)),
      resting_hr_28d: avg(wl.map((w) => Number(w.resting_hr)).filter((n) => n > 0)),
      sleep_hours_7d: avg(recent.map((w) => Number(w.sleep_seconds) / 3600).filter((n) => n > 0)),
    },
    training_load: load
      ? { fitness_42d: Math.round(load.now.fitness), fatigue_7d: Math.round(load.now.fatigue), form: load.now.form, form_meaning: `${load.now.band.label}: ${load.now.band.note}`, note: "1 hour at threshold = 100" }
      : null,
    training_by_week_last_12: [...weeks.entries()].map(([week_start, w]) => ({ week_start, ...w })),
    last_7_days_compliance: { planned: pastWeek.length, done: pastWeek.filter((s) => workouts.get(s.id)?.status === "completed").length, skipped: pastWeek.filter((s) => workouts.get(s.id)?.status === "skipped").length },
    recent_checkins: (checkins.data ?? []).map((c) => ({ date: c.created_at.slice(0, 10), feel_1_to_5: c.feel, rpe: c.rpe, pain: c.pain && Object.keys(c.pain as object).length ? c.pain : null, note: c.note })),
    races: (races.data ?? []).map((r) => ({ name: r.name, date: r.race_date, priority: r.priority, sport: r.sport, distance_km: r.distance_km })),
    preferred_week: weekForPrompt(cleanWeek(week.data?.days)),
    plan_weeks: Object.fromEntries(Object.entries(baseline).filter(([wk]) => wk >= from).map(([wk, b]) => [wk, { week_type: weekTypes[wk] ?? null, planned_minutes: Math.round(b.minutes), planned_load: Math.round(b.load) }])),
    scheduled: [...workouts.values()]
      .filter((w) => w.scheduled_date >= from)
      .map((w) => {
        const s = sessions.get(w.id)!;
        // A sealed mystery workout stays a mystery: Spotter may move it, but doesn't describe it.
        const hidden = sealed(w, s.done);
        const sum = summarize(w.steps ?? [], w.sport, poolOf(w), units, z, w.brick);
        return { id: w.id, date: w.scheduled_date, weekday: weekday(w.scheduled_date), sport: w.sport, title: titleFor(w, s.done), minutes: s.minutes, structure: hidden ? "(mystery: don't describe or change its content)" : sum.structure, mystery: hidden || undefined, hard: s.hard, key: s.key, test: s.test, brick: !!w.brick, status: w.status, can_change: !s.done && w.scheduled_date >= today };
      }),
    coach_private_notes_never_quote: coaching.data?.notes?.trim() ? guideForAi(coaching.data.notes.trim()) || null : null,
  };

  return {
    me,
    coachId,
    coachFirst: ((coachRow.data as { full_name: string | null } | null)?.full_name ?? "").trim().split(/\s+/)[0] || "your coach",
    mode: (coaching.data?.spotter_mode as SpotterMode | undefined) ?? (coachId ? "suggest" : "auto"),
    today,
    tz,
    units,
    workouts,
    sessions,
    guard: { today, readinessToday: todayFlag, redTrend: redTrend(lastThree), weekTypes, raceDates, baseline, appliedToday, sessions: [...sessions.values()] },
    philosophy: (settings.data as { philosophy: string | null } | null)?.philosophy?.trim() ? guideForAi((settings.data as { philosophy: string }).philosophy.trim()) : null,
    facts,
    paused: !!(pause.data as { health_pause: unknown } | null)?.health_pause,
  };
}
