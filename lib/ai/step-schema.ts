// The workout-step shape Claude writes (plain units: m:ss paces, % of FTP or watts, yards/meters/miles).
// lib/workouts/ai-steps.ts turns each leaf into a Diastole step. Shared by "Describe it" and "Suggest workouts".
import { z } from "zod";

export const AiLeaf = z.object({
  kind: z.literal("step"),
  intensity: z.enum(["WARMUP", "ACTIVE", "INTERVAL", "RECOVERY", "REST", "COOLDOWN", "MAIN"]),
  duration_type: z.enum(["time", "distance", "open", "sendoff"]).describe("open = until the lap button; sendoff = swim rest step that leaves on the clock"),
  seconds: z.number().nullable().describe("for time and sendoff"),
  distance: z.number().nullable().describe("for distance, in distance_unit"),
  distance_unit: z.enum(["m", "km", "yd", "mi"]).nullable(),
  target_type: z.enum(["none", "hr_zone", "hr_range", "pace_range", "power_pct_ftp", "power_watts", "swim_effort", "swim_pace"]),
  hr_zone: z.number().int().nullable().describe("1-5"),
  low: z.number().nullable().describe("bpm (hr_range), % of FTP (power_pct_ftp) or watts (power_watts)"),
  high: z.number().nullable(),
  pace_fast: z.string().nullable().describe("m:ss per pace_unit, the faster end"),
  pace_slow: z.string().nullable().describe("m:ss per pace_unit, the slower end"),
  swim_effort: z.number().int().nullable().describe("1-10: 1 recovery ... 10 all-out"),
  swim_pace_per_100: z.string().nullable().describe("m:ss per 100 of the pool's unit"),
  stroke: z.enum(["FREESTYLE", "BACKSTROKE", "BREASTSTROKE", "BUTTERFLY", "IM", "RIMO", "MIXED", "CHOICE"]).nullable(),
  drill: z.enum(["KICK", "PULL"]).nullable(),
  equipment: z.enum(["SWIM_FINS", "SWIM_KICKBOARD", "SWIM_PADDLES", "SWIM_PULL_BUOY", "SWIM_SNORKEL"]).nullable(),
  note: z.string().nullable().describe("short cue shown on the watch, optional"),
});
export const AiRepeat = z.object({ kind: z.literal("repeat"), times: z.number().int(), steps: z.array(AiLeaf) });

// Both whole outputs live here (not in the server files) so a test can check them against the API's
// schema limits: at most 16 nullable/union parameters (see schema-limits.ts). BuildOut is at 16.

/** "Describe it": one workout. */
export const BuildOut = z.object({
  title: z.string().describe("short, e.g. 6 × 800 m at 5K pace"),
  sport: z.enum(["run", "bike", "swim"]),
  description: z.string().nullable().describe("one or two sentences for the athlete, only if the coach gave context"),
  steps: z.array(z.discriminatedUnion("kind", [AiLeaf, AiRepeat])),
  assumptions: z.string().nullable().describe("anything you had to assume or couldn't represent, for the coach; null if none"),
});

/** "Suggest workouts": plan-level fields are required (empty or 0 = none) to stay under the limit. */
export const PlanWorkout = z.object({
  date: z.string().describe("YYYY-MM-DD, within the requested window"),
  sport: z.enum(["run", "bike", "swim"]),
  title: z.string().describe("workout name in the coach's tone, under 60 characters"),
  description: z.string().describe("top-level message for the athlete, in the coach's tone; one or two sentences; empty if none"),
  why: z.string().describe("one or two plain sentences for the athlete: what this session is for"),
  pool_length: z.number().describe("swims: pool length; 0 for runs and rides"),
  pool_unit: z.enum(["yd", "m"]).describe("swims: the pool's unit; ignored otherwise"),
  steps: z.array(z.discriminatedUnion("kind", [AiLeaf, AiRepeat])),
});
export const PlanOut = z.object({
  summary: z.string().describe("for the coach, 3-5 sentences: period and focus of this block, how the request's guidance and the athlete's data shaped it"),
  weeks: z.array(z.object({ week_start: z.string().describe("YYYY-MM-DD"), focus: z.string(), planned_hours: z.number().describe("0 if not estimated") })),
  workouts: z.array(PlanWorkout),
  other_days: z.array(z.object({ date: z.string(), kind: z.enum(["rest", "strength", "travel", "race", "note"]), note: z.string() })).describe("strength, rest, travel and race days (not watch workouts)"),
  assumptions: z.string().describe("anything assumed or missing (e.g. no current FTP), for the coach; empty if none"),
});
export const FixOut = z.object({ workouts: z.array(PlanWorkout) });

/** "Change of plans": what to remove, move and add for one athlete. No nullable fields (empty = none). */
export const SwapOut = z.object({
  athlete_id: z.string().describe("id from the roster: who this is about; the coach themself unless another athlete is named"),
  summary: z.string().describe("one short line for the coach, e.g. Swap today's ride for an easy 75 min run"),
  question: z.string().describe("only if you truly can't tell what the coach wants: one short question; otherwise empty"),
  remove_ids: z.array(z.string()).describe("ids of scheduled workouts to take off the calendar"),
  moves: z.array(z.object({ id: z.string(), date: z.string().describe("YYYY-MM-DD") })),
  adds: z.array(
    z.object({
      date: z.string().describe("YYYY-MM-DD"),
      description: z.string().describe("the new workout in plain words for the workout builder: sport, length (time or distance) and effort, plus structure if any"),
    }),
  ),
});

// Spotter: the athlete's training assistant (lib/spotter). One answer per turn; every change is
// checked by lib/spotter/guard.ts before anything is saved.
export const SpotterOut = z.object({
  reply: z.string().describe("what you say to the athlete: 2-5 short sentences, naming the specific facts behind any change"),
  evidence: z.array(z.string()).describe("the facts from the context you based this on, each short and specific, e.g. 'HRV 48 ms vs 61 ms 4-week average' or 'Thursday is a key bike'"),
  pain: z.boolean().describe("true if the athlete mentions pain, injury, illness symptoms or anything medical"),
  question: z.string().describe("only if you can't tell what the athlete means: one short question; otherwise empty"),
  changes: z.array(
    z.object({
      kind: z.enum(["move", "easier", "harder", "shorter", "longer", "replace", "remove", "add"]),
      workout_id: z.string().describe("id from scheduled; empty for add"),
      date: z.string().describe("YYYY-MM-DD: the new day for move and add; otherwise the session's own date"),
      minutes: z.number().describe("shorter and longer: the new total minutes; otherwise 0"),
      description: z.string().describe("replace and add: the new session in plain words for a workout builder (sport, length, effort with zone or % FTP or pace, structure); otherwise empty"),
      summary: z.string().describe("one short line, e.g. Today's tempo → easy 40 min Z2 spin"),
      why: z.string().describe("one sentence naming this athlete's facts that justify it"),
    }),
  ),
});
