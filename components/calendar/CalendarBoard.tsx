"use client";

import { CheckCheck, CheckCircle2, ChevronDown, ChevronRight, Copy, Move, MousePointerClick, Plus, Send, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type DragEvent, type TouchEvent as ReactTouchEvent } from "react";
import { flushSync } from "react-dom";

import { FlagBadge, FLAG_STYLE } from "@/components/coach/Flags";
import { useToast } from "@/components/coach/Toast";
import { PeekBody, type Peek } from "@/components/calendar/WorkoutPeek";
import { approveAndSendMany } from "@/app/(coach)/athlete/[id]/workouts/actions";
import { addDays } from "@/lib/calendar";
import type { Flag } from "@/lib/readiness/engine";
import { adjustWorkout, deleteWorkouts, duplicateWorkout, rescheduleWorkout, undoDeletes } from "@/lib/workouts/actions";

/** One session on the calendar: the plan and what was recorded for it, or an activity with no plan. */
export type CalItem = {
  id: string; day: string; sport: string; who: string; text: string; sub: string; done: boolean; movable: boolean; peek: Peek;
  plan: boolean; // a planned workout (not an activity recorded with no plan)
  status: string | null; // the planned workout's status: draft, approved, sent, completed…
  bars: [number, number][]; // the workout's shape: [share of the time, how hard]
};

/** Who a "+" on a day can add a workout for; the day (YYYY-MM-DD) is appended to `href`. */
export type Adder = { name: string; href: string };

export type Span = "month" | "2weeks" | "week";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const daysBetween = (a: string, b: string) => Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / 86_400_000);
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

// Sport colours (whole class names so Tailwind keeps them).
const TONE: Record<string, { text: string; chip: string; bar: string }> = {
  run: { text: "text-emerald-200", chip: "bg-emerald-300/[0.12] text-emerald-100 hover:bg-emerald-300/[0.2]", bar: "bg-emerald-300" },
  bike: { text: "text-amber-200", chip: "bg-amber-300/[0.12] text-amber-50 hover:bg-amber-300/[0.2]", bar: "bg-amber-300" },
  swim: { text: "text-sky-200", chip: "bg-sky-300/[0.12] text-sky-50 hover:bg-sky-300/[0.2]", bar: "bg-sky-300" },
  strength: { text: "text-fuchsia-200", chip: "bg-fuchsia-300/[0.12] text-fuchsia-50 hover:bg-fuchsia-300/[0.2]", bar: "bg-fuchsia-300" },
};
const toneOf = (sport: string) => TONE[sport] ?? { text: "text-white/70", chip: "bg-white/[0.07] text-white/85 hover:bg-white/[0.12]", bar: "bg-white/60" };

const TILE_H: Record<Span, string> = {
  week: "min-h-[5.5rem] sm:min-h-[11.5rem]",
  "2weeks": "min-h-[4.75rem] sm:min-h-[9rem]",
  month: "min-h-14 sm:min-h-24",
};

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Run a state change as a view transition, so workouts glide to where they now belong. */
function glide(fn: () => void) {
  const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (!d.startViewTransition || reduced()) return fn();
  d.startViewTransition(() => flushSync(fn));
}

/**
 * The calendar. The grid (a week, two, or a month) is where workouts are dragged between days; tapping a
 * day opens it underneath with each workout in full and everything that can be done to it: move, copy,
 * select, delete, ease or harden, approve a draft. Drag to move (Option/Alt to copy; on a phone, press and
 * hold). Shift- or ⌘-click workouts to act on several at once, keeping their spacing. Athletes can move
 * their own sessions; the rest is for coaches.
 */
export default function CalendarBoard({
  weeks, span, today, selected, month, items: initial, flags, dayHref, coach = false, adders = [],
}: {
  weeks: string[][];
  span: Span;
  today: string;
  selected: string;
  month: string | null; // "2026-11" on the month span: days outside it are dimmed
  items: CalItem[];
  flags: Record<string, Flag>;
  dayHref: string; // "/calendar?…&day=" — the day is appended
  coach?: boolean;
  adders?: Adder[];
}) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [sel, setSel] = useState(selected);
  const [dir, setDir] = useState<"next" | "prev" | null>(null);
  const [focus, setFocus] = useState<{ id: string; n: number } | null>(null);
  // Waiting for a day to be tapped: move or copy these workouts there (the earliest lands on the day).
  const [mode, setMode] = useState<{ kind: "move" | "copy"; ids: string[] } | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [adding, setAdding] = useState<{ day: string; rect: DOMRect } | null>(null);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState<string | null>(null);
  const [, start] = useTransition();
  const { show, element: toast } = useToast(7000);
  // Touch drag: press and hold a workout, then drag it (phones have no native drag and drop).
  const [touchDrag, setTouchDrag] = useState<{ id: string; text: string; x: number; y: number } | null>(null);
  const hold = useRef<{ id: string; text: string; x: number; y: number; timer: ReturnType<typeof setTimeout> } | null>(null);
  const dragged = useRef(false); // swallow the tap that ends a touch drag

  // A fresh render from the server (after a change, or a new range) replaces the local copy.
  const [seen, setSeen] = useState({ initial, selected });
  if (seen.initial !== initial || seen.selected !== selected) {
    setSeen({ initial, selected });
    setItems(initial);
    if (seen.selected !== selected) setSel(selected);
  }

  const expanded = span !== "month";
  const byDay = new Map<string, CalItem[]>();
  for (const i of items) byDay.set(i.day, [...(byDay.get(i.day) ?? []), i]);
  const modeItems = mode ? items.filter((i) => mode.ids.includes(i.id)) : [];
  const pickedItems = items.filter((i) => picked.includes(i.id));
  const pickable = (i: CalItem) => coach && i.plan;
  const togglePick = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  /** Open a day underneath, sliding in from the side it's on. The address follows, without a reload. */
  const openDay = (day: string, focusId?: string) => {
    if (day !== sel) {
      const d = day > sel ? "next" : "prev";
      glide(() => {
        setDir(d);
        setSel(day);
      });
      window.history.replaceState(null, "", `${dayHref}${day}`);
    }
    if (focusId) setFocus((f) => ({ id: focusId, n: (f?.n ?? 0) + 1 }));
  };

  // A tapped workout: bring its card into view and pulse it.
  useEffect(() => {
    if (!focus) return;
    const el = document.querySelector<HTMLElement>(`[data-card="${focus.id}"]`);
    if (!el) return;
    el.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" });
    el.classList.remove("card-focus");
    void el.offsetWidth;
    el.classList.add("card-focus");
  }, [focus]);

  const anyPending = !!mode || picked.length > 0 || !!adding;
  useEffect(() => {
    if (!anyPending) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMode(null);
      setPicked([]);
      setAdding(null);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [anyPending]);

  useEffect(() => {
    if (!adding) return;
    const away = (e: PointerEvent) => !(e.target as HTMLElement).closest?.("[data-add-menu]") && setAdding(null);
    const close = () => setAdding(null);
    document.addEventListener("pointerdown", away);
    window.addEventListener("scroll", close, true);
    return () => {
      document.removeEventListener("pointerdown", away);
      window.removeEventListener("scroll", close, true);
    };
  }, [adding]);

  const holdStart = (e: ReactTouchEvent, id: string, text: string) => {
    const t = e.touches[0];
    if (hold.current) clearTimeout(hold.current.timer);
    hold.current = {
      id, text, x: t.clientX, y: t.clientY,
      timer: setTimeout(() => {
        const h = hold.current;
        if (!h) return;
        hold.current = null;
        dragged.current = true;
        navigator.vibrate?.(12);
        setTouchDrag({ id: h.id, text: h.text, x: h.x, y: h.y });
      }, 380),
    };
  };
  const holdMove = (e: ReactTouchEvent) => {
    const h = hold.current;
    const t = e.touches[0];
    if (h && Math.hypot(t.clientX - h.x, t.clientY - h.y) > 8) {
      clearTimeout(h.timer); // the finger moved first: it's a scroll, not a drag
      hold.current = null;
    }
  };
  const holdEnd = () => {
    if (hold.current) clearTimeout(hold.current.timer);
    hold.current = null;
  };

  const shift = (moves: { id: string; day: string }[]) => glide(() => setItems((xs) => xs.map((x) => ({ ...x, day: moves.find((m) => m.id === x.id)?.day ?? x.day }))));

  const when = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
  // Run a server step with the board marked busy, then pull fresh data.
  const run = (fn: () => Promise<void>) =>
    start(async () => {
      setBusy(true);
      try {
        await fn();
      } finally {
        setBusy(false);
        router.refresh();
      }
    });

  /** Move workouts by `offset` days, keeping their spacing. Undo moves them back. */
  const moveBy = (ids: string[], offset: number) => {
    const ws = items.filter((x) => ids.includes(x.id) && x.movable);
    if (!ws.length || !offset) return;
    shift(ws.map((w) => ({ id: w.id, day: addDays(w.day, offset) })));
    run(async () => {
      const failed: string[] = [];
      for (const w of ws) {
        const r = await rescheduleWorkout(w.id, addDays(w.day, offset));
        if (!r.ok) {
          failed.push(r.error);
          shift([{ id: w.id, day: w.day }]);
        }
      }
      const done = ws.length - failed.length;
      const text = failed.length
        ? `Moved ${done} of ${ws.length}. ${failed[0]}`
        : ws.length === 1
          ? `Moved “${ws[0].peek.title}” to ${when(addDays(ws[0].day, offset))}.`
          : `Moved ${plural(ws.length, "workout")} ${plural(Math.abs(offset), "day")} ${offset > 0 ? "later" : "earlier"}.`;
      show(text, {
        ok: !failed.length,
        onUndo: done
          ? () => {
              shift(ws.map((w) => ({ id: w.id, day: w.day })));
              run(async () => {
                for (const w of ws) await rescheduleWorkout(w.id, w.day);
              });
            }
          : undefined,
      });
    });
  };

  /** Copy workouts `offset` days on (0 = same day). Copies of sent workouts are sent too; drafts stay drafts. */
  const copyBy = (ids: string[], offset: number) => {
    const ws = items.filter((x) => ids.includes(x.id) && x.plan);
    if (!ws.length) return;
    run(async () => {
      const made: string[] = [];
      const send: string[] = [];
      let error = "";
      for (const w of ws) {
        const r = await duplicateWorkout(w.id, addDays(w.day, offset));
        if (!r.ok) error ||= r.error;
        else if (r.id) {
          made.push(r.id);
          if (w.status && w.status !== "draft") send.push(r.id);
        }
      }
      if (send.length) {
        const s = await approveAndSendMany(send);
        if (!s.ok) error ||= s.error;
      }
      const drafts = made.length - send.length;
      show(
        error && !made.length
          ? error
          : `Copied ${plural(made.length, "workout")}${offset ? ` to ${when(addDays(ws[0].day, offset))}${ws.length > 1 ? " onward" : ""}` : ""}.${drafts ? ` ${plural(drafts, "draft")} to approve.` : ""}${error ? ` ${error}` : ""}`,
        { ok: !error, onUndo: made.length ? () => run(async () => void (await deleteWorkouts(made))) : undefined },
      );
    });
  };

  const remove = (ids: string[]) => {
    const ws = items.filter((x) => ids.includes(x.id) && x.plan && !x.done);
    if (!ws.length) return;
    const gone = ws.map((w) => w.id);
    glide(() => setItems((xs) => xs.filter((x) => !gone.includes(x.id))));
    setPicked([]);
    run(async () => {
      const r = await deleteWorkouts(gone);
      show(r.ok ? (r.message ?? "Deleted.") : r.error, { ok: r.ok, onUndo: r.ok ? () => run(async () => void (await undoDeletes(gone))) : undefined });
    });
  };

  const approve = (ids: string[]) => {
    const drafts = items.filter((x) => ids.includes(x.id) && x.status === "draft").map((x) => x.id);
    if (!drafts.length) return;
    run(async () => {
      const r = await approveAndSendMany(drafts);
      show(r.ok ? r.message : r.error, { ok: r.ok });
    });
  };

  const adjust = (id: string, direction: "easier" | "harder", percent: 5 | 10) =>
    run(async () => {
      const r = await adjustWorkout(id, { direction, percent, scope: "intensity" });
      show(r.ok ? (r.message ?? "Adjusted.") : r.error, { ok: r.ok });
    });

  // Drag (or touch drag) one workout, or the whole selection if it's part of it, by the days between.
  const dragGroup = (id: string) => (picked.includes(id) ? picked : [id]);
  const dropOn = (id: string, day: string, copy: boolean) => {
    const w = items.find((x) => x.id === id);
    if (!w) return;
    const offset = daysBetween(w.day, day);
    if (copy && coach) copyBy(dragGroup(id), offset);
    else moveBy(dragGroup(id), offset);
    setPicked([]);
  };

  const onDrop = (e: DragEvent, day: string) => {
    e.preventDefault();
    setOver(null);
    const id = e.dataTransfer.getData("text/plain");
    if (id) dropOn(id, day, e.altKey || e.dataTransfer.dropEffect === "copy");
  };

  // While a touch drag is live: follow the finger, light up the day under it, stop the page scrolling
  // (but nudge it near the top or bottom edge so a day off screen can be reached), drop on release.
  const dragId = touchDrag?.id ?? null;
  useEffect(() => {
    if (!dragId) return;
    let y = 0;
    let target: string | null = null;
    let raf = 0;
    const edge = () => {
      const h = window.innerHeight;
      if (y && y < 90) window.scrollBy(0, -10);
      else if (y > h - 120) window.scrollBy(0, 10);
      raf = requestAnimationFrame(edge);
    };
    raf = requestAnimationFrame(edge);
    const onMove = (e: TouchEvent) => {
      e.preventDefault();
      const t = e.touches[0];
      y = t.clientY;
      setTouchDrag((d) => (d ? { ...d, x: t.clientX, y: t.clientY } : d));
      const cell = (document.elementFromPoint(t.clientX, t.clientY) as HTMLElement | null)?.closest<HTMLElement>("[data-day]");
      target = cell?.dataset.day ?? null;
      setOver(target);
    };
    const onEnd = () => {
      setTouchDrag(null);
      setOver(null);
      setTimeout(() => (dragged.current = false), 400); // in case the browser sends no click after the drag
      if (target) dropOn(dragId, target, false);
    };
    document.addEventListener("touchmove", onMove, { passive: false });
    document.addEventListener("touchend", onEnd);
    document.addEventListener("touchcancel", onEnd);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("touchmove", onMove);
      document.removeEventListener("touchend", onEnd);
      document.removeEventListener("touchcancel", onEnd);
    };
    // dropOn() is re-created each render; the drag only needs the one current when it started.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dragId]);

  const tapDay = (day: string, e?: { shiftKey: boolean; metaKey: boolean; ctrlKey: boolean }) => {
    if (mode) {
      const anchor = modeItems.map((i) => i.day).sort()[0];
      const { kind, ids } = mode;
      setMode(null);
      setPicked([]);
      if (anchor) (kind === "copy" ? copyBy : moveBy)(ids, daysBetween(anchor, day));
      return;
    }
    // Shift/⌘-click a day's empty space: select (or unselect) all its planned workouts.
    if (coach && e && (e.shiftKey || e.metaKey || e.ctrlKey)) {
      const ids = (byDay.get(day) ?? []).filter(pickable).map((i) => i.id);
      const all = ids.length && ids.every((id) => picked.includes(id));
      setPicked((p) => (all ? p.filter((x) => !ids.includes(x)) : [...new Set([...p, ...ids])]));
      return;
    }
    openDay(day);
  };
  const startMode = (kind: "move" | "copy", ids: string[]) => setMode({ kind, ids });
  const addOn = (day: string, rect: DOMRect) => {
    if (adders.length === 1) router.push(`${adders[0].href}${day}`);
    else setAdding({ day, rect });
  };

  const fmtDay = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
  const dayItems = byDay.get(sel) ?? [];

  return (
    <>
      {mode && (
        <div className="row-in fixed inset-x-3 top-3 z-[60] mx-auto flex max-w-xl items-center gap-3 rounded-2xl border border-emerald-300/40 bg-[#0c1512]/95 px-4 py-2 text-sm text-emerald-50 shadow-2xl backdrop-blur-xl">
          {mode.kind === "copy" ? <Copy size={16} className="shrink-0 text-emerald-200" aria-hidden /> : <Move size={16} className="shrink-0 text-emerald-200" aria-hidden />}
          <span className="min-w-0 flex-1">
            {modeItems.length === 1
              ? `Tap the day to ${mode.kind} “${modeItems[0].who ? `${modeItems[0].who} · ` : ""}${modeItems[0].text}” to.`
              : `Tap a day to ${mode.kind} ${plural(modeItems.length, "workout")}: the first lands there, the rest keep their spacing.`}
          </span>
          <button type="button" onClick={() => setMode(null)} className="flex min-h-11 items-center gap-1 rounded-xl px-2 text-white/70 hover:text-white">
            <X size={15} aria-hidden /> Cancel
          </button>
        </div>
      )}
      {!mode && picked.length > 0 && (
        <div className="row-in fixed inset-x-3 top-3 z-[60] mx-auto flex max-w-2xl flex-wrap items-center gap-2 rounded-2xl border border-emerald-300/40 bg-[#0c1512]/95 px-3 py-2 text-sm shadow-2xl backdrop-blur-xl">
          <span className="px-1 font-medium">{plural(pickedItems.length, "workout")} selected</span>
          <span className="flex-1" />
          <BarButton icon={Move} label="Move" onClick={() => startMode("move", picked)} disabled={busy || !pickedItems.some((i) => i.movable)} />
          <BarButton icon={Copy} label="Copy" onClick={() => startMode("copy", picked)} disabled={busy} />
          {pickedItems.some((i) => i.status === "draft") && <BarButton icon={Send} label="Approve & send" onClick={() => { approve(picked); setPicked([]); }} disabled={busy} />}
          <BarButton icon={Trash2} label="Delete" onClick={() => remove(picked)} disabled={busy || !pickedItems.some((i) => !i.done)} danger />
          <BarButton icon={X} label="Clear" onClick={() => setPicked([])} />
        </div>
      )}

      <div className={`row-in mt-4 ${expanded ? "" : "rounded-[28px] border border-white/10 bg-white/[0.05] p-2 backdrop-blur-xl sm:p-3"}`}>
        {!expanded && (
          <div className="grid grid-cols-7 pb-1 text-center text-[11px] uppercase tracking-wider text-white/45">
            {WEEKDAYS.map((d) => (
              <span key={d} className="py-1">
                <span className="sm:hidden">{d[0]}</span>
                <span className="hidden sm:inline">{d}</span>
              </span>
            ))}
          </div>
        )}
        <div className={`grid ${expanded ? "gap-2 sm:gap-3" : "gap-1"}`}>
          {weeks.map((week) => (
            <div key={week[0]} className={`grid grid-cols-7 ${expanded ? "gap-1 sm:gap-3" : "gap-0.5 sm:gap-1"}`}>
              {week.map((d) => {
                const list = byDay.get(d) ?? [];
                const flag = flags[d];
                const isSel = d === sel;
                const isToday = d === today;
                const dim = month && d.slice(0, 7) !== month;
                const shown = expanded ? list : list.slice(0, 3);
                return (
                  <div
                    key={d}
                    data-day={d}
                    role="button"
                    tabIndex={0}
                    aria-label={mode ? `${mode.kind === "copy" ? "Copy" : "Move"} to ${fmtDay(d)}` : fmtDay(d)}
                    aria-current={isSel ? "date" : undefined}
                    onClick={(e) => tapDay(d, e)}
                    onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && e.target === e.currentTarget && (e.preventDefault(), tapDay(d))}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.dataTransfer.dropEffect = e.altKey && coach ? "copy" : "move";
                      setOver(d);
                    }}
                    onDragLeave={() => setOver((o) => (o === d ? null : o))}
                    onDrop={(e) => onDrop(e, d)}
                    className={`group relative flex min-w-0 cursor-pointer flex-col border text-left transition duration-300 ease-out ${
                      expanded ? "rounded-xl p-1 sm:rounded-[20px] sm:p-3" : "rounded-xl p-1.5 sm:rounded-2xl sm:p-2"
                    } ${TILE_H[span]} ${
                      over === d
                        ? "scale-[1.02] border-emerald-300/70 bg-emerald-300/[0.14]"
                        : mode
                          ? "border-dashed border-emerald-300/35 hover:bg-emerald-300/[0.08]"
                          : isSel
                            ? "border-emerald-300/55 bg-panel shadow-[0_18px_50px_-30px_rgba(110,231,183,0.6)]"
                            : expanded
                              ? "border-white/[0.06] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
                              : "border-transparent hover:border-white/10 hover:bg-white/[0.04]"
                    } ${dim ? "opacity-35" : ""}`}
                  >
                    <span className="flex items-center justify-between gap-1">
                      <span className={`flex items-baseline gap-1.5 ${expanded ? "max-sm:flex-col max-sm:items-center max-sm:gap-0 max-sm:w-full" : ""}`}>
                        {expanded && <span className="text-[10px] uppercase tracking-[0.08em] text-white/50 sm:text-xs">{WEEKDAYS[new Date(`${d}T12:00:00Z`).getUTCDay()]}</span>}
                        <span
                          className={`flex items-center justify-center rounded-full transition ${expanded ? "h-7 min-w-7 px-1 text-sm font-semibold sm:text-lg" : "h-6 min-w-6 px-1 text-xs"} ${
                            isToday ? "bg-emerald-300 font-semibold text-emerald-950" : expanded ? "text-white" : "text-white/70"
                          }`}
                        >
                          {+d.slice(8)}
                        </span>
                      </span>
                      <span className={`flex items-center gap-1 ${expanded ? "max-sm:hidden" : ""}`}>
                        {flag && flag !== "unknown" && <span className={`h-2 w-2 rounded-full ${FLAG_STYLE[flag].dot}`} title={FLAG_STYLE[flag].label} />}
                        {adders.length > 0 && !mode && (
                          <button
                            type="button"
                            aria-label={`Add a workout on ${fmtDay(d)}`}
                            title="Add a workout"
                            onClick={(e) => {
                              e.stopPropagation();
                              addOn(d, e.currentTarget.getBoundingClientRect());
                            }}
                            className="hidden h-7 w-7 items-center justify-center rounded-full text-white/45 transition hover:bg-emerald-300/15 hover:text-emerald-100 sm:flex sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                          >
                            <Plus size={15} aria-hidden />
                          </button>
                        )}
                      </span>
                    </span>

                    {/* Month on a phone: dots only. */}
                    {!expanded && (
                      <span className="mt-auto flex flex-wrap gap-0.5 pt-1 sm:hidden">
                        {list.slice(0, 4).map((i) => (
                          <span key={i.id} className={`h-1.5 w-1.5 rounded-full ${!i.done ? "border border-emerald-200/80" : "bg-white/70"}`} />
                        ))}
                      </span>
                    )}

                    <span className={`min-w-0 content-start ${expanded ? "mt-1.5 grid flex-1 gap-1 sm:mt-3 sm:gap-1.5" : "mt-1 hidden gap-1 sm:grid"}`}>
                      {shown.map((i) => {
                        const tone = toneOf(i.sport);
                        return (
                          <button
                            key={i.id}
                            type="button"
                            draggable={i.movable}
                            onDragStart={(e) => {
                              e.dataTransfer.effectAllowed = coach ? "copyMove" : "move";
                              e.dataTransfer.setData("text/plain", i.id);
                            }}
                            onDragEnd={() => setOver(null)}
                            onTouchStart={i.movable ? (e) => holdStart(e, i.id, i.text) : undefined}
                            onTouchMove={i.movable ? holdMove : undefined}
                            onTouchEnd={i.movable ? holdEnd : undefined}
                            onContextMenu={i.movable ? (e) => e.preventDefault() : undefined}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (dragged.current) return void (dragged.current = false);
                              if (mode) return tapDay(d);
                              if ((e.shiftKey || e.metaKey || e.ctrlKey) && pickable(i)) return togglePick(i.id);
                              openDay(d, i.id);
                            }}
                            style={{ viewTransitionName: `c-${i.id}` }}
                            title={i.movable ? `${i.text}. Drag to move${coach ? ", Option-drag to copy" : ""}.` : i.text}
                            className={`relative min-w-0 rounded-lg text-left transition duration-200 ${
                              i.done ? "bg-white/[0.06] text-white/70 hover:bg-white/[0.1]" : tone.chip
                            } ${i.status === "draft" ? "outline-dashed outline-1 -outline-offset-1 outline-white/30" : ""} ${
                              i.movable ? "cursor-grab select-none [-webkit-touch-callout:none] active:cursor-grabbing" : ""
                            } ${touchDrag?.id === i.id ? "opacity-40" : ""} ${picked.includes(i.id) ? "ring-2 ring-emerald-300" : ""} ${
                              expanded ? "max-sm:h-2 max-sm:rounded-full px-0 py-0 sm:px-2.5 sm:py-2" : "px-1.5 py-0.5 text-[11px]"
                            }`}
                          >
                            {expanded ? (
                              <span className={`pointer-events-none max-sm:sr-only sm:block ${i.done ? "" : ""}`}>
                                {i.who && <span className="block truncate text-[11px] font-semibold text-white/70">{i.who}</span>}
                                <span className="flex items-start gap-1 text-[13px] font-medium leading-snug">
                                  {i.done && <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-emerald-300" aria-hidden />}
                                  <span className="line-clamp-2">{i.text}</span>
                                </span>
                                {i.sub && <span className="mt-0.5 line-clamp-2 text-[11px] opacity-60">{i.sub}</span>}
                              </span>
                            ) : (
                              <span className="pointer-events-none block truncate">{i.who ? `${i.who} · ` : ""}{i.text}</span>
                            )}
                            {expanded && <span aria-hidden className={`absolute inset-0 rounded-full sm:hidden ${i.done ? "bg-white/50" : tone.bar} ${i.status === "draft" ? "opacity-50" : ""}`} />}
                          </button>
                        );
                      })}
                      {list.length > shown.length && <span className="px-1 text-[11px] text-white/45">+{list.length - shown.length} more</span>}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        {items.some((i) => i.movable) && (
          <p className="hidden px-2 pt-3 text-[11px] text-white/45 sm:block">
            {coach ? "Drag to move · Option-drag to copy · Shift-click to select several · + on a day to add" : "Drag a planned workout to move it."}
          </p>
        )}
      </div>

      <DayPanel
        day={sel}
        dir={dir}
        today={today}
        items={dayItems}
        flag={flags[sel]}
        coach={coach}
        busy={busy}
        adders={adders}
        picked={picked}
        onAdd={(rect) => addOn(sel, rect)}
        onMove={(id) => startMode("move", [id])}
        onCopy={(id) => startMode("copy", [id])}
        onSelect={togglePick}
        onDelete={(id) => remove([id])}
        onApprove={(id) => approve([id])}
        onAdjust={adjust}
        holdStart={holdStart}
        holdMove={holdMove}
        holdEnd={holdEnd}
      />

      {touchDrag && (
        <div
          aria-hidden
          style={{ left: touchDrag.x, top: touchDrag.y }}
          className="pointer-events-none fixed z-[70] -translate-x-1/2 -translate-y-[130%] rounded-lg border border-emerald-300/60 bg-emerald-950/95 px-3 py-1.5 text-xs text-emerald-50 shadow-2xl shadow-black/60"
        >
          {touchDrag.text}
        </div>
      )}
      {adding && (
        <div
          data-add-menu
          role="menu"
          aria-label={`Add a workout on ${fmtDay(adding.day)}`}
          style={{ left: Math.max(16, Math.min(adding.rect.left - 180, (typeof window === "undefined" ? 1200 : window.innerWidth) - 256)), top: adding.rect.bottom + 6 }}
          className="row-in fixed z-[66] max-h-[60vh] w-60 overflow-y-auto rounded-2xl border border-white/10 bg-[#0c1512]/95 p-1.5 shadow-2xl backdrop-blur-xl"
        >
          <p className="px-3 pb-1 pt-2 text-xs text-white/50">New workout on {fmtDay(adding.day)} for</p>
          {adders.map((a) => (
            <button
              key={a.href}
              type="button"
              role="menuitem"
              onClick={() => router.push(`${a.href}${adding.day}`)}
              className="flex min-h-11 w-full items-center rounded-xl px-3 text-left text-sm text-white/85 hover:bg-white/[0.06]"
            >
              {a.name}
            </button>
          ))}
        </div>
      )}
      {toast}
    </>
  );
}

function BarButton({ icon: Icon, label, onClick, disabled, danger }: { icon: typeof Move; label: string; onClick: () => void; disabled?: boolean; danger?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex min-h-10 items-center gap-1.5 rounded-xl border px-3 text-sm transition disabled:opacity-40 ${
        danger ? "border-red-300/20 text-red-200 hover:bg-red-300/10" : "border-white/10 text-white/80 hover:bg-white/[0.07]"
      }`}
    >
      <Icon size={14} aria-hidden /> {label}
    </button>
  );
}

type CardActions = {
  coach: boolean; busy: boolean; picked: string[];
  onMove: (id: string) => void; onCopy: (id: string) => void; onSelect: (id: string) => void; onDelete: (id: string) => void; onApprove: (id: string) => void;
  onAdjust: (id: string, dir: "easier" | "harder", pct: 5 | 10) => void;
  holdStart: (e: ReactTouchEvent, id: string, text: string) => void; holdMove: (e: ReactTouchEvent) => void; holdEnd: () => void;
};

/** The open day, under the grid: each workout in full, with what can be done to it. */
function DayPanel({
  day, dir, today, items, flag, adders, onAdd, ...actions
}: CardActions & { day: string; dir: "next" | "prev" | null; today: string; items: CalItem[]; flag?: Flag; adders: Adder[]; onAdd: (rect: DOMRect) => void }) {
  const label = new Date(`${day}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
  return (
    <section aria-label={label} className="mt-5 overflow-hidden rounded-[28px] border border-white/10 bg-panel/80 p-4 backdrop-blur-xl sm:mt-6 sm:p-6" style={{ viewTransitionName: "day-panel" }}>
      <div key={day} className={dir === "next" ? "day-in-next" : dir === "prev" ? "day-in-prev" : "row-in"}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-medium sm:text-xl">
            {label}
            {day === today && <span className="ml-2 text-sm font-normal text-emerald-200">Today</span>}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {flag && <FlagBadge flag={flag} />}
            {adders.length > 0 && (
              <button
                type="button"
                onClick={(e) => onAdd(e.currentTarget.getBoundingClientRect())}
                className="flex min-h-11 items-center gap-1.5 rounded-xl border border-dashed border-white/20 px-3.5 text-sm text-white/80 transition hover:border-emerald-300/40 hover:bg-emerald-300/[0.08] hover:text-emerald-50"
              >
                <Plus size={15} aria-hidden /> Add workout
              </button>
            )}
          </div>
        </div>

        {!items.length ? (
          <p className="mt-4 text-sm text-white/55">{day > today ? "Nothing planned yet." : "Rest day. Nothing planned or recorded."}</p>
        ) : (
          <ul className="stagger mt-4 grid gap-3">
            {items.map((i) => (
              <DayCard key={i.id} item={i} {...actions} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function DayCard({ item: i, coach, busy, picked, onMove, onCopy, onSelect, onDelete, onApprove, onAdjust, holdStart, holdMove, holdEnd }: CardActions & { item: CalItem }) {
  const [steps, setSteps] = useState(false);
  const tone = toneOf(i.sport);
  const p = i.peek;
  const draftForAthlete = !coach && i.status === "draft";
  const state = i.done ? "Done" : draftForAthlete ? "Draft, not final yet" : i.status === "draft" ? "Draft" : i.status === "sent" ? "On the watch" : i.status === "approved" ? "Scheduled" : p.badge.label;
  const canAct = i.plan && (coach || i.movable);
  const btn = "flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-white/10 px-3 text-sm text-white/85 transition hover:bg-white/[0.07] active:scale-[0.97] disabled:opacity-40";
  const hasSteps = !p.unplanned && !p.sealed && (p.lines.length > 0 || !!p.description);

  return (
    <li
      data-card={i.id}
      style={{ viewTransitionName: `d-${i.id}` }}
      className={`rounded-[22px] border bg-white/[0.03] transition duration-300 ${picked.includes(i.id) ? "border-emerald-300/60" : "border-white/[0.08]"} ${
        i.status === "draft" ? "border-dashed" : ""
      }`}
    >
      <div className="flex flex-wrap gap-x-6 gap-y-4 p-4 sm:p-5">
        <div className="min-w-0 flex-[1_1_320px]">
          <p className={`text-[13px] font-medium ${tone.text}`}>
            {[p.who, p.sport, p.time, state].filter(Boolean).join(" · ")}
          </p>
          <h3
            className={`mt-1 text-lg font-semibold leading-snug sm:text-xl ${i.movable ? "select-none [-webkit-touch-callout:none]" : ""}`}
            onTouchStart={i.movable ? (e) => holdStart(e, i.id, i.text) : undefined}
            onTouchMove={i.movable ? holdMove : undefined}
            onTouchEnd={i.movable ? holdEnd : undefined}
          >
            {i.text}
          </h3>
          {(p.minutes || p.distance || p.hardMinutes >= 8) && !p.unplanned && (
            <p className="mt-1 text-sm text-white/55">
              {[p.minutes && `About ${p.minutes} min`, p.distance, !p.sealed && p.hardMinutes >= 8 && `${p.hardMinutes} min hard`].filter(Boolean).join(" · ")}
            </p>
          )}

          {i.bars.length > 1 && !p.sealed && (
            <div aria-hidden className="mt-4 flex h-12 items-end gap-[2px]">
              {i.bars.map(([w, h], n) => (
                <span key={n} className={`bar-grow rounded-[3px] ${i.done ? "bg-white/50" : tone.bar}`} style={{ flexGrow: w, flexBasis: 0, height: `${Math.max(6, h * 100)}%`, opacity: 0.35 + h * 0.6, animationDelay: `${Math.min(n * 12, 360)}ms` }} />
              ))}
            </div>
          )}

          {p.actual && p.actual.length > 0 && (
            <div className="mt-4 grid gap-1.5">
              {p.actual.map((a) => (
                <Link key={a.href} href={a.href} className="flex min-h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 text-sm transition hover:bg-white/[0.09]">
                  <CheckCircle2 size={15} className="shrink-0 text-emerald-300" aria-hidden />
                  <span className="min-w-0 flex-1 text-white/80">{a.facts.join(" · ") || "Recorded"}</span>
                  <ChevronRight size={14} className="shrink-0 text-white/40" aria-hidden />
                </Link>
              ))}
            </div>
          )}

          {hasSteps && (
            <>
              <button type="button" onClick={() => setSteps((s) => !s)} aria-expanded={steps} className="mt-3 flex min-h-11 items-center gap-1 text-sm text-white/65 transition hover:text-white">
                <ChevronDown size={15} className={`transition duration-300 ${steps ? "rotate-180" : ""}`} aria-hidden /> {steps ? "Hide details" : "Details"}
              </button>
              <div className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${steps ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <div className="pt-1">
                    <PeekBody w={{ ...p, actual: [], time: null, minutes: null, hardMinutes: 0 }} />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="flex min-w-[13rem] flex-[0_1_15rem] flex-col gap-2">
          {canAct && coach && i.status === "draft" && (
            <button type="button" disabled={busy} onClick={() => onApprove(i.id)} className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-300 text-sm font-semibold text-emerald-950 transition active:scale-[0.97] disabled:opacity-50">
              <Send size={15} aria-hidden /> Approve & send
            </button>
          )}
          {canAct && (
            <div className={`grid gap-2 ${coach ? "grid-cols-2" : "grid-cols-1"}`}>
              {i.movable && (
                <button type="button" disabled={busy} onClick={() => onMove(i.id)} className={btn}>
                  <Move size={14} aria-hidden /> Move
                </button>
              )}
              {coach && (
                <>
                  <button type="button" disabled={busy} onClick={() => onCopy(i.id)} className={btn}>
                    <Copy size={14} aria-hidden /> Copy
                  </button>
                  <button type="button" onClick={() => onSelect(i.id)} className={`${btn} ${picked.includes(i.id) ? "border-emerald-300/50 text-emerald-100" : ""}`}>
                    {picked.includes(i.id) ? <CheckCheck size={14} aria-hidden /> : <MousePointerClick size={14} aria-hidden />} {picked.includes(i.id) ? "Selected" : "Select"}
                  </button>
                  {!i.done && (
                    <button type="button" disabled={busy} onClick={() => onDelete(i.id)} className={`${btn} border-red-300/20 text-red-200 hover:bg-red-300/10`}>
                      <Trash2 size={14} aria-hidden /> Delete
                    </button>
                  )}
                </>
              )}
            </div>
          )}
          {canAct && coach && !i.done && i.sport !== "strength" && (
            <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="Adjust intensity">
              <button type="button" disabled={busy} onClick={() => onAdjust(i.id, "easier", 10)} className={`${btn} px-1 text-xs`} title="10% easier">−10%</button>
              <button type="button" disabled={busy} onClick={() => onAdjust(i.id, "easier", 5)} className={`${btn} px-1 text-xs`} title="5% easier">−5%</button>
              <button type="button" disabled={busy} onClick={() => onAdjust(i.id, "harder", 5)} className={`${btn} px-1 text-xs`} title="5% harder">+5%</button>
              <button type="button" disabled={busy} onClick={() => onAdjust(i.id, "harder", 10)} className={`${btn} px-1 text-xs`} title="10% harder">+10%</button>
            </div>
          )}
          {draftForAthlete ? (
            <p className="rounded-xl border border-dashed border-white/15 px-3 py-2.5 text-sm leading-snug text-white/60">Your coach is still working on this one. It may change before it reaches your watch.</p>
          ) : (
            <Link href={p.href} className="flex min-h-11 items-center justify-center gap-1 rounded-xl bg-white/[0.07] px-3 text-sm font-medium text-white transition hover:bg-white/[0.12] active:scale-[0.97]">
              {p.unplanned ? "Open activity" : "Open full workout"} <ChevronRight size={14} aria-hidden />
            </Link>
          )}
        </div>
      </div>
    </li>
  );
}
