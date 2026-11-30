// Run with: node lib/workouts/distance.test.ts
import assert from "node:assert/strict";

import { estimateDistance, formatEstimate } from "./distance.ts";
import { YARD, type Step } from "./garmin-format.ts";

// A yard swim is exact: distance steps only, rests add nothing.
const swim: Step[] = [
  { kind: "step", intensity: "WARMUP", duration: { type: "distance", meters: 400 * YARD } },
  { kind: "step", intensity: "REST", duration: { type: "time", seconds: 30 } },
  { kind: "repeat", times: 6, steps: [{ kind: "step", intensity: "ACTIVE", duration: { type: "distance", meters: 200 * YARD } }, { kind: "step", intensity: "REST", duration: { type: "time", seconds: 20 } }] },
];
const s = estimateDistance(swim, "swim");
assert.equal(s.exact, true);
assert.equal(formatEstimate(s, "swim", "mi", { length: 25, unit: "YARD" }), "1,600 yd");

// 50 min easy run at the athlete's usual 3 m/s ≈ 9 km, marked as an estimate.
const run: Step[] = [{ kind: "step", intensity: "ACTIVE", duration: { type: "time", seconds: 3000 }, target: { type: "hr_zone", zone: 2 } }];
const r = estimateDistance(run, "run", { run: 3 });
assert.equal(r.exact, false);
assert.ok(r.meters > 8000 && r.meters < 9500, String(r.meters));
assert.equal(formatEstimate(r, "run", "mi")?.startsWith("~5."), true);

// Pace targets win over the usual speed.
const tempo: Step[] = [{ kind: "step", intensity: "INTERVAL", duration: { type: "time", seconds: 1200 }, target: { type: "pace_range", slowSecPerKm: 250, fastSecPerKm: 250 } }];
assert.equal(estimateDistance(tempo, "run", { run: 3 }).meters, 4800);

// Harder power means faster: an hour at FTP beats an hour at 55%.
const ride = (lo: number, hi: number): Step[] => [{ kind: "step", intensity: "ACTIVE", duration: { type: "time", seconds: 3600 }, target: { type: "power_range", low: lo, high: hi } }];
const hard = estimateDistance(ride(255, 275), "bike", { bike: 8, ftp: 265 }).meters;
const easy = estimateDistance(ride(140, 150), "bike", { bike: 8, ftp: 265 }).meters;
assert.ok(hard > easy && hard > 28800 && easy < 28800, `${hard} ${easy}`);

assert.equal(formatEstimate({ meters: 50, exact: false }, "run", "mi"), null);
console.log("distance ok");
