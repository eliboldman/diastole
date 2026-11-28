// One-off (2026-11-28): give every upcoming swim a rest between sets (withSetRests), then re-send
// the ones already on Garmin so the watch has the new version. Drafts and approved-but-unsent rows
// are only updated; the evening job sends them with the rests.
//
//   node scripts/swim-set-rests.ts --dry-run
//   node scripts/swim-set-rests.ts
import { existsSync, readFileSync } from "node:fs";

import { toGarminWorkout, withSetRests, type PoolUnit, type Sport, type Step } from "../lib/workouts/garmin-format.ts";

const DRY = process.argv.includes("--dry-run");
const env = Object.fromEntries(
  (existsSync(".env.local") ? readFileSync(".env.local", "utf8") : "")
    .split("\n")
    .map((l) => /^([A-Z0-9_]+)=(.*)$/.exec(l.trim()))
    .filter((m): m is RegExpExecArray => Boolean(m))
    .map((m) => [m[1], m[2].replace(/^["']|["']$/g, "")]),
);
const { createClient } = await import("@supabase/supabase-js");
const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });

const { data: rows, error } = await db
  .from("planned_workouts")
  .select("id, athlete_id, scheduled_date, title, description, steps, status, approved_at, external_id, garmin_schedule_id, pool_length, pool_unit")
  .eq("sport", "swim")
  .is("deleted_at", null)
  .gte("scheduled_date", today)
  .in("status", ["draft", "approved", "sent"])
  .order("scheduled_date");
if (error) throw error;

const changed = (rows ?? []).filter((w) => JSON.stringify(withSetRests(w.steps as Step[])) !== JSON.stringify(w.steps));
console.log(`${DRY ? "DRY RUN · " : ""}${rows?.length ?? 0} upcoming swims, ${changed.length} get set rests.`);
for (const w of changed) {
  const added = withSetRests(w.steps as Step[]).length - (w.steps as Step[]).length;
  console.log(`  ${w.scheduled_date} ${w.athlete_id.slice(0, 8)} ${w.status.padEnd(8)} +${added} rests  ${w.title}`);
}
if (DRY) process.exit(0);

for (const w of changed) {
  const { error: e } = await db.from("planned_workouts").update({ steps: withSetRests(w.steps as Step[]) }).eq("id", w.id);
  if (e) console.error(`  update failed ${w.id}: ${e.message}`);
}

// ------------------------------------------------------------------ Garmin re-sends (mirrors scripts/import-pcb-plan.ts)
const GARMIN_API = "https://apis.garmin.com";
const tokens = new Map<string, string>();
async function accessToken(athlete: string): Promise<string> {
  const have = tokens.get(athlete);
  if (have) return have;
  const { data, error: e } = await db.rpc("get_garmin_tokens", { p_athlete: athlete });
  if (e || !data?.[0]) throw new Error(`No Garmin tokens: ${e?.message ?? "none"}`);
  const row = data[0];
  if (new Date(row.expires_at).getTime() > Date.now()) return tokens.set(athlete, row.access_token).get(athlete)!;
  for (const v of [{ host: "https://diauth.garmin.com", basic: true }, { host: "https://connectapi.garmin.com", basic: false }]) {
    const body = new URLSearchParams({ grant_type: "refresh_token", refresh_token: row.refresh_token });
    const headers: Record<string, string> = { "Content-Type": "application/x-www-form-urlencoded" };
    if (v.basic) headers.Authorization = `Basic ${Buffer.from(`${env.GARMIN_CLIENT_ID.trim()}:${env.GARMIN_CLIENT_SECRET.trim()}`).toString("base64")}`;
    else {
      body.set("client_id", env.GARMIN_CLIENT_ID.trim());
      body.set("client_secret", env.GARMIN_CLIENT_SECRET.trim());
    }
    const res = await fetch(`${v.host}/di-oauth2-service/oauth/token`, { method: "POST", headers, body });
    if (!res.ok) continue;
    const t = (await res.json()) as { access_token: string; refresh_token: string; expires_in: number };
    const { error: saveErr } = await db.rpc("save_garmin_tokens", {
      p_athlete: athlete, p_access: t.access_token, p_refresh: t.refresh_token, p_expires_at: new Date(Date.now() + (t.expires_in - 600) * 1000).toISOString(),
    });
    if (saveErr) throw new Error(`Refreshed the Garmin token but couldn't save it: ${saveErr.message}`);
    return tokens.set(athlete, t.access_token).get(athlete)!;
  }
  throw new Error("Garmin token refresh failed.");
}
const garmin = async (athlete: string, path: string, init: RequestInit = {}) =>
  fetch(`${GARMIN_API}${path}`, { ...init, headers: { ...init.headers, Authorization: `Bearer ${await accessToken(athlete)}` } });

let resent = 0;
for (const w of changed.filter((x) => x.status === "sent" && x.external_id)) {
  try {
    if (w.garmin_schedule_id) await garmin(w.athlete_id, `/training-api/schedule/${w.garmin_schedule_id}`, { method: "DELETE" });
    const del = await garmin(w.athlete_id, `/training-api/workout/v2/${w.external_id}`, { method: "DELETE" });
    if (!del.ok && del.status !== 404) throw new Error(`couldn't remove the old copy (${del.status})`);
    await db.from("planned_workouts").update({ external_id: null, garmin_schedule_id: null }).eq("id", w.id);

    const body = toGarminWorkout({
      title: w.title, description: w.description, sport: "swim" as Sport, steps: withSetRests(w.steps as Step[]),
      pool: w.pool_length && w.pool_unit ? { length: Number(w.pool_length), unit: w.pool_unit as PoolUnit } : null,
    });
    const created = await garmin(w.athlete_id, "/workoutportal/workout/v2", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!created.ok) throw new Error(`Garmin rejected it (${created.status}): ${(await created.text()).slice(0, 200)}`);
    const { workoutId } = (await created.json()) as { workoutId: number };
    const scheduled = await garmin(w.athlete_id, "/training-api/schedule/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ workoutId, date: w.scheduled_date }) });
    if (!scheduled.ok) throw new Error(`Garmin couldn't schedule it (${scheduled.status})`);
    const text = await scheduled.text();
    let scheduleId: string | null = null;
    try {
      const p = JSON.parse(text);
      scheduleId = String(typeof p === "object" && p ? (p.scheduleId ?? p.id ?? "") : p) || null;
    } catch {
      scheduleId = text.trim() || null;
    }
    await db.from("planned_workouts").update({ status: "sent", sent_at: new Date().toISOString(), external_id: String(workoutId), garmin_schedule_id: scheduleId }).eq("id", w.id);
    resent++;
    console.log(`  re-sent ${w.scheduled_date} ${w.title}`);
  } catch (e) {
    console.error(`  re-send failed ${w.scheduled_date} ${w.title}: ${(e as Error).message}`);
  }
}
console.log(`Updated ${changed.length}; re-sent ${resent} to Garmin.`);
