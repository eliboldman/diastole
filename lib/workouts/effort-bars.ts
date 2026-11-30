// A workout's shape as bars for the calendar: [width, height], both 0–1-ish. Width is roughly how
// long each step lasts; height is how hard it is. Pure, so it runs on the server and in tests.
import type { Step } from "./garmin-format";

const SPEED: Record<string, number> = { swim: 1.4, run: 3.3, bike: 8 }; // m/s, only to turn distance into time

const HEIGHT: Record<string, number> = { REST: 0.06, RECOVERY: 0.3, WARMUP: 0.38, COOLDOWN: 0.34, ACTIVE: 0.55, MAIN: 0.55, INTERVAL: 0.85 };

export function hardness(s: Extract<Step, { kind: "step" }>): number {
  const t = s.target;
  if (s.intensity === "REST") return HEIGHT.REST;
  if (t?.type === "hr_zone") return 0.15 + t.zone * 0.17;
  if (t?.type === "swim_effort") return 0.1 + t.level * 0.09;
  if (t && "rel" in t) {
    const pct = (t as { rel?: { pct?: number[] } }).rel?.pct?.[0];
    if (typeof pct === "number") return Math.max(0.2, Math.min(1, (pct - 45) / 70));
  }
  return HEIGHT[s.intensity] ?? 0.5;
}

function seconds(s: Extract<Step, { kind: "step" }>, sport: string): number {
  const d = s.duration;
  if (d.type === "time" || d.type === "sendoff") return d.seconds;
  if (d.type === "distance") return d.meters / (SPEED[sport] ?? 3);
  return 60; // until lap
}

/** Up to `max` bars for the steps (repeats unrolled); neighbours merge when there are too many. */
export function effortBars(steps: Step[] | null | undefined, sport: string, max = 48): [number, number][] {
  const out: [number, number][] = [];
  const walk = (list: Step[]) => {
    for (const s of list) {
      if (s.kind === "repeat") for (let i = 0; i < Math.min(s.times, 40); i++) walk(s.steps);
      else out.push([seconds(s, sport), hardness(s)]);
    }
  };
  walk(steps ?? []);
  let bars = out;
  while (bars.length > max) {
    const merged: [number, number][] = [];
    for (let i = 0; i < bars.length; i += 2) {
      const [a, b] = [bars[i], bars[i + 1]];
      merged.push(b ? [a[0] + b[0], (a[0] * a[1] + b[0] * b[1]) / (a[0] + b[0] || 1)] : a);
    }
    bars = merged;
  }
  const total = bars.reduce((n, b) => n + b[0], 0) || 1;
  return bars.map(([w, h]) => [Math.round((w / total) * 1000) / 1000, Math.round(h * 100) / 100]);
}
