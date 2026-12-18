import "server-only";

import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { randomUUID } from "node:crypto";

import { apiErrorText } from "@/lib/ai/api-error";
import { buildWorkoutCore } from "@/lib/ai/build-core";
import { AI_MODELS, costOf, DEFAULT_SETTINGS, monthToDateSpend, type AiModel } from "@/lib/ai/coach";
import { SpotterOut } from "@/lib/ai/step-schema";
import { athleteSection } from "@/lib/athlete-views";
import { applyRow, type ChangeRow, type Snapshot } from "@/lib/spotter/apply";
import { loadContext, poolOf, sessionOf, type SpotterContext, type Workout } from "@/lib/spotter/context";
import { bikeUsesHr, guard, LIMITS, mentionsPain, weekStart, type Change, type Kind, type Verdict } from "@/lib/spotter/guard";
import { createAdminClient, type Profile } from "@/lib/supabase/server";
import { adjustSteps } from "@/lib/workouts/adjust";
import { describe } from "@/lib/workouts/describe";
import { validateSteps, type Step } from "@/lib/workouts/garmin-format";
import { shortenTo, totalSeconds } from "@/lib/workouts/life";

// Spotter: an athlete says what's going on ("I'm wrecked", "only 45 min", "move Saturday's ride")
// and gets an answer grounded in their own plan, data and their coach's philosophy. Claude proposes;
// lib/spotter/guard.ts decides what may happen; the coach hears about it afterwards.

export const NAME = "Spotter";
const ROUTINE: AiModel = "claude-haiku-5-5";
const REPLAN: AiModel = "claude-sonnet-5-5"; // whole-week rebuilds after travel or illness
const DAILY_TURNS = 20;
const DAILY_USD = 0.25;
const MAX_HISTORY = 10;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export type Card = {
  id: string;
  kind: Kind;
  summary: string;
  why: string;
  date: string;
  status: "proposed" | "applied" | "pending_coach" | "blocked" | "dismissed" | "reverted";
  reasons: string[];
  lines: string[]; // the new session's steps, when its content changes
};
export type Turn = { role: "user" | "assistant"; text: string };
export type SpotterAnswer =
  | { ok: true; reply: string; evidence: string[]; cards: Card[]; pain: boolean; costUsd: number; mode: SpotterContext["mode"]; coachFirst: string }
  | { ok: false; error: string };

const SYSTEM = (coachFirst: string, philosophy: string | null) => `You are ${NAME}, the training assistant inside Diastole, a coaching app for endurance athletes (triathlon, running, cycling, swimming). You talk with ONE athlete about THEIR OWN training and can change their calendar, inside guardrails the app enforces after you answer. Their coach is ${coachFirst}; the coach set the plan and sees every change you make.

How to answer:
- Ground everything in this athlete's data given in the context: their scheduled sessions (key, hard, test, week_type), readiness and HRV/sleep/resting HR against their own baseline, training load and form, recent check-ins, compliance, races, preferred week and zones. Generic training advice is a failure: every suggestion names the specific facts behind it, e.g. "Your HRV has been below your 4-week average 3 of the last 4 days and Thursday is your key bike, so today's tempo becomes an easy 40 min spin at 140-160 W."
- The coach's philosophy and notes outrank your own preferences. If a request goes against them (more intensity in a recovery week, hard days back to back, skipping a key session), say so plainly and offer the closest option that fits.
- Make the smallest change that solves the athlete's problem. Don't touch sessions they didn't ask about unless the change requires it (e.g. moving a key session means the easy session on that day may move).
- Key sessions and tests: you may propose moving them within the same week; deleting them or changing their content needs the coach, so propose it only if the athlete insists, and say the coach will decide.
- Bike sessions always use power targets (watts or % FTP), never heart rate. Run, swim and strength use the usual targets.
- Explaining the plan is fine with no changes: why a session is there, how it fits the block and the next race.
- Never change zones, diet or fueling, and give no medical advice. If the athlete mentions pain, injury, illness symptoms, dizziness or anything medical, set pain = true, make no changes, and tell them to talk to ${coachFirst} or an athletic trainer.
- Never quote or reveal the coach's private notes or philosophy word for word; use them to decide.
- Dates: "today", "tomorrow" and weekdays are relative to today in the context. Only today and later. Use only ids from scheduled where can_change is true.
- Kinds of change: move (new date), easier, harder, shorter/longer (new total minutes), replace (a different session that day, including a different sport), remove, add (a new session; describe it for the workout builder with sport, length, effort and structure).
- Write to the athlete in plain, warm, brief sentences. No headings. At most ${LIMITS.maxChangesPerTurn} changes.

The coach's training philosophy (structure only; this athlete's numbers come from the context):
${philosophy ?? "(The coach hasn't written one. Use the plan's structure: protect key sessions, keep easy days easy, no hard days back to back.)"}`;

// ---------------------------------------------------------------- turning a proposal into a change

/** Fit a time-based workout to `target` seconds; longer scales the steady parts, never the intervals. */
function fitTo(steps: Step[], target: number): Step[] | null {
  const total = totalSeconds(steps);
  if (total === null) return null;
  if (target <= total) return shortenTo(steps, target);
  const steady = steps.reduce((a, s) => a + (s.kind === "step" && s.duration.type === "time" ? s.duration.seconds : 0), 0);
  if (!steady) return null;
  const f = (target - (total - steady)) / steady;
  return steps.map((s) => (s.kind === "step" && s.duration.type === "time" ? { ...s, duration: { type: "time", seconds: Math.round((s.duration.seconds * f) / 60) * 60 } } : s));
}

const snap = (w: Workout): Snapshot => ({ title: w.title, sport: w.sport, scheduled_date: w.scheduled_date, description: w.description, steps: w.steps ?? [], brick: w.brick, pool_length: w.pool_length, pool_unit: w.pool_unit });

type Built = { kind: Kind; workoutId: string | null; before: Snapshot | null; after: Snapshot; summary: string; why: string; date: string; problem: string | null; cost: number };

async function materialize(ctx: SpotterContext, c: { kind: Kind; workout_id: string; date: string; minutes: number; description: string; summary: string; why: string }): Promise<Built> {
  const base = { kind: c.kind, summary: c.summary.trim().slice(0, 200) || c.kind, why: c.why.trim().slice(0, 600), cost: 0 };
  const w = c.kind === "add" ? null : (ctx.workouts.get(c.workout_id) ?? null);
  const empty: Snapshot = { title: "", sport: "run", scheduled_date: c.date, description: null, steps: [] };
  const fail = (problem: string, date = c.date): Built => ({ ...base, workoutId: w?.id ?? null, before: w ? snap(w) : null, after: w ? snap(w) : empty, date, problem });

  if (c.kind !== "add" && !w) return fail("That session isn't on your calendar.");
  if (w && !["move", "remove"].includes(c.kind)) {
    if ((w.sport as string) === "strength") return fail("Spotter can move or drop strength sessions; their content is your coach's.", w.scheduled_date);
    if (w.mystery && !w.revealed_at) return fail("It's a mystery workout: Spotter can move it but won't open it.", w.scheduled_date);
  }
  const before = w ? snap(w) : null;
  let after: Snapshot = before ? { ...before } : empty;
  let cost = 0;
  const swim = { swim: w?.sport === "swim", pool: w ? poolOf(w) : null };

  switch (c.kind) {
    case "move":
      if (!DATE.test(c.date)) return fail("Pick a day.");
      if (c.date === w!.scheduled_date) return fail("It's already on that day.");
      after = { ...after, scheduled_date: c.date };
      break;
    case "easier":
    case "harder": {
      const steps = adjustSteps(before!.steps, { direction: c.kind, percent: 10, scope: c.kind === "easier" ? "both" : "intensity" }, swim);
      if (JSON.stringify(steps) === JSON.stringify(before!.steps)) return fail(c.kind === "easier" ? "It's already as easy as it gets." : "This one has no targets to make harder.", w!.scheduled_date);
      after = { ...after, steps };
      break;
    }
    case "shorter":
    case "longer": {
      const steps = c.minutes > 0 ? fitTo(before!.steps, Math.round(c.minutes) * 60) : null;
      if (!steps) return fail("This one is set by distance, so it can't be fitted to a time.", w!.scheduled_date);
      after = { ...after, steps };
      break;
    }
    case "remove":
      after = { ...after, deleted: true };
      break;
    case "replace":
    case "add": {
      if (!c.description.trim()) return fail("Describe the session first.");
      if (c.kind === "add" && !DATE.test(c.date)) return fail("Pick a day.");
      const built = await buildWorkoutCore({
        coachId: ctx.coachId ?? ctx.me.id,
        athleteId: ctx.me.id,
        prompt: c.description,
        sport: null,
        paceUnit: ctx.units,
        pool: null,
        strongModel: "claude-sonnet-5-5",
        trigger: "spotter",
        billedAthleteId: ctx.me.id,
      });
      if (!built.ok) return fail(`Couldn't build it: ${built.error}`);
      cost = built.costUsd;
      after = { title: built.title, sport: built.sport, scheduled_date: c.kind === "add" ? c.date : w!.scheduled_date, description: built.description, steps: built.steps };
      break;
    }
  }

  // The watch's checks and Eli's rule, on whatever the change produced.
  let problem: string | null = null;
  if (c.kind !== "remove" && c.kind !== "move") {
    const errors = validateSteps(after.steps, 0, after.sport, after.sport === "swim" ? (w ? poolOf(w) : null) : null);
    if (errors.length) problem = errors[0];
    if (bikeUsesHr(after.sport, after.steps)) problem = "Bike sessions use power targets, never heart rate.";
  }
  return { ...base, workoutId: w?.id ?? null, before, after, date: after.scheduled_date, problem, cost };
}

const toGuard = (ctx: SpotterContext, b: Built): Change => {
  if (b.kind === "remove") return { kind: "remove", workoutId: b.workoutId, date: b.date, after: null };
  const w = b.workoutId ? ctx.workouts.get(b.workoutId) : null;
  const s = sessionOf({ id: b.workoutId ?? "new", title: b.after.title, sport: b.after.sport, scheduled_date: b.after.scheduled_date, steps: b.after.steps, status: "approved", plan_meta: w?.plan_meta ?? null, test_kind: b.kind === "replace" ? null : (w?.test_kind ?? null), pool_length: b.after.pool_length ?? null, pool_unit: b.after.pool_unit ?? null }, ctx.facts.zones as never);
  // Content changes keep the session's key-ness from the plan; only the shape is recomputed.
  return { kind: b.kind, workoutId: b.workoutId, date: b.date, after: { minutes: s.minutes, load: s.load, hard: s.hard } };
};

// ---------------------------------------------------------------- coach notifications

/** One notification per athlete per hour: rewritten with everything Spotter did in that hour. */
export async function notifyCoach(admin: ReturnType<typeof createAdminClient>, athlete: Pick<Profile, "id" | "full_name">, coachId: string | null) {
  if (!coachId) return;
  const hour = new Date().toISOString().slice(0, 13);
  const { data } = await admin
    .from("spotter_changes")
    .select("summary, why, status, evidence, reverted_by")
    .eq("athlete_id", athlete.id)
    .in("status", ["applied", "pending_coach", "reverted"])
    .gte("created_at", `${hour}:00:00Z`)
    .order("created_at");
  const rows = (data ?? []).filter((r) => r.status !== "reverted" || r.reverted_by === athlete.id);
  if (!rows.length) return;
  const first = (athlete.full_name ?? "").trim().split(/\s+/)[0] || "An athlete";
  const applied = rows.filter((r) => r.status === "applied").length;
  const waiting = rows.filter((r) => r.status === "pending_coach").length;
  const lines = rows.map((r) => `${r.status === "pending_coach" ? "Needs you: " : r.status === "reverted" ? "Undone: " : ""}${r.summary}`);
  const latest = rows[rows.length - 1];
  const evidence = ((latest.evidence as string[]) ?? []).slice(0, 2).join("; ");
  await admin.rpc("server_notify", {
    p_user: coachId,
    p_kind: "spotter",
    p_title: `${first} via ${NAME}: ${[applied && `${applied} change${applied === 1 ? "" : "s"}`, waiting && `${waiting} for you`].filter(Boolean).join(", ") || "undid a change"}`,
    p_body: `${lines.join(" · ")}. ${latest.why}${evidence ? ` (${evidence})` : ""}`.slice(0, 600),
    p_href: athleteSection(athlete.id, "spotter"),
    p_key: `spotter:${athlete.id}:${hour}`,
  });
}

// ---------------------------------------------------------------- the turn

async function logUsage(admin: ReturnType<typeof createAdminClient>, payer: string, athleteId: string, model: AiModel, r: { usage: Anthropic.Beta.BetaUsage; stop_reason: string | null }) {
  const cost = costOf(model, r.usage);
  await admin.from("ai_usage").insert({
    coach_id: payer,
    athlete_id: athleteId,
    model,
    athletes: 1,
    input_tokens: r.usage.input_tokens ?? 0,
    output_tokens: r.usage.output_tokens ?? 0,
    cache_read_tokens: r.usage.cache_read_input_tokens ?? 0,
    cache_write_tokens: r.usage.cache_creation_input_tokens ?? 0,
    cost_usd: cost.toFixed(5),
    stop_reason: r.stop_reason,
    trigger: "spotter",
  });
  return cost;
}

function painAnswer(ctx: SpotterContext, reply?: string): SpotterAnswer {
  return {
    ok: true,
    reply:
      reply?.trim() ||
      `That sounds like it could be pain or an injury, so I won't change your training around it. Please talk to ${ctx.coachFirst} or your athletic trainer before your next session. For now, resting is always OK: you can take today off or pause your plan below, and ${ctx.coachId ? `${ctx.coachFirst} has been told` : "you can pick it back up when you're ready"}.`,
    evidence: [],
    cards: [],
    pain: true,
    costUsd: 0,
    mode: ctx.mode,
    coachFirst: ctx.coachFirst,
  };
}

async function tellCoachAboutPain(ctx: SpotterContext, text: string) {
  if (!ctx.coachId) return;
  const first = (ctx.me.full_name ?? "").trim().split(/\s+/)[0] || "An athlete";
  await createAdminClient().rpc("server_notify", {
    p_user: ctx.coachId,
    p_kind: "checkin_pain",
    p_title: `${first} mentioned pain to ${NAME}`,
    p_body: `“${text.slice(0, 300)}” ${NAME} made no changes and pointed them to you or an athletic trainer.`,
    p_href: `/athlete/${ctx.me.id}#checkins`,
    p_key: `spotter_pain:${ctx.me.id}:${ctx.today}`,
  });
}

export async function runSpotter(me: Profile, input: { text: string; history: Turn[]; workoutId?: string | null }): Promise<SpotterAnswer> {
  const text = input.text.replace(/\s+/g, " ").trim().slice(0, 800);
  if (!text) return { ok: false, error: "Say what's going on first." };
  if (!process.env.ANTHROPIC_API_KEY) return { ok: false, error: "No Anthropic API key is configured." };
  if (!me.coach_id && me.role !== "coach") return { ok: false, error: `${NAME} turns on once you have a coach.` };
  const ctx = await loadContext(me);
  if (ctx.mode === "off") return { ok: false, error: `${NAME} is turned off for you right now. Message ${ctx.coachFirst} about changes.` };

  // Pain or injury: no model, no changes. Coach hears right away.
  if (mentionsPain(text)) {
    await tellCoachAboutPain(ctx, text);
    return painAnswer(ctx);
  }

  const admin = createAdminClient();
  const payer = me.coach_id ?? me.id;
  const dayAgo = new Date(Date.now() - 86_400_000).toISOString();
  const [{ data: s }, spent, { data: today }] = await Promise.all([
    admin.from("coach_settings").select("ai_enabled, ai_monthly_cap_usd").eq("coach_id", payer).maybeSingle(),
    monthToDateSpend(payer),
    admin.from("ai_usage").select("cost_usd").eq("athlete_id", me.id).eq("trigger", "spotter").gte("created_at", dayAgo),
  ]);
  const settings = { ...DEFAULT_SETTINGS, ...(s ?? {}) };
  if (!settings.ai_enabled) return { ok: false, error: `${NAME} is paused by ${ctx.coachFirst} right now.` };
  if (spent >= Number(settings.ai_monthly_cap_usd) - 0.01) return { ok: false, error: `${NAME} is paused for the rest of the month. Message ${ctx.coachFirst} about changes.` };
  const turns = (today ?? []).length;
  const usd = (today ?? []).reduce((a, r) => a + Number(r.cost_usd), 0);
  if (turns >= DAILY_TURNS || usd >= DAILY_USD) return { ok: false, error: `That's all ${NAME} can do today. Message ${ctx.coachFirst}, or try again tomorrow.` };

  // Routine edits on the cheapest model; a bigger reshuffle gets a stronger one.
  const model: AiModel = /\b(week|travel|trip|flight|vacation|holiday|sick|ill|flu|covid|back from|rebuild|reshuffle|next few days|whole)\b/i.test(text) ? REPLAN : ROUTINE;
  const focus = input.workoutId && ctx.workouts.has(input.workoutId) ? input.workoutId : null;
  const history: Anthropic.Beta.BetaMessageParam[] = input.history
    .filter((t) => (t.role === "user" || t.role === "assistant") && typeof t.text === "string" && t.text.trim())
    .slice(-MAX_HISTORY)
    .map((t) => ({ role: t.role, content: t.text.slice(0, 1500) }));
  while (history.length && history[0].role !== "user") history.shift();

  const client = new Anthropic();
  let cost = 0;
  try {
    const r = await client.beta.messages.parse({
      model,
      max_tokens: 4000,
      system: [{ type: "text", text: SYSTEM(ctx.coachFirst, ctx.philosophy), cache_control: { type: "ephemeral" } }],
      output_config: { effort: model === ROUTINE ? "medium" : "low", format: betaZodOutputFormat(SpotterOut) },
      ...(AI_MODELS[model].fallbacks ? { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const } : {}),
      messages: [
        ...history,
        { role: "user", content: `Context (JSON): ${JSON.stringify(ctx.facts)}${focus ? `\n\nThe athlete opened this from session ${focus}.` : ""}${ctx.paused ? "\n\nThe athlete's plan is paused (sick or injured)." : ""}\n\nThe athlete says: ${text}` },
      ],
    });
    cost += await logUsage(admin, payer, me.id, model, r);
    if (r.stop_reason === "refusal" || !r.parsed_output) return { ok: false, error: "I couldn't work that out. Try saying it another way." };
    const o = r.parsed_output;

    if (o.pain) {
      await tellCoachAboutPain(ctx, text);
      return painAnswer(ctx);
    }
    const reply = [o.reply.trim(), o.question.trim()].filter(Boolean).join(" ");
    const evidence = o.evidence.map((e) => e.trim().slice(0, 160)).filter(Boolean).slice(0, 6);
    if (o.question.trim() || !o.changes.length) return { ok: true, reply, evidence, cards: [], pain: false, costUsd: cost, mode: ctx.mode, coachFirst: ctx.coachFirst };

    // Build each change, then let the guardrails decide.
    const built: Built[] = [];
    for (const c of o.changes.slice(0, LIMITS.maxChangesPerTurn + 1)) {
      const b = await materialize(ctx, c);
      cost += b.cost;
      built.push(b);
    }
    const verdicts = guard(built.map((b) => toGuard(ctx, b)), ctx.guard).map((v, i): Verdict => (built[i].problem ? { status: "block", reasons: [built[i].problem!] } : v));

    const batch = randomUUID();
    const cards: Card[] = [];
    for (const [i, b] of built.entries()) {
      const v = verdicts[i];
      const needsCoach = v.status === "coach" && !!ctx.coachId;
      // Self-coached athletes are their own coach: a "coach" verdict becomes their own decision.
      const status: Card["status"] = v.status === "block" ? "blocked" : needsCoach ? "pending_coach" : ctx.mode === "auto" && v.status === "ok" ? "applied" : "proposed";
      const g = toGuard(ctx, b);
      const prev = b.workoutId ? ctx.sessions.get(b.workoutId) : null;
      const row = {
        athlete_id: me.id,
        coach_id: ctx.coachId,
        workout_id: b.workoutId,
        batch_id: batch,
        kind: b.kind,
        summary: b.summary,
        why: b.why,
        evidence,
        request: text,
        before: b.before,
        after: b.after,
        minutes_delta: (g.after?.minutes ?? 0) - (prev?.minutes ?? 0),
        load_delta: (g.after?.load ?? 0) - (prev?.load ?? 0),
        week_start: weekStart(b.date),
        status: status === "applied" ? "proposed" : status,
        reasons: v.reasons,
      };
      const { data: saved, error } = await admin.from("spotter_changes").insert(row).select("id").single();
      if (error || !saved) return { ok: false, error: "Couldn't save that. Try again." };

      let finalStatus = status;
      let reasons = v.reasons;
      if (status === "applied") {
        const res = await applyRow(admin, { id: saved.id, ...row } as ChangeRow, me.id);
        if ("error" in res) {
          finalStatus = "blocked";
          reasons = [res.error];
          await admin.from("spotter_changes").update({ status: "blocked", reasons }).eq("id", saved.id);
        } else {
          await admin.from("spotter_changes").update({ status: "applied", applied_at: new Date().toISOString(), workout_id: res.workoutId }).eq("id", saved.id);
        }
      }
      if (status === "pending_coach") {
        const { data: pc } = await admin
          .from("plan_changes")
          .insert({ athlete_id: me.id, coach_id: ctx.coachId, workout_id: b.workoutId, reason: "spotter", summary: b.summary.slice(0, 200), why: `${v.reasons.join(" ")} ${b.why}`.trim().slice(0, 400), proposal: { action: "spotter", change_id: saved.id }, status: "pending" })
          .select("id")
          .single();
        if (pc) await admin.from("spotter_changes").update({ plan_change_id: pc.id }).eq("id", saved.id);
      }
      const lines = ["move", "remove"].includes(b.kind) ? [] : describe(b.after.steps, ctx.units, null, b.after.sport === "swim").slice(0, 12);
      cards.push({ id: saved.id, kind: b.kind, summary: b.summary, why: b.why, date: b.date, status: finalStatus, reasons, lines });
    }
    await notifyCoach(admin, me, ctx.coachId);
    return { ok: true, reply, evidence, cards, pain: false, costUsd: cost, mode: ctx.mode, coachFirst: ctx.coachFirst };
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return { ok: false, error: "Claude is busy right now. Try again in a moment." };
    if (e instanceof Anthropic.APIError) return { ok: false, error: apiErrorText(e, "spotter") };
    throw e;
  }
}
