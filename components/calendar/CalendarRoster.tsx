"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { FLAG_STYLE } from "@/components/coach/Flags";
import type { Flag } from "@/lib/readiness/engine";

export type RosterEntry = { id: string; name: string; sub: string; flag: Flag | null; you: boolean };

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");

/**
 * Coach's calendar: whose calendar this is. A rail on wide screens, a row of chips on phones (it scrolls
 * inside itself, never the page). The choice is remembered for next time (cal_athlete cookie).
 */
export default function CalendarRoster({ athletes, value, base }: { athletes: RosterEntry[]; value: string; base: string }) {
  // The tapped athlete lights up straight away, while their calendar loads.
  const [going, setGoing] = useState<string | null>(null);
  const [seen, setSeen] = useState(value);
  if (seen !== value) {
    setSeen(value);
    setGoing(null);
  }
  useEffect(() => {
    document.cookie = `cal_athlete=${value}; path=/; max-age=31536000; samesite=lax`;
  }, [value]);

  // Keep the chosen chip in view on phones.
  useEffect(() => {
    document.querySelector<HTMLElement>(`[data-roster="${value}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [value]);

  return (
    <nav aria-label="Athletes" className="-mx-4 lg:mx-0">
      <p className="hidden px-3 pb-3 text-xs uppercase tracking-[0.3em] text-emerald-200/60 lg:block">Athletes</p>
      <ul className="flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
        {athletes.map((a) => {
          const on = a.id === (going ?? value);
          const loading = going === a.id && going !== value;
          return (
            <li key={a.id} className="shrink-0">
              <Link
                href={`${base}&athlete=${a.id}`}
                scroll={false}
                data-roster={a.id}
                aria-current={a.id === value ? "page" : undefined}
                onClick={() => a.id !== value && setGoing(a.id)}
                className={`group flex min-h-12 items-center gap-3 rounded-2xl py-1.5 pl-1.5 pr-4 transition duration-300 lg:pr-3 ${
                  on ? "bg-emerald-300/[0.12] shadow-[inset_0_0_0_1px_rgba(110,231,183,0.4)]" : "border border-white/10 hover:bg-white/[0.05] lg:border-transparent"
                }`}
              >
                <span className="relative">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold transition duration-300 ${loading ? "animate-pulse" : ""} ${
                      on ? "bg-emerald-300 text-emerald-950" : "bg-white/[0.08] text-white/80 group-hover:bg-white/[0.12]"
                    }`}
                  >
                    {initials(a.name)}
                  </span>
                  {a.flag && a.flag !== "unknown" && (
                    <span className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-canvas ${FLAG_STYLE[a.flag].dot}`} title={FLAG_STYLE[a.flag].label} />
                  )}
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="whitespace-nowrap text-sm font-medium lg:truncate">
                    {a.name}
                    {a.you && <span className="text-white/45"> (you)</span>}
                  </span>
                  {a.sub && <span className="hidden truncate text-xs text-amber-200/80 lg:block">{a.sub}</span>}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
