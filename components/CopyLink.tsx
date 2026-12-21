"use client";

import { useState } from "react";

/** A link shown in full with a Copy button (for pasting into another app). */
export default function CopyLink({ url, label }: { url: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  return (
    <div className="flex min-w-0 items-center gap-2">
      <input
        readOnly
        value={url}
        aria-label={`${label} link`}
        onFocus={(e) => e.currentTarget.select()}
        className="min-h-11 min-w-0 flex-1 truncate rounded-xl border border-white/10 bg-black/20 px-3 font-mono text-xs text-white/70"
      />
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setState("copied");
          } catch {
            setState("failed");
          }
          setTimeout(() => setState("idle"), 2000);
        }}
        className="min-h-11 shrink-0 rounded-xl border border-white/15 px-4 text-sm hover:bg-white/[0.06]"
      >
        {state === "copied" ? "Copied" : state === "failed" ? "Select it" : "Copy"}
      </button>
    </div>
  );
}
