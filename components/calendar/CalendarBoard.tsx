"use client";

import { CheckCheck, Copy, Minus, Move, MousePointerClick, Plus, Send, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, useTransition, type DragEvent, type TouchEvent as ReactTouchEvent } from "react";

import { FLAG_STYLE } from "@/components/coach/Flags";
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
};

/** Who a "+" on a day can add a workout for; the day (YYYY-MM-DD) is appended to `href`. */
export type Adder = { name: string; href: string };

export type Span = "month" | "2weeks" | "week";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const BUBBLE_W = 340;
const daysBetween = (a: string, b: string) => Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / 86_400_000);
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
const SPORT_EDGE: Record<string, string> = { run: "border-l-emerald-300", bike: "border-l-amber-300", swim: "border-l-sky-300", strength: "border-l-fuchsia-300" };
// Week spans fill the window: one row (or two) of seven days, sized to the screen so nothing scrolls sideways.
const ROW_H: Record<Span, string> = {
  week: "h-[calc(100dvh-21rem)] min-h-[15rem] sm:h-[calc(100dvh-19rem)]",
  "2weeks": "h-[calc((100dvh-21.5rem)/2)] min-h-[9rem] sm:h-[calc((100dvh-20rem)/2)] sm:min-h-[11rem]",
  month: "min-h-14 sm:min-h-24",
};

/**
 * The calendar grid, where the week is planned. Tap a workout for its summary bubble, which also moves,
 * copies, deletes, eases or hardens it, or approves a draft. Drag to move (hold Option/Alt to copy; on a
 * phone, press and hold). Shift- or ⌘-click workouts (or Select in the bubble) to move, copy or delete
 * several at once, keeping their spacing. "+" on a day starts a new workout on it. Athletes can move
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
  const [peek, setPeek] = useState<{ id: string; rect: DOMRect } | null>(null);
  // Waiting for a day to be tapped: move or copy these workouts there (the earliest lands on the day).
  const [mode, setMode] = useState<{ kind: "move" | "copy"; ids: string[] } | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [adding, setAdding] = useState<{ day: string; rect: DOMRect } | null>(null);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState<string | null>(null);
  const [, start] = useTransition();
  const { show, element: toast } = useToast(7000);
  const bubble = useRef<HTMLDivElement>(null);
  // Touch drag: press and hold a workout, then drag it (phones have no native drag and drop).
  const [touchDrag, setTouchDrag] = useState<{ id: string; text: string; x: number; y: number } | null>(null);
  const hold = useRef<{ id: string; text: string; x: number; y: number; timer: ReturnType<typeof setTimeout> } | null>(null);
  const dragged = useRef(false); // swallow the tap that ends a touch drag

  // A fresh render from the server (after a move, or a new range) replaces the local copy.
  const [seen, setSeen] = useState(initial);
  if (seen !== initial) {
    setSeen(initial);
    setItems(initial);
  }

  const expanded = span !== "month";
  const byDay = new Map<string, CalItem[]>();
  for (const i of items) byDay.set(i.day, [...(byDay.get(i.day) ?? []), i]);
  const open = peek ? items.find((i) => i.id === peek.id) : null;
  const modeItems = mode ? items.filter((i) => mode.ids.includes(i.id)) : [];
  const pickedItems = items.filter((i) => picked.includes(i.id));
  const pickable = (i: CalItem) => coach && i.plan;
  const togglePick = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  // Place the bubble under the workout, or above it when there's no room below; keep it on screen.
  useLayoutEffect(() => {
    const el = bubble.current;
    if (!peek || !el) return;
    const r = peek.rect;
    const w = Math.min(BUBBLE_W, window.innerWidth - 32);
    const left = Math.max(16, Math.min(r.left, window.innerWidth - w - 16));
    // Below the workout if it fits, else above it, else as low as it can sit while staying on screen.
    const h = el.offsetHeight;
    const vh = window.innerHeight;
    const top = r.bottom + 8 + h <= vh - 16 ? r.bottom + 8 : r.top - 8 - h >= 16 ? r.top - 8 - h : Math.max(16, vh - 16 - h);
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
    el.style.bottom = "";
    el.style.visibility = "visible";
  }, [peek]);

  useEffect(() => {
    if (!peek) return;
    const away = (e: PointerEvent) => !bubble.current?.contains(e.target as Node) && !(e.target as HTMLElement).closest?.("[data-chip]") && setPeek(null);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setPeek(null);
    // Page scroll or resize closes it; scrolling inside the bubble itself doesn't.
    const close = (e: Event) => !(e.target instanceof Node && bubble.current?.contains(e.target)) && setPeek(null);
    document.addEventListener("pointerdown", away);
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", away);
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [peek]);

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
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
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
        setPeek(null);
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

  const setDay = (id: string, day: string) => setItems((xs) => xs.map((x) => (x.id === id ? { ...x, day } : x)));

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
    ws.forEach((w) => setDay(w.id, addDays(w.day, offset)));
    run(async () => {
      const failed: string[] = [];
      for (const w of ws) {
        const r = await rescheduleWorkout(w.id, addDays(w.day, offset));
        if (!r.ok) {
          failed.push(r.error);
          setDay(w.id, w.day);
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
              ws.forEach((w) => setDay(w.id, w.day));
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
    setItems((xs) => xs.filter((x) => !gone.includes(x.id)));
    setPeek(null);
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
    router.push(`${dayHref}${day}`, { scroll: false });
  };
  const startMode = (kind: "move" | "copy", ids: string[]) => {
    setPeek(null);
    setMode({ kind, ids });
  };
  const addOn = (day: string, rect: DOMRect) => {
    if (adders.length === 1) router.push(`${adders[0].href}${day}`);
    else setAdding({ day, rect });
  };

  const fmtDay = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });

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

      <div className={`mt-4 rounded-[28px] border border-white/10 bg-white/[0.05] backdrop-blur-xl sm:p-3 ${expanded ? "-mx-3 p-1 sm:mx-0" : "p-2"}`}>
        <div className={`grid-cols-7 pb-1 text-center text-[11px] uppercase tracking-wider text-white/45 grid`}>
          {WEEKDAYS.map((d) => (
            <span key={d} className="py-1">
              <span className="sm:hidden">{d[0]}</span>
              <span className="hidden sm:inline">{d}</span>
            </span>
          ))}
        </div>
        <div className="grid gap-1">
          {weeks.map((week) => (
            <div key={week[0]} className="grid grid-cols-7 gap-0.5 sm:gap-1">
              {week.map((d) => {
                const list = byDay.get(d) ?? [];
                const flag = flags[d];
                const isSel = d === selected;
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
                    className={`group relative flex min-w-0 cursor-pointer flex-col rounded-xl border text-left transition sm:rounded-2xl sm:p-2 ${expanded ? "overflow-hidden p-0.5" : "p-1.5"} ${ROW_H[span]} ${
                      over === d
                        ? "border-emerald-300/60 bg-emerald-300/[0.14]"
                        : mode
                          ? "border-dashed border-emerald-300/30 hover:bg-emerald-300/[0.08]"
                          : isSel
                            ? "border-emerald-300/40 bg-emerald-300/[0.09]"
                            : "border-transparent hover:border-white/10 hover:bg-white/[0.04]"
                    } ${dim ? "opacity-35" : ""}`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2">
                        <span className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-xs ${isToday ? "bg-emerald-300 font-semibold text-emerald-950" : "text-white/70"}`}>
                          {+d.slice(8)}
                        </span>
                      </span>
                      <span className="flex items-center gap-1">
                        {flag && flag !== "unknown" && <span className={`h-2 w-2 rounded-full ${FLAG_STYLE[flag].dot}`} title={FLAG_STYLE[flag].label} />}
                        {adders.length > 0 && !mode && (
                          <button
                            type="button"
                            data-chip
                            aria-label={`Add a workout on ${fmtDay(d)}`}
                            title="Add a workout"
                            onClick={(e) => {
                              e.stopPropagation();
                              addOn(d, e.currentTarget.getBoundingClientRect());
                            }}
                            className={`flex h-6 w-6 items-center justify-center rounded-full text-white/45 transition hover:bg-emerald-300/15 hover:text-emerald-100 ${expanded ? "max-sm:hidden sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100" : "hidden sm:flex sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"}`}
                          >
                            <Plus size={14} aria-hidden />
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

                    <span className={`mt-1 min-w-0 content-start gap-0.5 sm:gap-1 ${expanded ? "grid flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none]" : "hidden sm:grid"}`}>
                      {shown.map((i) => (
                        <button
                          key={i.id}
                          type="button"
                          data-chip
                          draggable={i.movable}
                          onDragStart={(e) => {
                            setPeek(null);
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
                            if ((e.shiftKey || e.metaKey || e.ctrlKey) && pickable(i)) {
                              setPeek(null);
                              return togglePick(i.id);
                            }
                            const rect = e.currentTarget.getBoundingClientRect();
                            setPeek((p) => (p?.id === i.id ? null : { id: i.id, rect }));
                          }}
                          aria-expanded={peek?.id === i.id}
                          title={i.movable ? "Tap for details. Drag (or press and hold on a phone) to move." : undefined}
                          className={`min-w-0 rounded-md border border-l-2 px-1.5 py-0.5 text-left text-[11px] transition ${SPORT_EDGE[i.sport] ?? ""} ${
                            i.done ? "border-white/5 bg-white/[0.08] text-white/75" : "border-emerald-300/25 text-emerald-100 hover:bg-emerald-300/[0.08]"
                          } ${i.movable ? "cursor-grab select-none [-webkit-touch-callout:none] active:cursor-grabbing" : ""} ${touchDrag?.id === i.id ? "opacity-40" : ""} ${peek?.id === i.id ? "ring-1 ring-emerald-300/60" : ""} ${picked.includes(i.id) ? "ring-2 ring-emerald-300 bg-emerald-300/[0.15]" : ""} ${i.status === "draft" ? "border-dashed" : ""} ${expanded ? "px-1 py-1 text-[9px] leading-tight sm:px-1.5 sm:text-xs" : ""}`}
                        >
                          {expanded ? (
                            <span className="pointer-events-none block">
                              {i.who && <span className="block truncate font-semibold text-white/70">{i.who}</span>}
                              <span className="line-clamp-3 overflow-hidden [overflow-wrap:normal] [word-break:normal] sm:line-clamp-2">{i.text}</span>
                            </span>
                          ) : (
                            <span className="pointer-events-none block truncate">{i.who ? `${i.who} · ` : ""}{i.text}</span>
                          )}
                          {expanded && i.sub && <span className="pointer-events-none mt-0.5 block truncate text-[9px] text-white/50 sm:text-[11px]">{i.sub}</span>}
                        </button>
                      ))}
                      {list.length > shown.length && <span className="px-1 text-[11px] text-white/45">+{list.length - shown.length} more</span>}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <div className={`flex flex-wrap gap-x-4 gap-y-1 px-2 pb-1 text-[11px] text-white/50 ${expanded ? "pt-1.5 sm:pt-3" : "pt-3"}`}>
          <span className={`items-center gap-1.5 ${expanded ? "hidden sm:flex" : "flex"}`}><span className="h-2 w-2 rounded-full border border-emerald-200/80" /> Planned</span>
          <span className={`items-center gap-1.5 ${expanded ? "hidden sm:flex" : "flex"}`}><span className="h-2 w-2 rounded-full bg-white/70" /> Completed</span>
          {Object.keys(flags).length > 0 && <span className={`items-center gap-1.5 ${expanded ? "hidden sm:flex" : "flex"}`}><span className="h-2 w-2 rounded-full bg-emerald-300" /> Readiness</span>}
          {items.some((i) => i.movable) && (
            <span>
              <span className="hidden sm:inline">{coach ? "Drag to move · Option-drag to copy · Shift-click to select several · + on a day to add" : "Drag a planned workout to move it."}</span>
              <span className="sm:hidden">{expanded ? "Press and hold a workout, then drag it to move it." : "Switch to Week or 2 weeks to drag workouts."}</span>
            </span>
          )}
        </div>
      </div>

      {open && (
        <div
          ref={bubble}
          role="dialog"
          aria-label={`${open.peek.title} summary`}
          style={{ visibility: "hidden", left: 0, top: 0, width: `min(${BUBBLE_W}px, calc(100vw - 32px))` }}
          className="row-in fixed z-[65] max-h-[70vh] overflow-y-auto rounded-2xl border border-emerald-300/20 bg-[#0c1512]/95 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl"
        >
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-medium">
                {open.peek.who && <span className="text-white/55">{open.peek.who} · </span>}
                {open.peek.title}
              </p>
              <p className="text-xs text-white/55">{[open.peek.sport, fmtDay(open.day), open.peek.badge.label].join(" · ")}</p>
            </div>
            <button type="button" onClick={() => setPeek(null)} aria-label="Close" className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white/50 hover:text-white">
              <X size={16} aria-hidden />
            </button>
          </div>
          <BubbleActions
            item={open}
            coach={coach}
            busy={busy}
            onMove={() => startMode("move", [open.id])}
            onCopy={() => startMode("copy", [open.id])}
            onSelect={() => {
              togglePick(open.id);
              setPeek(null);
            }}
            selected={picked.includes(open.id)}
            onDelete={() => remove([open.id])}
            onApprove={() => approve([open.id])}
            onAdjust={(dir, pct) => adjust(open.id, dir, pct)}
          />
          <PeekBody w={open.peek} />
        </div>
      )}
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

/** What can be done to a workout from its bubble. Coaches: everything; athletes: move their own. */
function BubbleActions({
  item, coach, busy, selected, onMove, onCopy, onSelect, onDelete, onApprove, onAdjust,
}: {
  item: CalItem; coach: boolean; busy: boolean; selected: boolean;
  onMove: () => void; onCopy: () => void; onSelect: () => void; onDelete: () => void; onApprove: () => void;
  onAdjust: (dir: "easier" | "harder", pct: 5 | 10) => void;
}) {
  if (!item.plan || (!coach && !item.movable)) return null;
  const small = "flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-white/10 px-2 text-xs text-white/80 transition hover:bg-white/[0.07] disabled:opacity-40";
  return (
    <div className="mb-3 grid gap-2 border-b border-white/10 pb-3">
      {coach && item.status === "draft" && (
        <button type="button" disabled={busy} onClick={onApprove} className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-300 text-sm font-semibold text-emerald-950 disabled:opacity-50">
          <Send size={15} aria-hidden /> Approve & send
        </button>
      )}
      <div className={`grid gap-2 ${coach ? "grid-cols-4" : "grid-cols-1"}`}>
        {item.movable && (
          <button type="button" disabled={busy} onClick={onMove} className={small}>
            <Move size={14} aria-hidden /> Move
          </button>
        )}
        {coach && (
          <>
            <button type="button" disabled={busy} onClick={onCopy} className={small}>
              <Copy size={14} aria-hidden /> Copy
            </button>
            <button type="button" onClick={onSelect} className={`${small} ${selected ? "border-emerald-300/50 text-emerald-100" : ""}`}>
              {selected ? <CheckCheck size={14} aria-hidden /> : <MousePointerClick size={14} aria-hidden />} {selected ? "Selected" : "Select"}
            </button>
            {!item.done && (
              <button type="button" disabled={busy} onClick={onDelete} className={`${small} border-red-300/20 text-red-200 hover:bg-red-300/10`}>
                <Trash2 size={14} aria-hidden /> Delete
              </button>
            )}
          </>
        )}
      </div>
      {coach && !item.done && item.sport !== "strength" && (
        <div className="grid grid-cols-4 gap-2" role="group" aria-label="Adjust intensity">
          <button type="button" disabled={busy} onClick={() => onAdjust("easier", 10)} className={small} title="10% easier"><Minus size={12} aria-hidden />10%</button>
          <button type="button" disabled={busy} onClick={() => onAdjust("easier", 5)} className={small} title="5% easier"><Minus size={12} aria-hidden />5%</button>
          <button type="button" disabled={busy} onClick={() => onAdjust("harder", 5)} className={small} title="5% harder"><Plus size={12} aria-hidden />5%</button>
          <button type="button" disabled={busy} onClick={() => onAdjust("harder", 10)} className={small} title="10% harder"><Plus size={12} aria-hidden />10%</button>
        </div>
      )}
    </div>
  );
}
