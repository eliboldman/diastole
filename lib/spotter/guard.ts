// Spotter's guardrails. Every change Claude proposes for an athlete passes through here before
// anything is saved: "ok" may apply (on its own in auto mode, or when the athlete taps Do it),
// "coach" goes to the coach's Plan changes card for approval, "block" never happens.
// Pure (no database, no model), so the rules are tested directly with `node`.
import type { Step } from "../workouts/garmin-format.ts";

/** The numbers. Coach-tunable later; change them here and in guard.test.ts. */
export const LIMITS = {
  /** A week's planned time may grow by at most this much (percent of the week as the coach planned it). */
  weekMinutesUpPct: 10,
  /** Same for training load (1 hour at threshold = 100). */
  weekLoadUpPct: 10,
  /** Hard sessions at least this many days apart (2 = never on back-to-back days, about 36 h+). */
  minHardGapDays: 2,
  /** Most changes Spotter proposes in one answer. */
  maxChangesPerTurn: 3,
  /** Most changes applied in one day before the rest wait for the coach. */
  maxAppliedPerDay: 6,
  /** With a red trend (2 of the last 3 days red), no added intensity for this many days from today. */
  redTrendDays: 3,
  /** Days before a race that count as race week. */
  raceWeekDays: 7,
} as const;

export type Kind = "move" | "easier" | "harder" | "shorter" | "longer" | "replace" | "remove" | "add";
export type Flag = "green" | "yellow" | "red" | null;

/** A planned session as the guard sees it. */
export type Session = { id: string; date: string; minutes: number; load: number; hard: boolean; key: boolean; test: boolean; done: boolean };
/** What one change would do. `after` is null for a removal. */
export type Change = { kind: Kind; workoutId: string | null; date: string; after: { minutes: number; load: number; hard: boolean } | null };

export type GuardCtx = {
  today: string;
  readinessToday: Flag;
  /** Two of the last three days red. */
  redTrend: boolean;
  /** plan_meta.week_type per week start (Monday): build, test, recovery, taper, race, absorb. */
  weekTypes: Record<string, string | null | undefined>;
  /** A and B race dates. */
  raceDates: string[];
  /** The week as the coach planned it (current total minus Spotter's applied changes), per week start. */
  baseline: Record<string, { minutes: number; load: number }>;
  /** Changes Spotter already applied today. */
  appliedToday: number;
  /** The athlete's calendar around the dates involved. */
  sessions: Session[];
};

export type Verdict = { status: "ok" | "coach" | "block"; reasons: string[] };

// ---------------------------------------------------------------- dates (UTC calendar days)

const DAY = 86_400_000;
const ms = (d: string) => Date.parse(`${d}T12:00:00Z`);
export const addDays = (d: string, n: number) => new Date(ms(d) + n * DAY).toISOString().slice(0, 10);
export const daysBetween = (a: string, b: string) => Math.round((ms(b) - ms(a)) / DAY);
/** Monday of the week holding `d`. */
export function weekStart(d: string) {
  const dow = new Date(ms(d)).getUTCDay(); // 0 = Sunday
  return addDays(d, -((dow + 6) % 7));
}

export function inRaceWeek(date: string, raceDates: string[]) {
  return raceDates.some((r) => {
    const n = daysBetween(date, r);
    return n >= 0 && n <= LIMITS.raceWeekDays;
  });
}

const QUIET_WEEKS = new Set(["recovery", "taper", "race"]);

// ---------------------------------------------------------------- the rules

/**
 * Judge a set of changes in order. Each one is checked against the calendar as it would be after
 * the earlier allowed ones, so two small additions can't add up to a big one.
 */
export function guard(changes: Change[], ctx: GuardCtx): Verdict[] {
  const cal = new Map(ctx.sessions.map((s) => [s.id, { ...s }]));
  let added = 0;
  let okCount = 0;
  const out: Verdict[] = [];

  changes.forEach((c, i) => {
    const block: string[] = [];
    const coach: string[] = [];
    const s = c.workoutId ? cal.get(c.workoutId) : undefined;

    if (i >= LIMITS.maxChangesPerTurn) {
      out.push({ status: "block", reasons: [`At most ${LIMITS.maxChangesPerTurn} changes at a time.`] });
      return;
    }
    if (c.kind !== "add" && !s) {
      out.push({ status: "block", reasons: ["That session isn't on your calendar."] });
      return;
    }
    if (s?.done) {
      out.push({ status: "block", reasons: ["That session is already done."] });
      return;
    }
    const target = c.kind === "move" || c.kind === "add" ? c.date : s!.date;
    if (target < ctx.today || (s && s.date < ctx.today)) {
      out.push({ status: "block", reasons: ["Spotter only changes today and later."] });
      return;
    }

    const before = s ? { minutes: s.minutes, load: s.load, hard: s.hard } : { minutes: 0, load: 0, hard: false };
    const after = c.after ?? { minutes: 0, load: 0, hard: false };
    const moreTime = after.minutes > before.minutes;
    const moreLoad = after.load > before.load;
    // Intensity added: a session made harder, or a hard session where there wasn't one.
    const addsIntensity = c.kind === "harder" || ((c.kind === "add" || c.kind === "replace") && after.hard && !before.hard) || (c.kind === "longer" && before.hard);
    // A hard session ends up on the target day (including one moved there).
    const hardLands = !!c.after?.hard && (addsIntensity || c.kind === "move" || c.kind === "replace");

    // Key sessions, tests and race week: only a move within the same week, and only by the athlete.
    const protectedSession = !!s && (s.key || s.test || inRaceWeek(s.date, ctx.raceDates));
    if (protectedSession && c.kind !== "move") coach.push(s!.test ? "It's a test session: changing it is your coach's call." : s!.key ? "It's a key session: changing it is your coach's call." : "It's race week: changes go to your coach.");
    if (protectedSession && c.kind === "move" && weekStart(c.date) !== weekStart(s!.date)) coach.push("Key sessions can move within the same week; another week needs your coach.");

    // Red readiness: no added intensity.
    const redDay = (ctx.readinessToday === "red" && target === ctx.today) || (ctx.redTrend && daysBetween(ctx.today, target) < LIMITS.redTrendDays);
    if (redDay && (addsIntensity || (c.kind === "move" && hardLands))) block.push(ctx.redTrend ? "Your readiness has been red most of the last few days, so no extra intensity right now." : "Your readiness is red today, so no extra intensity today.");

    // Recovery, taper and race weeks: no added intensity, no extra time.
    const wk = weekStart(target);
    const wt = ctx.weekTypes[wk];
    if (wt && QUIET_WEEKS.has(wt) && (addsIntensity || moreTime || c.kind === "add")) block.push(`It's a ${wt} week in your plan, so nothing harder or longer.`);

    // Weekly cap against the week as planned.
    const next = new Map(cal);
    if (c.kind === "add") next.set(`new-${added}`, { id: `new-${added}`, date: c.date, ...after, key: false, test: false, done: false });
    else if (c.kind === "remove") next.delete(s!.id);
    else next.set(s!.id, { ...s!, date: target, ...after });
    const weeks = new Set([wk, ...(s ? [weekStart(s.date)] : [])]);
    for (const w of weeks) {
      // A week the coach hasn't planned has nothing to grow from: anything added there is theirs to decide.
      const base = ctx.baseline[w] ?? { minutes: 0, load: 0 };
      const total = [...next.values()].filter((x) => weekStart(x.date) === w).reduce((a, x) => ({ minutes: a.minutes + x.minutes, load: a.load + x.load }), { minutes: 0, load: 0 });
      if ((moreTime || c.kind === "add" || c.kind === "move") && total.minutes > base.minutes * (1 + LIMITS.weekMinutesUpPct / 100) + 0.5)
        coach.push(`That would put the week ${Math.round(((total.minutes - base.minutes) / Math.max(1, base.minutes)) * 100)}% over its planned time (limit ${LIMITS.weekMinutesUpPct}%).`);
      else if ((moreLoad || c.kind === "add" || c.kind === "move") && total.load > base.load * (1 + LIMITS.weekLoadUpPct / 100) + 0.5)
        coach.push(`That would put the week's training load over plan by more than ${LIMITS.weekLoadUpPct}%.`);
    }

    // Hard sessions need a day between them.
    if (hardLands) {
      const self = c.workoutId ?? `new-${added}`;
      const near = [...next.values()].find((x) => x.id !== self && (x.hard || x.key) && Math.abs(daysBetween(x.date, target)) < LIMITS.minHardGapDays);
      if (near) coach.push("That puts two hard days back to back.");
    }

    // A day's worth of changes.
    if (!block.length && !coach.length && ctx.appliedToday + okCount >= LIMITS.maxAppliedPerDay) coach.push(`That's more than ${LIMITS.maxAppliedPerDay} changes today, so the rest go to your coach.`);

    const v: Verdict = block.length ? { status: "block", reasons: block } : coach.length ? { status: "coach", reasons: coach } : { status: "ok", reasons: [] };
    out.push(v);
    if (v.status === "ok") {
      okCount++;
      for (const [k, x] of next) cal.set(k, x);
      if (c.kind === "remove") cal.delete(s!.id);
      if (c.kind === "add") added++;
    }
  });
  return out;
}

// ---------------------------------------------------------------- content checks

/** Bike workouts are power only, never heart rate. */
export function bikeUsesHr(sport: string, steps: Step[]): boolean {
  if (sport !== "bike") return false;
  const walk = (list: Step[]): boolean => list.some((s) => (s.kind === "repeat" ? walk(s.steps) : !!s.target && /^hr_/.test(s.target.type)));
  return walk(steps);
}

// Words that mean pain or injury, not ordinary tiredness. "Sore legs" after a hard week is
// fatigue; a sore knee, sharp pain or a tweak is not Spotter's call.
const PAIN = [
  /\b(pain|painful|hurts?|hurting|injur(y|ed|ies)|sprain(ed)?|strained|tore|torn|fracture|swollen|swelling|bruised|numb(ness)?|tingl(e|ing)|limp(ing)?|tweak(ed)?|popped|tendon(itis)?|tendinitis|shin ?splints?|plantar|stress (fracture|reaction)|concussion|dizz(y|iness)|faint(ed)?)\b/i,
  /\bpulled (a|my)\b/i,
  /\bchest (pain|tight|hurts?)/i,
  /\bsore\s+(knee|ankle|achilles|hip|foot|feet|heel|back|shin|shoulder|neck|it ?band|hamstring|groin|calf|arch|toe|wrist|elbow)s?\b/i,
  /\b(knee|ankle|achilles|hip|foot|heel|shin|shoulder|it ?band|hamstring|groin|calf|arch|back)\s+(is|are|feels?|has been|been)\s+(sore|tight|off|weird|bad)\b/i,
  /\bsharp (pain|twinge|stab)/i,
];

export function mentionsPain(text: string): boolean {
  return PAIN.some((re) => re.test(text));
}

// ---------------------------------------------------------------- time and load of a session

/** Estimated training load: 1 hour at threshold = 100, easy work about a third of that. */
export function estimateLoad(seconds: number, hardSeconds: number): number {
  const easy = Math.max(0, seconds - hardSeconds);
  return Math.round(((easy * 0.6 ** 2 + hardSeconds * 0.95 ** 2) / 3600) * 100);
}
