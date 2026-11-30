import { YARD } from "@/lib/workouts/garmin-format";

export type Totals = { sec: number; meters: number };
export type LoadWeek = { start: string; sports: Partial<Record<"swim" | "bike" | "run" | "strength" | "other", Totals>> };

const SPORTS = [
  { key: "swim", label: "Swim", bar: "bg-sky-300", dot: "bg-sky-300", text: "text-sky-200" },
  { key: "bike", label: "Bike", bar: "bg-amber-300", dot: "bg-amber-300", text: "text-amber-200" },
  { key: "run", label: "Run", bar: "bg-emerald-300", dot: "bg-emerald-300", text: "text-emerald-200" },
  { key: "strength", label: "Strength", bar: "bg-fuchsia-300", dot: "bg-fuchsia-300", text: "text-fuchsia-200" },
  { key: "other", label: "Other", bar: "bg-white/50", dot: "bg-white/50", text: "text-white/70" },
] as const;

const hm = (sec: number) => {
  const m = Math.round(sec / 60);
  return m < 60 ? `${m}m` : `${Math.floor(m / 60)}h${m % 60 ? ` ${String(m % 60).padStart(2, "0")}m` : ""}`;
};
const hours = (sec: number) => `${(sec / 3600).toFixed(sec >= 36000 ? 0 : 1)} h`;
function dist(meters: number, sport: string, units: "mi" | "km") {
  if (meters < 100 || sport === "strength") return null;
  if (sport === "swim") {
    const yd = units === "mi";
    return `${Math.round((yd ? meters / YARD : meters) / 50) * 50}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (yd ? " yd" : " m");
  }
  const v = meters / (units === "mi" ? 1609.344 : 1000);
  return `${v.toFixed(v >= 100 ? 0 : 1)} ${units}`;
}
const md = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const sum = (w: LoadWeek) => Object.values(w.sports).reduce((n, t) => n + (t?.sec ?? 0), 0);

/**
 * Hours and distance for the weeks on screen, by sport: one week in detail, or a bar per week with the
 * range's totals for 2 weeks and a month. Finished sessions count what was recorded, the rest the plan.
 */
export default function WeekLoad({ weeks, today, units, className = "" }: { weeks: LoadWeek[]; today: string; units: "mi" | "km"; className?: string }) {
  const total: Record<string, Totals> = {};
  for (const w of weeks)
    for (const [k, t] of Object.entries(w.sports)) {
      if (!t) continue;
      const x = (total[k] ??= { sec: 0, meters: 0 });
      x.sec += t.sec;
      x.meters += t.meters;
    }
  const all = Object.values(total).reduce((n, t) => n + t.sec, 0);
  const many = weeks.length > 1;
  const peak = Math.max(1, ...weeks.map(sum));
  const used = SPORTS.filter((s) => (total[s.key]?.sec ?? 0) > 0 || (total[s.key]?.meters ?? 0) > 0);

  return (
    <section aria-label="Training load" className={`rounded-3xl border border-white/[0.08] bg-white/[0.03] p-4 ${className}`}>
      <p className="text-xs uppercase tracking-[0.3em] text-emerald-200/60">{many ? `${weeks.length} weeks from ${md(weeks[0].start)}` : `Week of ${md(weeks[0].start)}`}</p>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
        <span className="whitespace-nowrap text-3xl font-semibold tabular-nums tracking-tight">{hm(all)}</span>
        {many && all > 0 && <span className="whitespace-nowrap text-sm text-white/50">{hours(all / weeks.length)}/wk avg</span>}
      </div>

      {used.length ? (
        <ul className="mt-4 space-y-2.5">
          {used.map((s) => {
            const t = total[s.key]!;
            const d = dist(t.meters, s.key, units);
            return (
              <li key={s.key} className="flex items-center gap-2.5 text-sm">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${s.dot}`} aria-hidden />
                <span className="truncate text-white/70">{s.label}</span>
                <span className="ml-auto whitespace-nowrap tabular-nums">{hm(t.sec)}</span>
                {d && <span className={`w-[4.5rem] shrink-0 whitespace-nowrap text-right tabular-nums ${s.text}`}>{d}</span>}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-white/45">Nothing planned yet.</p>
      )}

      {many && all > 0 && (
        <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4">
          {weeks.map((w, i) => {
            const n = sum(w);
            const now = today >= w.start && today <= addDays(w.start, 6);
            const runMi = dist(w.sports.run?.meters ?? 0, "run", units);
            const bikeMi = dist(w.sports.bike?.meters ?? 0, "bike", units);
            return (
              <li key={w.start} className="text-xs">
                <div className="flex items-baseline justify-between gap-2">
                  <span className={now ? "font-semibold text-emerald-200" : "text-white/55"}>{md(w.start)}</span>
                  <span className="tabular-nums text-white/80">{n ? hours(n) : "–"}</span>
                </div>
                <div className="mt-1 flex h-2 overflow-hidden rounded-full bg-white/[0.05]" title={[bikeMi && `Bike ${bikeMi}`, runMi && `Run ${runMi}`].filter(Boolean).join(" · ")}>
                  <div className="bar-grow-x flex h-full" style={{ width: `${(n / peak) * 100}%`, animationDelay: `${i * 50}ms` }}>
                    {SPORTS.map((s) => {
                      const sec = w.sports[s.key]?.sec ?? 0;
                      return sec > 0 ? <span key={s.key} className={`${s.bar} h-full`} style={{ width: `${(sec / n) * 100}%` }} /> : null;
                    })}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function addDays(d: string, n: number) {
  const t = new Date(`${d}T12:00:00Z`);
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
}
