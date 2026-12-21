import "server-only";

import { zonedToUtc } from "@/lib/fuel/eaten";
import { localDate } from "@/lib/readiness/run";
import { createAdminClient } from "@/lib/supabase/server";
import { isOptional } from "@/lib/training/week-data";
import { addDays, familyOf, mondayOf, weekReview, type WeekPlan, type WeekSession } from "@/lib/training/week";
import { describe } from "@/lib/workouts/describe";
import { inferPool, type Brick, type PoolUnit, type Step } from "@/lib/workouts/garmin-format";
import { sealed, titleFor } from "@/lib/workouts/mystery";
import type { StrengthItem } from "@/lib/strength/workout";

import { buildCalendar, eventTitle, SPORT_COLOR, SPORT_LABEL, type CalEvent, type EventStatus, type FeedFile } from "./ics";

// An athlete's plan as an iCal feed: four weeks back (marked done, missed or skipped) and four months
// ahead. Drafts and deleted sessions never show. Mystery sessions stay sealed until revealed or done.

const BACK_DAYS = 28;
const AHEAD_DAYS = 120;
const DEFAULT_MIN: Record<string, number> = { strength: 45 };

/** The athlete whose secret token this is, touching last_fetched_at at most hourly. Null if unknown. */
export async function feedOwner(token: string): Promise<string | null> {
  if (!/^[A-Za-z0-9_-]{32,100}$/.test(token)) return null;
  const admin = createAdminClient();
  const { data } = await admin.from("calendar_feeds").select("athlete_id, last_fetched_at").eq("token", token).maybeSingle();
  if (!data) return null;
  if (!data.last_fetched_at || Date.now() - new Date(data.last_fetched_at).getTime() > 3_600_000) {
    await admin.from("calendar_feeds").update({ last_fetched_at: new Date().toISOString() }).eq("athlete_id", data.athlete_id);
  }
  return data.athlete_id as string;
}

export async function buildFeed(athleteId: string, file: FeedFile): Promise<string> {
  const admin = createAdminClient();
  const { data: profile } = await admin.from("profiles").select("timezone, units").eq("id", athleteId).maybeSingle();
  const tz = profile?.timezone || "America/Los_Angeles";
  const units = profile?.units === "km" ? "km" : "mi";
  const today = localDate(new Date(), tz);
  const from = mondayOf(addDays(today, -BACK_DAYS));
  const to = addDays(today, AHEAD_DAYS);

  const [{ data: rows }, { data: acts }, { data: zones }] = await Promise.all([
    admin
      .from("planned_workouts")
      .select("id, scheduled_date, sport, title, why, steps, pool_length, pool_unit, brick, strength, plan_meta, mystery, revealed_at, start_time, status, updated_at")
      .eq("athlete_id", athleteId)
      .neq("status", "draft")
      .is("deleted_at", null)
      .gte("scheduled_date", from)
      .lte("scheduled_date", to)
      .order("scheduled_date")
      .limit(1000),
    admin
      .from("activities")
      .select("id, start_time, sport, duration_s, distance_m, planned_workout_id")
      .eq("athlete_id", athleteId)
      .gte("start_time", new Date(Date.parse(`${addDays(from, -1)}T00:00:00Z`)).toISOString())
      .lt("start_time", new Date(Date.parse(`${addDays(today, 2)}T00:00:00Z`)).toISOString())
      .order("start_time")
      .limit(1000),
    admin.from("athlete_zones").select("max_hr, threshold_speed_mps, ftp_w").eq("athlete_id", athleteId).maybeSingle(),
  ]);

  const picked = (rows ?? []).filter((r) => file === "all" || familyOf(r.sport) === file);
  const plans: WeekPlan[] = picked.map((p) => {
    const saved = p.pool_length && p.pool_unit ? { length: Number(p.pool_length), unit: p.pool_unit as PoolUnit } : null;
    const steps = (p.steps ?? []) as Step[];
    return { id: p.id, date: p.scheduled_date, sport: p.sport, title: p.title, steps, pool: p.sport === "swim" ? inferPool(steps, saved) : saved, brick: (p.brick ?? null) as Brick, strength: (p.strength ?? null) as StrengthItem[] | null, optional: isOptional(p) };
  });

  // Planned vs done, a week at a time (the same matching as the week review).
  const sessions = new Map<string, WeekSession>();
  for (let start = from; start <= to; start = addDays(start, 7)) {
    for (const s of weekReview({ start, today, tz, plans, activities: acts ?? [], zones }).sessions) sessions.set(s.plan.id, s);
  }

  const events: CalEvent[] = picked.map((r) => {
    const s = sessions.get(r.id);
    const plan = plans.find((p) => p.id === r.id)!;
    const done = s?.status === "done" || s?.status === "short";
    const status: EventStatus = r.status === "skipped" && !done ? "skipped" : (s?.status ?? "upcoming");
    const minutes = s?.plannedSec ? Math.round(s.plannedSec / 60) : null;
    const hide = sealed(r, done);
    const lines: string[] = [];
    if (r.why && !hide) lines.push(r.why, "");
    if (hide) lines.push("Sealed by your coach. Each step shows as it starts.");
    else {
      lines.push(...describe(plan.steps, units, plan.pool, r.sport === "swim").filter(Boolean));
      if (plan.brick?.steps.length) lines.push("", "Run off the bike:", ...describe(plan.brick.steps, units, null, false).filter(Boolean));
      if (plan.strength?.length) lines.push(`${plan.strength.length} exercises. Open Diastole for the moves.`);
    }
    if (plan.optional) lines.push("", "Optional: do it if you can.");
    lines.push("", "diastole.app");
    const time = typeof r.start_time === "string" ? r.start_time.slice(0, 5) : null;
    return {
      uid: `${r.id}@diastole.app`,
      date: r.scheduled_date,
      startMs: time ? zonedToUtc(r.scheduled_date, time, tz) : null,
      minutes: minutes ?? DEFAULT_MIN[familyOf(r.sport)] ?? 60,
      title: eventTitle({ sport: familyOf(r.sport) === "other" ? r.sport : familyOf(r.sport), title: titleFor(r, done), minutes, status, optional: plan.optional }),
      description: lines.join("\n").trim(),
      updated: r.updated_at ? Date.parse(r.updated_at) : Date.now(),
    };
  });

  return buildCalendar({
    name: file === "all" ? "Diastole training" : `Diastole · ${SPORT_LABEL[file]}`,
    color: file === "all" ? "#6EE7B7" : SPORT_COLOR[file],
    events,
    now: Date.now(),
  });
}
