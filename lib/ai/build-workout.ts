"use server";

import { DEFAULT_SETTINGS, monthToDateSpend, type AiModel } from "@/lib/ai/coach";
import { buildWorkoutCore, type BuildResult } from "@/lib/ai/build-core";
import { createAdminClient, createClient, requireCoach } from "@/lib/supabase/server";
import type { Pool, Sport } from "@/lib/workouts/garmin-format";

const UUID = /^[0-9a-f-]{36}$/i;

/** Build a workout from the coach's words. Returns steps for the builder to show; nothing is saved or sent. */
export async function buildWorkoutFromPrompt(input: {
  athleteId: string;
  prompt: string;
  sport: Sport | null; // the builder's current sport, as a hint
  paceUnit: "mi" | "km";
  pool: Pool;
}): Promise<BuildResult> {
  const me = await requireCoach();
  if (!input.prompt.trim()) return { ok: false, error: "Describe the workout first." };
  if (!UUID.test(input.athleteId)) return { ok: false, error: "Unknown athlete." };
  if (!process.env.ANTHROPIC_API_KEY) return { ok: false, error: "No Anthropic API key is configured." };
  const supabase = await createClient();
  const admin = createAdminClient();

  // Only the coach's own athletes (or themself).
  const { data: athlete } = await supabase.from("profiles").select("id, full_name, coach_id").eq("id", input.athleteId).maybeSingle();
  if (!athlete || (athlete.id !== me.id && athlete.coach_id !== me.id)) return { ok: false, error: "That athlete isn't yours." };

  const { data: s } = await admin.from("coach_settings").select("ai_enabled, ai_model, ai_monthly_cap_usd").eq("coach_id", me.id).maybeSingle();
  const settings = { ...DEFAULT_SETTINGS, ...(s ?? {}) };
  if (!settings.ai_enabled) return { ok: false, error: "The coaching assistant is turned off in Me › Settings › Coaching assistant." };
  const spent = await monthToDateSpend(me.id);
  if (spent >= Number(settings.ai_monthly_cap_usd) - 0.01) return { ok: false, error: "Monthly AI cap reached." };

  return buildWorkoutCore({ ...input, coachId: me.id, strongModel: settings.ai_model as AiModel, trigger: "build" });
}
