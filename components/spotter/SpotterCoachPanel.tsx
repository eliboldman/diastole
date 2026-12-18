import { createClient } from "@/lib/supabase/server";

import { RevertButton, SpotterModePicker } from "@/components/spotter/SpotterCoachControls";

// Time math outside render.
const since = (days: number) => new Date(Date.now() - days * 86_400_000).toISOString();
const when = (iso: string, tz: string) => new Date(iso).toLocaleString("en-US", { weekday: "short", hour: "numeric", minute: "2-digit", timeZone: tz });

const STATUS: Record<string, string> = { applied: "Made", pending_coach: "Waiting for you", reverted: "Reverted", blocked: "Blocked", proposed: "Suggested", dismissed: "Athlete kept the plan", declined: "You declined" };

/** Coach view of one athlete's Spotter: how much it may do, and everything it did, with one-tap revert. */
export default async function SpotterCoachPanel({ athleteId, firstName, tz }: { athleteId: string; firstName: string; tz: string }) {
  const supabase = await createClient();
  const [{ data: coaching }, { data: rows }] = await Promise.all([
    supabase.from("athlete_coaching").select("spotter_mode").eq("athlete_id", athleteId).maybeSingle(),
    supabase
      .from("spotter_changes")
      .select("id, kind, summary, why, evidence, request, status, reasons, created_at, reverted_by")
      .eq("athlete_id", athleteId)
      .gte("created_at", since(14))
      .neq("status", "dismissed")
      .order("created_at", { ascending: false })
      .limit(30),
  ]);
  const mode = (coaching?.spotter_mode as "off" | "suggest" | "auto" | undefined) ?? "suggest";

  return (
    <section id="spotter" className="scroll-mt-6 rounded-[28px] border border-white/10 bg-white/[0.055] p-6 lg:col-span-2">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-medium">Spotter</h2>
          <p className="mt-1 max-w-prose text-sm text-white/55">
            {firstName}&apos;s training assistant. It changes their calendar inside your guardrails (key sessions, tests and race week stay yours) and you get one notification an hour.
          </p>
        </div>
        <SpotterModePicker athleteId={athleteId} mode={mode} />
      </div>
      {rows?.length ? (
        <ul className="mt-4 space-y-2">
          {rows.map((r) => (
            <li key={r.id} className="rounded-2xl bg-white/[0.04] p-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-white/50">
                    {when(r.created_at, tz)} · {STATUS[r.status] ?? r.status}
                    {r.status === "reverted" && r.reverted_by === athleteId ? " by them" : ""}
                  </p>
                  <p className="font-medium">{r.summary}</p>
                  {r.request && <p className="mt-0.5 text-xs text-white/45">They said: “{r.request}”</p>}
                  {r.why && <p className="mt-1 text-sm text-white/65">{r.why}</p>}
                  {!!(r.evidence as string[] | null)?.length && <p className="mt-1 text-xs text-white/50">Based on: {(r.evidence as string[]).join("; ")}</p>}
                  {!!r.reasons?.length && <p className="mt-1 text-xs text-amber-100/70">{r.reasons.join(" ")}</p>}
                </div>
                {r.status === "applied" && <RevertButton id={r.id} />}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-white/45">Nothing from Spotter in the last two weeks.</p>
      )}
    </section>
  );
}
