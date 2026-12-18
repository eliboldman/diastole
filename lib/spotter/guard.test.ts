import assert from "node:assert/strict";

import type { Step } from "../workouts/garmin-format.ts";
import { bikeUsesHr, estimateLoad, guard, LIMITS, mentionsPain, weekStart, type GuardCtx, type Session } from "./guard.ts";

// Week of Mon 2026-12-14; today is Wednesday the 16th.
const S = (id: string, date: string, minutes: number, extra: Partial<Session> = {}): Session => ({ id, date, minutes, load: Math.round(minutes * 0.6), hard: false, key: false, test: false, done: false, ...extra });
const week: Session[] = [
  S("mon", "2026-12-14", 60, { done: true }),
  S("tue", "2026-12-15", 60, { hard: true, key: true, load: 80, done: true }),
  S("wed", "2026-12-16", 50, { hard: true, load: 60 }), // tempo today
  S("thu", "2026-12-17", 90, { hard: true, key: true, load: 110 }), // key bike
  S("fri", "2026-12-18", 40),
  S("sat", "2026-12-19", 150, { key: true, load: 120 }), // long ride
  S("sun", "2026-12-20", 60),
];
const total = week.reduce((a, s) => ({ minutes: a.minutes + s.minutes, load: a.load + s.load }), { minutes: 0, load: 0 });
const ctx = (over: Partial<GuardCtx> = {}): GuardCtx => ({
  today: "2026-12-16",
  readinessToday: "green",
  redTrend: false,
  weekTypes: { "2026-12-14": "build" },
  raceDates: [],
  baseline: { "2026-12-14": total },
  appliedToday: 0,
  sessions: week,
  ...over,
});

assert.equal(weekStart("2026-12-20"), "2026-12-14");
assert.equal(weekStart("2026-12-14"), "2026-12-14");

// Tired day: today's tempo becomes an easy spin. Always fine.
let v = guard([{ kind: "replace", workoutId: "wed", date: "2026-12-16", after: { minutes: 40, load: 24, hard: false } }], ctx({ readinessToday: "red" }));
assert.equal(v[0].status, "ok", "easier on a red day is fine");

// Time crunch: shorten today's tempo.
v = guard([{ kind: "shorter", workoutId: "wed", date: "2026-12-16", after: { minutes: 45, load: 50, hard: true } }], ctx());
assert.equal(v[0].status, "ok");

// More intensity on a red day: blocked.
v = guard([{ kind: "harder", workoutId: "wed", date: "2026-12-16", after: { minutes: 50, load: 75, hard: true } }], ctx({ readinessToday: "red" }));
assert.equal(v[0].status, "block");
// Red trend blocks for the next few days too.
v = guard([{ kind: "harder", workoutId: "fri", date: "2026-12-18", after: { minutes: 40, load: 50, hard: true } }], ctx({ redTrend: true }));
assert.equal(v[0].status, "block");

// Deleting or rewriting a key session goes to the coach; moving it within the week doesn't.
v = guard([{ kind: "remove", workoutId: "thu", date: "2026-12-17", after: null }], ctx());
assert.equal(v[0].status, "coach");
v = guard([{ kind: "easier", workoutId: "thu", date: "2026-12-17", after: { minutes: 90, load: 90, hard: true } }], ctx());
assert.equal(v[0].status, "coach");
v = guard([{ kind: "move", workoutId: "sat", date: "2026-12-20", after: { minutes: 150, load: 120, hard: false } }], ctx());
assert.equal(v[0].status, "ok", "long ride Saturday → Sunday");
v = guard([{ kind: "move", workoutId: "sat", date: "2026-12-21", after: { minutes: 150, load: 120, hard: false } }], ctx());
assert.equal(v[0].status, "coach", "a key session to next week");
// Tests too.
v = guard([{ kind: "remove", workoutId: "t", date: "2026-12-18", after: null }], ctx({ sessions: [S("t", "2026-12-18", 45, { test: true })] }));
assert.equal(v[0].status, "coach");
// Race week: even an easy session's content goes to the coach.
v = guard([{ kind: "shorter", workoutId: "fri", date: "2026-12-18", after: { minutes: 30, load: 18, hard: false } }], ctx({ raceDates: ["2026-12-20"] }));
assert.equal(v[0].status, "coach");

// Hard days back to back.
v = guard([{ kind: "move", workoutId: "wed", date: "2026-12-18", after: { minutes: 50, load: 60, hard: true } }], ctx());
assert.equal(v[0].status, "coach", "Friday tempo right after Thursday's key bike");
v = guard([{ kind: "add", workoutId: null, date: "2026-12-20", after: { minutes: 30, load: 40, hard: true } }], ctx({ baseline: { "2026-12-14": { minutes: 1000, load: 1000 } } }));
assert.equal(v[0].status, "coach", "intervals Sunday right after the long ride (a key session)");

// Weekly cap: +10% time.
const cap = Math.floor(total.minutes * (LIMITS.weekMinutesUpPct / 100));
v = guard([{ kind: "longer", workoutId: "sun", date: "2026-12-20", after: { minutes: 60 + cap, load: 36 + cap, hard: false } }], ctx({ baseline: { "2026-12-14": { minutes: total.minutes, load: 10_000 } } }));
assert.equal(v[0].status, "ok", "exactly at the cap");
v = guard([{ kind: "longer", workoutId: "sun", date: "2026-12-20", after: { minutes: 60 + cap + 5, load: 40, hard: false } }], ctx());
assert.equal(v[0].status, "coach", "over the cap");
// Two small additions can't add up to a big one.
v = guard(
  [
    { kind: "longer", workoutId: "sun", date: "2026-12-20", after: { minutes: 60 + cap - 5, load: 36, hard: false } },
    { kind: "longer", workoutId: "fri", date: "2026-12-18", after: { minutes: 50, load: 24, hard: false } },
  ],
  ctx({ baseline: { "2026-12-14": { minutes: total.minutes, load: 10_000 } } }),
);
assert.deepEqual(v.map((x) => x.status), ["ok", "coach"]);

// A week with nothing planned yet: additions go to the coach.
v = guard([{ kind: "add", workoutId: null, date: "2026-12-23", after: { minutes: 30, load: 18, hard: false } }], ctx());
assert.equal(v[0].status, "coach");

// Recovery week: nothing harder or longer.
v = guard([{ kind: "longer", workoutId: "fri", date: "2026-12-18", after: { minutes: 45, load: 27, hard: false } }], ctx({ weekTypes: { "2026-12-14": "recovery" } }));
assert.equal(v[0].status, "block");
v = guard([{ kind: "shorter", workoutId: "fri", date: "2026-12-18", after: { minutes: 30, load: 18, hard: false } }], ctx({ weekTypes: { "2026-12-14": "recovery" } }));
assert.equal(v[0].status, "ok");

// The past and finished sessions are off limits.
v = guard([{ kind: "move", workoutId: "fri", date: "2026-12-15", after: { minutes: 40, load: 24, hard: false } }], ctx());
assert.equal(v[0].status, "block");
v = guard([{ kind: "easier", workoutId: "mon", date: "2026-12-14", after: { minutes: 40, load: 24, hard: false } }], ctx());
assert.equal(v[0].status, "block");
v = guard([{ kind: "remove", workoutId: "nope", date: "2026-12-18", after: null }], ctx());
assert.equal(v[0].status, "block", "not their session");

// Per-answer and per-day caps.
const four = ["fri", "sun", "fri", "sun"].map((id) => ({ kind: "shorter" as const, workoutId: id, date: "2026-12-18", after: { minutes: 30, load: 18, hard: false } }));
assert.equal(guard(four, ctx())[3].status, "block");
v = guard([{ kind: "shorter", workoutId: "fri", date: "2026-12-18", after: { minutes: 30, load: 18, hard: false } }], ctx({ appliedToday: LIMITS.maxAppliedPerDay }));
assert.equal(v[0].status, "coach");

// Bike = power only.
const hrBike: Step[] = [{ kind: "step", intensity: "ACTIVE", duration: { type: "time", seconds: 1800 }, target: { type: "hr_zone", zone: 2 } }];
assert.equal(bikeUsesHr("bike", hrBike), true);
assert.equal(bikeUsesHr("run", hrBike), false);
assert.equal(bikeUsesHr("bike", [{ kind: "repeat", times: 3, steps: hrBike }]), true);

// Pain words, but not ordinary tiredness.
for (const s of ["my knee is sore, swap the run", "sharp pain in my foot", "I think I tweaked my hamstring", "achilles feels tight", "shin splints again", "pulled my calf"]) assert.equal(mentionsPain(s), true, s);
for (const s of ["I'm wrecked, can I go easy today?", "legs are sore from Saturday", "feeling sharp today, can I go harder", "only have 45 min", "my strain score is high"]) assert.equal(mentionsPain(s), false, s);

assert.equal(estimateLoad(3600, 3600), 90);
assert.equal(estimateLoad(3600, 0), 36);

console.log("spotter guard: ok");
