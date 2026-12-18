"use client";

import { Loader2, Undo2 } from "lucide-react";
import { useState, useTransition } from "react";

import { revertSpotterChange, setSpotterMode } from "@/lib/spotter/actions";

const MODES = [
  { v: "off", label: "Off" },
  { v: "suggest", label: "Suggest" },
  { v: "auto", label: "Within limits" },
] as const;

/** Off / suggest-only (the athlete confirms) / full autonomy within the guardrails. */
export function SpotterModePicker({ athleteId, mode }: { athleteId: string; mode: "off" | "suggest" | "auto" }) {
  const [value, setValue] = useState(mode);
  const [note, setNote] = useState<string | null>(null);
  const [pending, start] = useTransition();
  return (
    <div>
      <div role="radiogroup" aria-label="What Spotter may do" className="inline-flex rounded-2xl border border-white/10 p-1">
        {MODES.map((m) => (
          <button
            key={m.v}
            type="button"
            role="radio"
            aria-checked={value === m.v}
            disabled={pending}
            onClick={() =>
              start(async () => {
                const prev = value;
                setValue(m.v);
                const r = await setSpotterMode(athleteId, m.v);
                if (!r.ok) setValue(prev);
                setNote(r.ok ? r.message : r.error);
              })
            }
            className={`min-h-10 rounded-xl px-3 text-sm transition ${value === m.v ? "bg-emerald-300/20 text-emerald-50" : "text-white/60 hover:text-white"}`}
          >
            {m.label}
          </button>
        ))}
      </div>
      {note && <p className="mt-1.5 text-xs text-white/55" aria-live="polite">{note}</p>}
    </div>
  );
}

export function RevertButton({ id }: { id: string }) {
  const [pending, start] = useTransition();
  const [note, setNote] = useState<string | null>(null);
  return (
    <div className="shrink-0 text-right">
      <button
        type="button"
        disabled={pending || !!note}
        onClick={() =>
          start(async () => {
            const r = await revertSpotterChange(id);
            setNote(r.ok ? r.message : r.error);
          })
        }
        className="flex min-h-11 items-center gap-1.5 rounded-xl border border-white/15 px-4 text-sm text-white/80 hover:bg-white/[0.06] disabled:opacity-50"
      >
        {pending ? <Loader2 size={15} className="animate-spin" /> : <Undo2 size={15} />} Revert
      </button>
      {note && <p className="mt-1 max-w-48 text-xs text-white/55">{note}</p>}
    </div>
  );
}
