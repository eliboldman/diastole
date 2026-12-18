import type { Metadata } from "next";

import DashboardShell from "@/components/layout/DashboardShell";
import SpotterChat from "@/components/spotter/SpotterChat";
import { createAdminClient, createClient, requireUser } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Spotter · Diastole" };

const UUID = /^[0-9a-f-]{36}$/i;

/** Spotter: the athlete's training assistant. Changes their own calendar inside the coach's guardrails. */
export default async function SpotterPage({ searchParams }: { searchParams: Promise<{ w?: string }> }) {
  const me = await requireUser();
  const sp = await searchParams;
  const supabase = await createClient();
  const coachId = me.coach_id && me.coach_id !== me.id ? me.coach_id : null;
  // The coach's setting is coach-only data; read just the mode, for this athlete.
  const [{ data: coaching }, { data: coach }, { data: focus }] = await Promise.all([
    createAdminClient().from("athlete_coaching").select("spotter_mode").eq("athlete_id", me.id).maybeSingle(),
    coachId ? supabase.from("profiles").select("full_name").eq("id", coachId).maybeSingle() : Promise.resolve({ data: null }),
    sp.w && UUID.test(sp.w) ? supabase.from("planned_workouts").select("id, title, scheduled_date").eq("id", sp.w).eq("athlete_id", me.id).is("deleted_at", null).maybeSingle() : Promise.resolve({ data: null }),
  ]);
  const mode = (coaching?.spotter_mode as "off" | "suggest" | "auto" | undefined) ?? (coachId ? "suggest" : "auto");
  const coachFirst = ((coach as { full_name: string | null } | null)?.full_name ?? "").trim().split(/\s+/)[0] || "your coach";

  return (
    <DashboardShell role={me.role === "coach" ? "coach" : "athlete"}>
      <h1 className="text-4xl font-bold tracking-tight">Spotter</h1>
      <p className="mt-2 text-white/55">
        Tell it what&apos;s going on and it adjusts your plan, using your data and {coachFirst === "your coach" ? "your coach's" : `${coachFirst}'s`} coaching.
        {coachId && (mode === "auto" ? ` Allowed changes happen right away; ${coachFirst} sees each one and you can undo.` : ` You confirm each change; ${coachFirst} sees each one.`)}
      </p>
      <div className="mt-6">
        <SpotterChat mode={mode} coachFirst={coachFirst} focus={focus ? { id: focus.id, title: focus.title } : null} />
      </div>
    </DashboardShell>
  );
}
