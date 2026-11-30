// About how far a planned workout goes, for the calendar. Distance steps count exactly; timed steps
// use the athlete's own recent speed for that sport, nudged up for hard steps and down for easy ones.
// Pure, so it runs on the server and in tests.
import { hardness } from "./effort-bars.ts";
import { YARD, type Pool, type Step, type Target } from "./garmin-format.ts";

/** Typical speed of the athlete's recent sessions (m/s), and FTP for power targets. */
export type Base = { run?: number | null; bike?: number | null; swim?: number | null; ftp?: number | null };
export type Estimate = { meters: number; exact: boolean };

const DEFAULT: Record<string, number> = { run: 2.9, bike: 7.5, swim: 0.85 }; // m/s, easy-ish
const OPEN_SEC: Record<string, number> = { WARMUP: 600, COOLDOWN: 600 };
// The power a "typical" recent ride averages, as a share of FTP. Speed goes roughly with power^(1/3).
const TYPICAL_RIDE = 0.68;

function speed(sport: string, s: Extract<Step, { kind: "step" }>, base: Base, pool: Pool): number {
  const t: Target | undefined = s.target;
  const usual = Number(base[sport as "run"]) > 0 ? Number(base[sport as "run"]) : (DEFAULT[sport] ?? 2.9);
  if (t?.type === "pace_range") return 1000 / ((t.slowSecPerKm + t.fastSecPerKm) / 2);
  if (t?.type === "swim_pace") return (pool?.unit === "YARD" ? 100 * YARD : 100) / t.secPer100;
  if (t?.type === "power_range" && Number(base.ftp) > 0) {
    const share = (t.low + t.high) / 2 / Number(base.ftp);
    return usual * Math.cbrt(Math.max(0.3, share) / TYPICAL_RIDE);
  }
  if (s.intensity === "REST") return sport === "bike" ? usual * 0.6 : 0; // run/swim rests: standing or walking
  // Recent sessions are mostly easy-to-steady (about 0.45 on the effort scale).
  return usual * Math.min(1.2, Math.max(0.85, 1 + (hardness(s) - 0.45) * 0.35));
}

export function estimateDistance(steps: Step[] | null | undefined, sport: string, base: Base = {}, pool: Pool = null): Estimate {
  let meters = 0;
  let exact = true;
  const walk = (list: Step[], times: number) => {
    for (const s of list) {
      if (s.kind === "repeat") {
        walk(s.steps, times * s.times);
        continue;
      }
      const d = s.duration;
      if (d.type === "distance") meters += d.meters * times;
      else {
        const sec = d.type === "open" ? (OPEN_SEC[s.intensity] ?? 0) : d.seconds;
        const v = speed(sport, s, base, pool);
        if (v > 0 && sec > 0) exact = false;
        meters += sec * v * times;
      }
    }
  };
  walk(steps ?? [], 1);
  return { meters: Math.round(meters), exact: exact && meters > 0 };
}

/** "~6.2 mi", "2,400 yd" (swims in the pool's unit; exact ones without the ~). Null under 100 m. */
export function formatEstimate(e: Estimate, sport: string, units: "mi" | "km", pool: Pool = null): string | null {
  if (e.meters < 100) return null;
  const pre = e.exact ? "" : "~";
  if (sport === "swim") {
    const yd = pool?.unit === "YARD"; // same rule as the step list (describe.swimDistance)
    const v = yd ? e.meters / YARD : e.meters;
    return `${pre}${(Math.round(v / 25) * 25).toLocaleString("en-US")} ${yd ? "yd" : "m"}`;
  }
  const v = e.meters / (units === "mi" ? 1609.344 : 1000);
  return `${pre}${v.toFixed(v >= 100 ? 0 : 1)} ${units}`;
}
