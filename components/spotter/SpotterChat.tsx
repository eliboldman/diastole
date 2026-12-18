"use client";

import { ArrowUp, Check, Clock, Loader2, RotateCcw, ShieldAlert, Sparkles, Undo2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";

import { askSpotter, confirmSpotterChange, dismissSpotterChange, restToday, undoSpotterChange } from "@/lib/spotter/actions";
import type { Card } from "@/lib/spotter/run";
import { startPause } from "@/lib/workouts/life-actions";

type Turn = { role: "user" | "assistant"; text: string; evidence?: string[]; cards?: Card[]; pain?: boolean; error?: boolean; cost?: number };
type Mode = "off" | "suggest" | "auto";

const STARTERS = ["I'm wrecked, can I go easy today?", "I only have 45 min today", "Move Saturday's long ride to Sunday", "Why is Thursday's session there?"];
const day = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });

/** Spotter: tell it what's going on; it answers from your plan and data and changes your calendar inside your coach's limits. */
export default function SpotterChat({ mode, coachFirst, focus }: { mode: Mode; coachFirst: string; focus: { id: string; title: string } | null }) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, startAsk] = useTransition();
  const end = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);

  // No restore after a reload on purpose: an old card's Do it would act on a stale suggestion.
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turns, busy]);

  const setCard = (id: string, patch: Partial<Card>) => setTurns((ts) => ts.map((t) => (t.cards ? { ...t, cards: t.cards.map((c) => (c.id === id ? { ...c, ...patch } : c)) } : t)));

  function ask(q: string) {
    const text = q.trim();
    if (!text || busy) return;
    const history = turns.filter((t) => !t.error).map(({ role, text }) => ({ role, text }));
    setTurns((t) => [...t, { role: "user", text }]);
    setDraft("");
    startAsk(async () => {
      try {
        const r = await askSpotter({ text, history, workoutId: focus?.id ?? null });
        setTurns((t) => [...t, r.ok ? { role: "assistant", text: r.reply, evidence: r.evidence, cards: r.cards, pain: r.pain, cost: r.costUsd } : { role: "assistant", text: r.error, error: true }]);
      } catch {
        setTurns((t) => [...t, { role: "assistant", text: "Couldn't reach Spotter. Try again.", error: true }]);
      }
      box.current?.focus();
    });
  }

  if (mode === "off")
    return (
      <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5 text-sm text-white/65">
        Spotter is turned off for you right now. <Link href="/messages" className="text-emerald-200 underline">Message {coachFirst}</Link> about changes, or use “Life happened?” on Today.
      </div>
    );

  return (
    <div className="flex min-h-[calc(100dvh-14rem)] flex-col">
      <div className="flex-1 space-y-5">
        {turns.length === 0 && (
          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm text-white/65">
              {focus ? <>About <span className="text-white">{focus.title}</span>. </> : null}
              Say it how you&apos;d say it to {coachFirst}: tired, short on time, travelling, want to swap days. Spotter reads your plan, recovery and recent training, and keeps key sessions where {coachFirst} wants them.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {STARTERS.map((s) => (
                <button key={s} type="button" onClick={() => ask(s)} className="min-h-10 rounded-full border border-white/10 px-3 text-left text-sm text-white/80 transition hover:bg-white/[0.06]">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {turns.map((t, i) =>
          t.role === "user" ? (
            <div key={i} className="flex justify-end">
              <p className="max-w-[85%] whitespace-pre-wrap rounded-[22px] rounded-br-md bg-emerald-300/15 px-4 py-2.5 text-[15px] text-emerald-50">{t.text}</p>
            </div>
          ) : (
            <div key={i} className={`rounded-[22px] border p-4 ${t.error ? "border-red-300/20 bg-red-300/[0.05] text-red-100" : t.pain ? "border-amber-300/25 bg-amber-300/[0.05]" : "border-white/10 bg-white/[0.04]"}`}>
              {t.pain && <ShieldAlert size={16} className="mb-2 text-amber-200" aria-hidden />}
              <p className="whitespace-pre-wrap text-[15px] text-white/85">{t.text}</p>
              {!!t.evidence?.length && (
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Based on">
                  {t.evidence.map((e) => (
                    <li key={e} className="rounded-full bg-white/[0.07] px-2.5 py-1 text-xs text-white/65">
                      {e}
                    </li>
                  ))}
                </ul>
              )}
              {t.pain && <PainActions coachFirst={coachFirst} />}
              {!!t.cards?.length && (
                <ul className="mt-3 space-y-2">
                  {t.cards.map((c) => (
                    <ChangeCard key={c.id} c={c} coachFirst={coachFirst} onChange={(p) => setCard(c.id, p)} />
                  ))}
                </ul>
              )}
              {t.cost !== undefined && t.cost > 0 && <p className="mt-3 text-[11px] text-white/30">{t.cost < 0.01 ? "under 1¢" : `${(t.cost * 100).toFixed(1)}¢`}</p>}
            </div>
          ),
        )}

        {busy && (
          <p className="flex items-center gap-2 rounded-[22px] border border-white/10 bg-white/[0.04] p-4 text-sm text-white/60" aria-live="polite">
            <Sparkles size={15} className="animate-pulse text-emerald-200" aria-hidden /> Looking at your plan…
          </p>
        )}
        <div ref={end} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(draft);
        }}
        className="sticky bottom-[calc(env(safe-area-inset-bottom)+4.75rem)] mt-5 md:bottom-4"
      >
        <div className="flex items-end gap-2 rounded-[24px] border border-white/15 bg-canvas/90 p-2 backdrop-blur-xl">
          <textarea
            ref={box}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                ask(draft);
              }
            }}
            rows={1}
            maxLength={800}
            placeholder={turns.length ? "Reply to Spotter" : "What's going on?"}
            aria-label="Message to Spotter"
            className="max-h-40 min-h-11 flex-1 resize-none bg-transparent px-3 py-2.5 text-[15px] text-white outline-none placeholder:text-white/35"
          />
          {turns.length > 0 && !busy && (
            <button type="button" onClick={() => setTurns([])} aria-label="Start over" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white/50 hover:bg-white/[0.06]">
              <RotateCcw size={17} />
            </button>
          )}
          <button type="submit" disabled={busy || !draft.trim()} aria-label="Send" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-300/20 text-emerald-50 transition hover:bg-emerald-300/30 disabled:opacity-40">
            <ArrowUp size={18} />
          </button>
        </div>
      </form>
    </div>
  );
}

function ChangeCard({ c, coachFirst, onChange }: { c: Card; coachFirst: string; onChange: (p: Partial<Card>) => void }) {
  const [pending, start] = useTransition();
  const [note, setNote] = useState<string | null>(null);
  const run = (fn: () => Promise<{ ok: boolean; message?: string; error?: string }>, next: Card["status"]) =>
    start(async () => {
      const r = await fn();
      setNote(r.ok ? (r.message ?? null) : (r.error ?? "Something went wrong."));
      if (r.ok) onChange({ status: next });
    });

  const status = c.status;
  const tone =
    status === "applied" ? "border-emerald-300/25 bg-emerald-300/[0.06]" : status === "blocked" ? "border-red-300/20 bg-red-300/[0.04]" : status === "pending_coach" ? "border-amber-300/20 bg-amber-300/[0.04]" : "border-white/10 bg-white/[0.04]";
  const label =
    status === "applied" ? "Done" : status === "pending_coach" ? `Sent to ${coachFirst}` : status === "blocked" ? "Not allowed" : status === "dismissed" ? "Kept as planned" : status === "reverted" ? "Undone" : "Suggested";

  return (
    <li className={`rounded-2xl border p-3 ${tone}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-white/50">{day(c.date)}</p>
          <p className="font-medium">{c.summary}</p>
        </div>
        <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 text-[11px] uppercase tracking-wider text-white/60">{label}</span>
      </div>
      {c.why && <p className="mt-1 text-sm text-white/65">{c.why}</p>}
      {!!c.reasons.length && <p className="mt-1 text-xs text-white/55">{c.reasons.join(" ")}</p>}
      {c.lines.length > 0 && status !== "blocked" && (
        <ol className="mt-2 grid gap-0.5 text-xs text-white/55">
          {c.lines.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ol>
      )}
      {status === "pending_coach" && (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-amber-100/80">
          <Clock size={12} aria-hidden /> {coachFirst} decides; you&apos;ll get a notification.
        </p>
      )}
      {status === "proposed" && (
        <div className="mt-3 flex gap-2">
          <button type="button" disabled={pending} onClick={() => run(() => confirmSpotterChange(c.id), "applied")} className="flex min-h-11 items-center gap-1.5 rounded-xl bg-emerald-300/20 px-4 text-sm text-emerald-50 hover:bg-emerald-300/30 disabled:opacity-50">
            {pending ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />} Do it
          </button>
          <button type="button" disabled={pending} onClick={() => run(() => dismissSpotterChange(c.id), "dismissed")} className="flex min-h-11 items-center gap-1.5 rounded-xl border border-white/10 px-4 text-sm text-white/70 hover:bg-white/[0.06] disabled:opacity-50">
            <X size={15} /> Keep the plan
          </button>
        </div>
      )}
      {status === "applied" && (
        <button type="button" disabled={pending} onClick={() => run(() => undoSpotterChange(c.id), "reverted")} className="mt-3 flex min-h-11 items-center gap-1.5 rounded-xl border border-white/10 px-4 text-sm text-white/70 hover:bg-white/[0.06] disabled:opacity-50">
          {pending ? <Loader2 size={15} className="animate-spin" /> : <Undo2 size={15} />} Undo
        </button>
      )}
      {note && <p className="mt-2 text-xs text-white/60" aria-live="polite">{note}</p>}
    </li>
  );
}

function PainActions({ coachFirst }: { coachFirst: string }) {
  const [pending, start] = useTransition();
  const [note, setNote] = useState<string | null>(null);
  return (
    <div className="mt-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={pending}
          onClick={() =>
            start(async () => {
              const r = await restToday();
              setNote(r.ok ? r.message : r.error);
            })
          }
          className="min-h-11 rounded-xl border border-white/15 px-4 text-sm text-white/85 hover:bg-white/[0.06] disabled:opacity-50"
        >
          Take today off
        </button>
        <button
          type="button"
          disabled={pending}
          onClick={() =>
            start(async () => {
              const r = await startPause({ kind: "injured", note: "Mentioned pain to Spotter" });
              setNote(r.ok ? `Plan paused: ${r.removed} session${r.removed === 1 ? "" : "s"} came off this week. ${coachFirst} has been told.` : r.error);
            })
          }
          className="min-h-11 rounded-xl border border-white/15 px-4 text-sm text-white/85 hover:bg-white/[0.06] disabled:opacity-50"
        >
          Pause my plan (injured)
        </button>
        <Link href="/messages" className="flex min-h-11 items-center rounded-xl bg-amber-300/15 px-4 text-sm text-amber-50 hover:bg-amber-300/25">
          Message {coachFirst}
        </Link>
      </div>
      {note && <p className="mt-2 text-xs text-white/65" aria-live="polite">{note}</p>}
    </div>
  );
}
