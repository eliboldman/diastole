// Diastole's own art for the Grit store: sticker faces, gear and theme previews, and the grit mark.
// Plain SVG drawn here (no outside art), so it scales crisp everywhere and costs nothing to load.
import type { ReactNode } from "react";

import { AURAS, HELMETS, JERSEYS, keyOf, type Item } from "@/lib/grit/catalog";

const S = ({ children, size = 40, label }: { children: ReactNode; size?: number | string; label?: string }) => (
  <svg viewBox="0 0 48 48" width={size} height={size} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className="shrink-0">
    {children}
  </svg>
);

/** The grit mark: a faceted stone with a spark, in the theme's accent. */
export function GritMark({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className={`shrink-0 ${className}`}>
      <path d="M12 2.5 20 8l-2.6 10.2L12 21.5 6.6 18.2 4 8z" fill="var(--color-emerald-300)" />
      <path d="M12 2.5 20 8l-8 3.2L4 8z" fill="var(--color-emerald-100)" opacity=".9" />
      <path d="M12 11.2 17.4 18.2 12 21.5z" fill="var(--color-emerald-400)" />
      <path d="M12 11.2v10.3L6.6 18.2z" fill="var(--color-emerald-400)" opacity=".7" />
    </svg>
  );
}


// Petersen Family Band collection (bluegrass, Branson): the band's instruments, drawn here. No logos or photos.
const GUITAR = (
  <>
    <rect x="22.6" y="4" width="2.8" height="15" fill="#78350f" />
    <rect x="21.4" y="2" width="5.2" height="4.5" rx="1" fill="#451a03" />
    <circle cx="24" cy="22" r="7" fill="#d97706" />
    <circle cx="24" cy="33" r="9.5" fill="#d97706" />
    <circle cx="24" cy="27.5" r="2.8" fill="#3b1f0e" />
    <rect x="20.5" y="35.5" width="7" height="1.6" rx=".8" fill="#451a03" />
    <path d="M23.4 5v31M24.6 5v31" stroke="#fde68a" strokeWidth=".5" opacity=".8" />
  </>
);
const FIDDLE_BODY = "M24 14c-6 0-8 3-7 7 1 2-1 3-1 5s2 3 1 5c-1 4 1 8 7 8s8-4 7-8c-1-2 1-3 1-5s-2-3-1-5c1-4-1-7-7-7z";
const FIDDLE = (
  <>
    <path d={FIDDLE_BODY} fill="#b45309" />
    <rect x="23" y="5" width="2" height="11" fill="#1c1917" />
    <circle cx="24" cy="4.5" r="1.8" fill="#1c1917" />
    <path d="M20.5 24.5c1 1 0 2 1 3M27.5 24.5c-1 1 0 2-1 3" stroke="#1c1917" strokeWidth=".9" fill="none" strokeLinecap="round" />
    <path d="M22.5 33h3l-.5 4h-2z" fill="#1c1917" />
    <path d="M23.5 6v28M24.5 6v28" stroke="#fde68a" strokeWidth=".4" opacity=".8" />
  </>
);
const BANJO = (
  <>
    <path d="M26 22 39 6.5l2 1.8-13 15.5z" fill="#78350f" />
    <rect x="38" y="3" width="5" height="5.5" rx="1" transform="rotate(40 40.5 5.75)" fill="#451a03" />
    <circle cx="33.5" cy="13.5" r="1" fill="#e7e5e4" />
    <circle cx="21" cy="30" r="11" fill="#f5f5f4" stroke="#a16207" strokeWidth="2.6" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <circle key={a} cx={21 + 12.4 * Math.cos((a * Math.PI) / 180)} cy={30 + 12.4 * Math.sin((a * Math.PI) / 180)} r=".9" fill="#e7e5e4" />
    ))}
    <path d="M18 36.5h6" stroke="#57534e" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M20.4 36 40 7.6M21.6 36.4 40.8 8.4" stroke="#57534e" strokeWidth=".45" />
  </>
);
const MANDOLIN = (
  <>
    <rect x="22.8" y="5" width="2.4" height="13" fill="#78350f" />
    <rect x="21.4" y="2" width="5.2" height="5.5" rx="1.2" fill="#451a03" />
    <path d="M24 16c7 0 11 6 11 13s-5 11-11 11-11-4-11-11 4-13 11-13z" fill="#9a3412" />
    <ellipse cx="24" cy="29" rx="7.5" ry="8.5" fill="#ea580c" />
    <ellipse cx="24" cy="27.5" rx="2.4" ry="3.2" fill="#3b1f0e" />
    <rect x="21" y="34" width="6" height="1.4" rx=".7" fill="#451a03" />
    <path d="M23.4 6v29M24.6 6v29" stroke="#fde68a" strokeWidth=".45" opacity=".8" />
  </>
);
const DOBRO = (
  <>
    <rect x="22.6" y="4" width="2.8" height="15" fill="#1c1917" />
    <rect x="21.4" y="2" width="5.2" height="4.5" rx="1" fill="#0c0a09" />
    <circle cx="24" cy="22" r="7" fill="#7c2d12" />
    <circle cx="24" cy="33" r="9.5" fill="#7c2d12" />
    <circle cx="21" cy="20" r="1.4" fill="#cbd5e1" />
    <circle cx="27" cy="20" r="1.4" fill="#cbd5e1" />
    <circle cx="24" cy="32" r="6" fill="#cbd5e1" />
    <circle cx="24" cy="32" r="3.6" fill="#94a3b8" />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <path key={a} d={`M24 32 L${24 + 5.6 * Math.cos((a * Math.PI) / 180)} ${32 + 5.6 * Math.sin((a * Math.PI) / 180)}`} stroke="#e2e8f0" strokeWidth=".6" />
    ))}
    <path d="M23.4 5v31M24.6 5v31" stroke="#f8fafc" strokeWidth=".5" opacity=".85" />
  </>
);
const NOTE = (x: number, y: number, c: string) => (
  <g>
    <ellipse cx={x} cy={y} rx="2.3" ry="1.7" transform={`rotate(-20 ${x} ${y})`} fill={c} />
    <path d={`M${x + 2} ${y - 0.5}V${y - 8}c1.5 1 3 2 3 4`} stroke={c} strokeWidth="1.2" fill="none" strokeLinecap="round" />
  </g>
);

const STICKERS: Record<string, ReactNode> = {
  g_sprout: (
    <>
      <circle cx="24" cy="24" r="21" fill="#0f2e26" />
      <path d="M24 38V22" stroke="#86efac" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 26c-8 0-12-5-12-11 7 0 12 4 12 11z" fill="#4ade80" />
      <path d="M24 22c0-7 5-11 12-11 0 6-4 11-12 11z" fill="#86efac" />
      <ellipse cx="24" cy="39" rx="9" ry="2.5" fill="#14532d" />
    </>
  ),
  g_pulse: (
    <>
      <circle cx="24" cy="24" r="21" fill="#10231f" />
      <path d="M24 35s-12-7.2-12-15.3A6.7 6.7 0 0 1 24 15.8a6.7 6.7 0 0 1 12 3.9C36 27.8 24 35 24 35z" fill="#34d399" />
      <path d="M8 25h9l2.5-5 4 10 3-7 2 2h11.5" fill="none" stroke="#ecfdf5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  g_wave: (
    <>
      <circle cx="24" cy="24" r="21" fill="#0c2a3a" />
      <path d="M6 30c4-1 6-12 15-12 6 0 8 5 6 8-1.5 2-4 1-4-1 0-3 6-4 9-1 3 3 6 5 10 5v7H6z" fill="#38bdf8" />
      <path d="M6 36c5 0 7-3 12-3s7 3 12 3 7-3 12-3v6H6z" fill="#7dd3fc" />
      <circle cx="35" cy="14" r="3" fill="#fde68a" />
    </>
  ),
  g_pebble: (
    <>
      <circle cx="24" cy="24" r="21" fill="#1f2421" />
      <path d="M11 30c0-8 6-15 14-15s12 5 12 12-5 9-13 9-13-1-13-6z" fill="#a8b5ad" />
      <path d="M14 26c1-5 5-8 10-8" stroke="#e2e8e4" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".7" />
      <circle cx="20" cy="27" r="1.6" fill="#1f2421" />
      <circle cx="28" cy="27" r="1.6" fill="#1f2421" />
      <path d="M21 31.5c2 1.5 4 1.5 6 0" stroke="#1f2421" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </>
  ),
  g_spark: (
    <>
      <circle cx="24" cy="24" r="21" fill="#2a210c" />
      <path d="M27 6 14 27h8l-3 15 15-22h-8z" fill="#fde047" />
      <path d="M27 6 22 20h5z" fill="#fef9c3" />
      <circle cx="11" cy="14" r="1.6" fill="#fde047" />
      <circle cx="38" cy="33" r="1.4" fill="#fde047" />
    </>
  ),
  g_comet: (
    <>
      <circle cx="24" cy="24" r="21" fill="#141432" />
      <path d="M8 38 30 18" stroke="#a78bfa" strokeWidth="7" strokeLinecap="round" opacity=".45" />
      <path d="M12 38 31 20" stroke="#c4b5fd" strokeWidth="4" strokeLinecap="round" opacity=".7" />
      <circle cx="32" cy="17" r="7" fill="#ede9fe" />
      <circle cx="30" cy="15" r="2.4" fill="#fff" />
      <circle cx="14" cy="13" r="1.2" fill="#fff" />
      <circle cx="39" cy="31" r="1" fill="#fff" />
    </>
  ),
  g_aurora: (
    <>
      <circle cx="24" cy="24" r="21" fill="#0b1426" />
      <path d="M5 26c6-10 12-14 19-9s12 3 19-5v10c-7 8-12 9-19 5S11 22 5 32z" fill="#34d399" opacity=".75" />
      <path d="M5 21c7-8 13-10 19-6s13 2 19-4v5c-6 6-12 7-19 3S12 16 5 25z" fill="#a78bfa" opacity=".7" />
      <path d="M6 38h36" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
      <path d="m12 36 4-5 4 5zm14 0 5-7 5 7z" fill="#0f172a" />
    </>
  ),
  g_laurel: (
    <>
      <circle cx="24" cy="24" r="21" fill="#2a1f08" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <ellipse cx={14 - i * 0.6} cy={34 - i * 5} rx="2.6" ry="5" transform={`rotate(${-40 + i * 8} ${14 - i * 0.6} ${34 - i * 5})`} fill="#fbbf24" />
          <ellipse cx={34 + i * 0.6} cy={34 - i * 5} rx="2.6" ry="5" transform={`rotate(${40 - i * 8} ${34 + i * 0.6} ${34 - i * 5})`} fill="#fbbf24" />
        </g>
      ))}
      <circle cx="24" cy="24" r="5" fill="#fde68a" />
      <path d="M20 38h8" stroke="#fde68a" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  g_xmas_shoes: (
    <>
      <circle cx="24" cy="24" r="21" fill="#0f2a1c" />
      {[[12, 11], [33, 9], [39, 18], [8, 20], [22, 7]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" fill="#f8fafc" opacity=".85" />
      ))}
      <path d="M9 30c0-4 3-7 7-7h5c2 0 3 2 5 3l6 3c3 1.5 6 2 7 4 1 2 0 3.5-2 3.5H11c-1.5 0-2-1-2-2z" fill="#dc2626" />
      <rect x="8" y="33" width="31" height="3" rx="1.5" fill="#f8fafc" />
      <path d="M8.5 28.5h9" stroke="#f8fafc" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M21 25.5l2.5 2.5M24 24.8l2.5 2.5M27 26.2l2 2" stroke="#fde68a" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="31" cy="21" rx="3" ry="1.6" transform="rotate(-30 31 21)" fill="#16a34a" />
      <ellipse cx="35" cy="21" rx="3" ry="1.6" transform="rotate(30 35 21)" fill="#16a34a" />
      <circle cx="33" cy="22.5" r="1.4" fill="#ef4444" />
      <circle cx="34.6" cy="23.4" r="1.2" fill="#b91c1c" />
    </>
  ),
  // Roast Shelf: pointed, petty, sent with love.
  g_rs_zone2: (
    <>
      <circle cx="24" cy="24" r="21" fill="#2a0f12" />
      <path d="M24 38s-14-8.4-14-17.8A7.8 7.8 0 0 1 24 15.6a7.8 7.8 0 0 1 14 4.6C38 29.6 24 38 24 38z" fill="#ef4444" />
      <text x="24" y="29" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" fontFamily="system-ui, sans-serif">172</text>
      <text x="24" y="12" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#fde68a" fontFamily="system-ui, sans-serif">{"\u201cZ2\u201d"}</text>
      <path d="M7 31l3-3M41 31l-3-3M8 24h3M40 24h-3" stroke="#fca5a5" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),
  g_rs_aero: (
    <>
      <circle cx="24" cy="24" r="21" fill="#141a24" />
      <circle cx="14" cy="30" r="7" fill="none" stroke="#e2e8f0" strokeWidth="2" />
      <circle cx="34" cy="30" r="7" fill="#334155" stroke="#e2e8f0" strokeWidth="2" />
      <path d="M14 30l7-10h12l1 10M21 20l-2-4M33 20l3-3h4" stroke="#38bdf8" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 30h13" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M36 17l2 4" stroke="#94a3b8" strokeWidth="1" />
      <rect x="32.5" y="20.5" width="11" height="6" rx="1.2" transform="rotate(18 38 23.5)" fill="#fde047" />
      <text x="38" y="25.6" textAnchor="middle" fontSize="4.2" fontWeight="800" fill="#422006" transform="rotate(18 38 23.5)" fontFamily="system-ui, sans-serif">$12K</text>
      <text x="16" y="13" textAnchor="middle" fontSize="7" fontWeight="800" fill="#f87171" fontFamily="system-ui, sans-serif">?</text>
    </>
  ),
  g_rs_stoplight: (
    <>
      <circle cx="24" cy="24" r="21" fill="#15181c" />
      <rect x="17" y="8" width="14" height="30" rx="4" fill="#27272a" stroke="#52525b" strokeWidth="1" />
      <circle cx="24" cy="14.5" r="4" fill="#ef4444" />
      <circle cx="24" cy="23" r="4" fill="#3f3f46" />
      <circle cx="24" cy="31.5" r="4" fill="#3f3f46" />
      <path d="M22.6 12.6v3.8M25.4 12.6v3.8" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M24 38v5" stroke="#52525b" strokeWidth="2.4" />
      <path d="M34 13c3 1 5 3 5.5 6M14 13c-3 1-5 3-5.5 6" stroke="#fca5a5" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".7" />
    </>
  ),
  g_rs_swim: (
    <>
      <circle cx="24" cy="24" r="21" fill="#0c2a3a" />
      <path d="M22 26V12M22 12l-2-3M22 12l0-4M22 12l2-3.5M22 12l3.5-1.5" stroke="#fcd9b6" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="9" y="24" width="30" height="4" rx="2" transform="rotate(-12 24 26)" fill="#f472b6" />
      <path d="M3.9 30c4 0 6-3 10-3s6 3 10 3 6-3 10-3 6 3 10.2 3A21 21 0 0 1 3.9 30z" fill="#38bdf8" />
      <path d="M8 36c3 0 4-2 8-2s5 2 8 2 5-2 8-2 5 2 8 2" stroke="#bae6fd" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <circle cx="31" cy="19" r="1.1" fill="#bae6fd" />
      <circle cx="34" cy="15" r="1.5" fill="#bae6fd" />
      <circle cx="13" cy="17" r="1.2" fill="#bae6fd" />
    </>
  ),
  g_rs_legday: (
    <>
      <circle cx="24" cy="24" r="21" fill="#1c1c22" />
      <rect x="12" y="23" width="24" height="3" rx="1.5" fill="#71717a" />
      <rect x="9" y="17" width="5" height="15" rx="1.5" fill="#3f3f46" />
      <rect x="34" y="17" width="5" height="15" rx="1.5" fill="#3f3f46" />
      <path d="M14 23V11M14 23l6-11M14 23l10-6M14 23h11M14 15c2 0 3.5-.5 4.5-1.6M14 19c2.5 0 5-1 7.4-3M17.5 23c0-1.5.4-2.6 1.1-3.5" stroke="#d4d4d8" strokeWidth=".7" fill="none" opacity=".8" />
      <path d="M31 26v5" stroke="#d4d4d8" strokeWidth=".6" />
      <circle cx="31" cy="32.2" r="1.8" fill="#09090b" stroke="#a1a1aa" strokeWidth=".6" />
      <path d="M29.6 31.6l-1.4-1M32.4 31.6l1.4-1M29.6 32.8l-1.5.7M32.4 32.8l1.5.7" stroke="#a1a1aa" strokeWidth=".6" />
      <path d="M10 35h28" stroke="#3f3f46" strokeWidth="1" strokeDasharray="1.5 2" />
      <text x="24" y="41.5" textAnchor="middle" fontSize="5" fontWeight="700" fill="#a1a1aa" fontFamily="system-ui, sans-serif">MARKED DONE</text>
    </>
  ),
  g_rs_taper: (
    <>
      <circle cx="24" cy="24" r="21" fill="#2a1a08" />
      <circle cx="24" cy="26" r="12" fill="#fbbf24" />
      <path d="M16.5 21.5l5 2M31.5 21.5l-5 2" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
      <circle cx="19.5" cy="25" r="1.4" fill="#78350f" />
      <circle cx="28.5" cy="25" r="1.4" fill="#78350f" />
      <rect x="18.5" y="29.5" width="11" height="4" rx="1" fill="#fff" stroke="#78350f" strokeWidth="1" />
      <path d="M21.3 29.5v4M24 29.5v4M26.7 29.5v4" stroke="#78350f" strokeWidth=".7" />
      <path d="M12 12c-2-2 0-4 2-3 0-2 3-2 3 0M34 9c0-2 3-2 3 0 2-1 4 1 2 3" stroke="#d6d3d1" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </>
  ),
  g_rs_headwind: (
    <>
      <circle cx="24" cy="24" r="21" fill="#0f1f2a" />
      <path d="M6 18h13c3 0 3-4 0-4M6 23h16" stroke="#bae6fd" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M42 30H29c-3 0-3 4 0 4M42 25H26" stroke="#bae6fd" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M19 23l3 0M16 20.5l3 2.5-3 2.5" stroke="#bae6fd" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 27.5l-3 2.5 3 2.5" stroke="#bae6fd" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="13" r="2.4" fill="#fcd34d" />
      <path d="M24 15.5l-1 6 3 3M23 18l-3 2M23.5 18l3.5 1" stroke="#fcd34d" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <text x="24" y="42" textAnchor="middle" fontSize="5" fontWeight="700" fill="#7dd3fc" fontFamily="system-ui, sans-serif">BOTH WAYS</text>
    </>
  ),
  g_rs_t1: (
    <>
      <circle cx="24" cy="24" r="21" fill="#1f2a12" />
      <circle cx="33" cy="15" r="7" fill="#f8fafc" stroke="#475569" strokeWidth="1.2" />
      <path d="M33 10.5V15l3 2" stroke="#0f172a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M31.5 7.2h3" stroke="#475569" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M9 28c0-6 6-9 13-9s13 3 13 9z" fill="#d97706" />
      <path d="M8 29.5c3 1.5 5-1 7 0s4 1.5 6 0 4-1 6 0 5 1.5 8 0" stroke="#4ade80" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <rect x="9" y="31" width="26" height="3" rx="1" fill="#ef4444" />
      <rect x="9" y="34" width="26" height="2" rx="1" fill="#fde047" />
      <path d="M9 37h26c0 2-2 3-4 3H13c-2 0-4-1-4-3z" fill="#d97706" />
      <path d="M38 33h3M38 37h4" stroke="#bef264" strokeWidth="1.2" strokeLinecap="round" opacity=".6" />
    </>
  ),
  g_rs_coach: (
    <>
      <circle cx="24" cy="24" r="21" fill="#0f2420" />
      <path d="M6 22c5-8 11-11 18-11s13 3 18 11c-5 8-11 11-18 11S11 30 6 22z" fill="#ecfdf5" />
      <circle cx="24" cy="22" r="7" fill="#10b981" />
      <circle cx="24" cy="22" r="3.4" fill="#022c22" />
      <circle cx="26" cy="20" r="1.2" fill="#fff" />
      <path d="M8 15l4 2M40 15l-4 2M24 8V5M15 10l-1.5-2.5M33 10l1.5-2.5" stroke="#6ee7b7" strokeWidth="1.4" strokeLinecap="round" />
      <text x="24" y="42" textAnchor="middle" fontSize="7" fontWeight="800" fill="#6ee7b7" fontFamily="system-ui, sans-serif">6:40/mi</text>
    </>
  ),
  g_rs_nostart: (
    <>
      <circle cx="24" cy="24" r="21" fill="#18181b" />
      <rect x="18" y="5" width="12" height="9" rx="2" fill="#3f3f46" />
      <rect x="18" y="34" width="12" height="9" rx="2" fill="#3f3f46" />
      <circle cx="24" cy="24" r="11" fill="#09090b" stroke="#71717a" strokeWidth="2" />
      <text x="24" y="27" textAnchor="middle" fontSize="8" fontWeight="800" fill="#f8fafc" fontFamily="ui-monospace, monospace">0:00</text>
      <path d="M36.5 20.5v7" stroke="#71717a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M33 9l7 7M40 9l-7 7" stroke="#ef4444" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  g_rs_grandma: (
    <>
      <circle cx="24" cy="24" r="21" fill="#2a1f08" />
      <circle cx="24" cy="24" r="19.5" fill="none" stroke="#fbbf24" strokeWidth="1.4" />
      <circle cx="16" cy="22" r="3" fill="#e5e7eb" />
      <circle cx="32" cy="22" r="3" fill="#e5e7eb" />
      <circle cx="24" cy="26" r="9" fill="#fcd9b6" />
      <path d="M13 19.5c2-2 20-2 22 0l3 1.5c-1 1-5 .5-7 0H15z" fill="#f472b6" />
      <path d="M13 19.5h22" stroke="#be185d" strokeWidth="1" />
      <rect x="17.5" y="22.5" width="5.5" height="3.6" rx="1.4" fill="#0f172a" />
      <rect x="25" y="22.5" width="5.5" height="3.6" rx="1.4" fill="#0f172a" />
      <path d="M23 24h2" stroke="#0f172a" strokeWidth="1" />
      <path d="M20.5 30c2 1.8 5 1.8 7 0" stroke="#9a3412" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <rect x="18" y="35" width="12" height="5" rx="1" fill="#f8fafc" />
      <text x="24" y="39.2" textAnchor="middle" fontSize="4.6" fontWeight="800" fill="#0f172a" fontFamily="system-ui, sans-serif">F70+</text>
    </>
  ),
  g_rs_bonk: (
    <>
      <circle cx="24" cy="24" r="21" fill="#2a2508" />
      <circle cx="24" cy="24" r="19.5" fill="none" stroke="#fbbf24" strokeWidth="1.4" />
      <rect x="9" y="10" width="8" height="13" rx="1.5" transform="rotate(-18 13 16.5)" fill="#a1a1aa" />
      <rect x="31" y="9" width="8" height="13" rx="1.5" transform="rotate(20 35 15.5)" fill="#a1a1aa" />
      <path d="M10.5 11.5l5-1.6M32.5 10.5l5 1.8" stroke="#52525b" strokeWidth="1.4" />
      <text x="13" y="19" textAnchor="middle" fontSize="4" fontWeight="800" fill="#27272a" transform="rotate(-18 13 16.5)" fontFamily="system-ui, sans-serif">GEL</text>
      <text x="35" y="18" textAnchor="middle" fontSize="4" fontWeight="800" fill="#27272a" transform="rotate(20 35 15.5)" fontFamily="system-ui, sans-serif">GEL</text>
      <path d="M24 22c-1 0-2 1-2 3v4c-4 1-8 4-9 8 3 0 7-2 9-4l2 6 2-6c2 2 6 4 9 4-1-4-5-7-9-8v-4c0-2-1-3-2-3z" fill="#fde047" stroke="#a16207" strokeWidth=".8" />
      <path d="M23 20.5h2" stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  g_pb_flatpick: (
    <>
      <circle cx="24" cy="24" r="21" fill="#2a1a0f" />
      <g transform="rotate(-28 24 24)">{GUITAR}</g>
      <path d="M33.5 34.5c3-.8 6 .2 7.5 1.4-.4 2.2-2.6 4.6-4.4 5.3-1.6-1.4-3.2-4.2-3.1-6.7z" fill="#f472b6" />
    </>
  ),
  g_pb_fiddle: (
    <>
      <circle cx="24" cy="24" r="21" fill="#1f1209" />
      <g transform="rotate(-22 24 24)">{FIDDLE}</g>
      <path d="M9 38 39 11" stroke="#e7e5e4" strokeWidth="1.3" strokeLinecap="round" />
      <rect x="7" y="36.5" width="4" height="3" rx=".8" transform="rotate(-42 9 38)" fill="#451a03" />
    </>
  ),
  g_pb_banjo: (
    <>
      <circle cx="24" cy="24" r="21" fill="#10202a" />
      {BANJO}
    </>
  ),
  g_pb_mandolin: (
    <>
      <circle cx="24" cy="24" r="21" fill="#24140c" />
      <g transform="rotate(24 24 24)">{MANDOLIN}</g>
      <path d="M9 17l4 2M8 22h4.5M9 27l4-2" stroke="#fdba74" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),
  g_pb_bass: (
    <>
      <circle cx="24" cy="24" r="21" fill="#1a1410" />
      <path d="M24 15c-7 0-10 3-9 8 1 2-1 4-1 6s2 3 1 5c-1 5 2 8 9 8s10-3 9-8c-1-2 1-3 1-5s-2-4-1-6c1-5-2-8-9-8z" fill="#92400e" />
      <rect x="22.8" y="4" width="2.4" height="12" fill="#1c1917" />
      <circle cx="24" cy="4.2" r="2" fill="#1c1917" />
      <path d="M19.5 26c1.2 1.2 0 2.4 1.2 3.6M28.5 26c-1.2 1.2 0 2.4-1.2 3.6" stroke="#1c1917" strokeWidth="1" fill="none" strokeLinecap="round" />
      <rect x="20" y="31" width="8" height="1.5" rx=".7" fill="#fde68a" />
      <path d="M24 42v4" stroke="#a8a29e" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="22.6" y="16" width="2.8" height="15" rx="1" fill="#1c1917" />
      <path d="M23.2 6v34M24.8 6v34" stroke="#fde68a" strokeWidth=".35" opacity=".6" />
      {NOTE(9.5, 33, "#fbbf24")}
    </>
  ),
  g_pb_dobro: (
    <>
      <circle cx="24" cy="24" r="21" fill="#0f1d24" />
      <g transform="rotate(62 24 24)">{DOBRO}</g>
      <rect x="26.5" y="18.2" width="11" height="3.2" rx="1.6" transform="rotate(62 32 19.8)" fill="#e2e8f0" stroke="#64748b" strokeWidth=".6" />
    </>
  ),
  g_pb_shoes: (
    <>
      <circle cx="24" cy="24" r="21" fill="#132a1f" />
      <path d="M9 39.5h30" stroke="#2f4f3f" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M10 31c0-4 3-7 7-7h5c2 0 3 2 5 3l6 3c3 1.5 6 2 7 4 1 2 0 3.5-2 3.5H12c-1.5 0-2-1-2-2z" fill="#34d399" />
      <rect x="9" y="34" width="31" height="3" rx="1.5" fill="#ecfdf5" />
      <path d="M21 26.5l2.5 2.5M24 25.8l2.5 2.5M27 27.2l2 2" stroke="#065f46" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M4.5 27h4M3.5 31h4.5" stroke="#6ee7b7" strokeWidth="1.3" strokeLinecap="round" opacity=".7" />
      {NOTE(31, 17, "#fde68a")}
      {NOTE(38, 22, "#fde68a")}
    </>
  ),
  g_pb_family: (
    <>
      <circle cx="24" cy="24" r="21" fill="#2a1f08" />
      <circle cx="24" cy="24" r="19.5" fill="none" stroke="#fbbf24" strokeWidth="1.4" />
      <g transform="translate(3 9) scale(.6) rotate(-24 24 24)">{GUITAR}</g>
      <g transform="translate(17 9) scale(.6) rotate(24 24 24)">{FIDDLE}</g>
      <g transform="translate(10 15) scale(.6)">{BANJO}</g>
      {NOTE(11, 19, "#fde68a")}
      {NOTE(34, 15, "#fde68a")}
      <path d="M15 40h18" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
};

/** A store sticker's face (null for keys without art). */
export function StickerArt({ k, size = 28, label }: { k: string; size?: number | string; label?: string }) {
  const art = STICKERS[k];
  return art ? (
    <S size={size} label={label}>
      {art}
    </S>
  ) : null;
}
export const hasStickerArt = (k: string) => k in STICKERS;

function JerseyArt({ k, size }: { k: string; size: number }) {
  const j = JERSEYS[k];
  if (!j) return null;
  const body = "M14 10l6-3h8l6 3 8 7-5 6-3-2v20H14V21l-3 2-5-6z";
  return (
    <S size={size}>
      <defs>
        <clipPath id={`jc-${k}`}>
          <path d={body} />
        </clipPath>
      </defs>
      <path d={body} fill={j.main} />
      <g clipPath={`url(#jc-${k})`}>
        {j.pattern === "band" && <rect x="0" y="17" width="48" height="5" fill={j.accent} />}
        {j.pattern === "split" && <rect x="0" y="25" width="48" height="23" fill={j.accent} />}
        {j.pattern === "hoops" && [12, 22, 32].map((y) => <rect key={y} x="0" y={y} width="48" height="4.5" fill={j.accent} />)}
        {j.pattern === "solid" && <rect x="0" y="6" width="48" height="4" fill={j.accent} />}
      </g>
      <path d="M20 7c1 3 7 3 8 0" stroke="rgba(255,255,255,.5)" strokeWidth="1.4" fill="none" />
      <path d={body} fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="1" />
    </S>
  );
}

function HelmetArt({ k, size }: { k: string; size: number }) {
  const h = HELMETS[k];
  if (!h) return null;
  const shell = h.shape === "aero" ? "M7 30c0-11 9-18 19-18 9 0 14 6 15 12l2 6-10 3H7z" : h.shape === "dome" ? "M8 31c0-10 7-17 16-17s16 7 16 17z" : "M7 31c0-10 8-17 17-17s17 7 17 17l-3 1H9z";
  return (
    <S size={size}>
      {h.glow && <ellipse cx="24" cy="26" rx="20" ry="13" fill={h.accent} opacity=".25" />}
      <path d={shell} fill={h.main} stroke="rgba(255,255,255,.35)" strokeWidth="1" />
      {h.shape === "vented" && [16, 23, 30].map((x) => <path key={x} d={`M${x} 18q1 4 0 9`} stroke={h.accent} strokeWidth="2.6" strokeLinecap="round" fill="none" />)}
      <path d={h.shape === "aero" ? "M9 27c6-9 18-12 30-3" : "M10 27c6-8 22-8 28 0"} stroke={h.accent} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M12 33h22" stroke="rgba(255,255,255,.35)" strokeWidth="2" strokeLinecap="round" />
    </S>
  );
}

function AuraArt({ k, size }: { k: string; size: number }) {
  const a = AURAS[k];
  if (!a) return null;
  return (
    <S size={size}>
      <defs>
        <radialGradient id={`ag-${k}`}>
          <stop offset="0" stopColor={a.color} stopOpacity=".9" />
          <stop offset="1" stopColor={a.color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="22" r="21" fill={`url(#ag-${k})`} />
      <ellipse cx="24" cy="40" rx="14" ry="3" fill="none" stroke={a.ring} strokeWidth="1.6" />
      <circle cx="24" cy="15" r="5" fill="#2fa47c" />
      <path d="M16 39c0-10 3-17 8-17s8 7 8 17z" fill="#2fa47c" />
    </S>
  );
}

const THEME_ART: Record<string, string[]> = { lagoon: ["#0b2427", "#5eead4"], ember: ["#24150b", "#fb923c"], aurora: ["#151231", "#6ee7b7", "#a78bfa"] };
function ThemeArt({ k, size }: { k: string; size: number }) {
  const c = THEME_ART[k];
  if (!c) return null;
  return (
    <S size={size}>
      <rect x="4" y="8" width="40" height="32" rx="9" fill={c[0]} />
      <circle cx="13" cy="17" r="4" fill={c[1]} />
      <rect x="20" y="14" width="18" height="3" rx="1.5" fill={c[2] ?? c[1]} opacity=".8" />
      <rect x="20" y="20" width="12" height="2.4" rx="1.2" fill="#fff" opacity=".3" />
      <rect x="10" y="28" width="28" height="7" rx="3.5" fill={c[1]} />
    </S>
  );
}

function AbilityArt({ k, size }: { k: string; size: number }) {
  if (k === "shield")
    return (
      <S size={size}>
        <path d="M24 5 39 11v11c0 10-6.5 17-15 21C15.5 39 9 32 9 22V11z" fill="#0f2e26" stroke="var(--color-emerald-300)" strokeWidth="2" />
        <path d="M24 13c-4 5-7 8-7 12a7 7 0 0 0 14 0c0-4-3-7-7-12z" fill="#fb923c" />
        <path d="M24 20c-2 3-3 4-3 6a3 3 0 0 0 6 0c0-2-1-3-3-6z" fill="#fde68a" />
      </S>
    );
  return (
    <S size={size}>
      {[
        [10, 12, "#6ee7b7", 20],
        [36, 10, "#fde68a", -30],
        [40, 30, "#f9a8d4", 45],
        [8, 32, "#7dd3fc", -15],
        [24, 6, "#c4b5fd", 10],
      ].map(([x, y, c, r], i) => (
        <rect key={i} x={Number(x) - 2.5} y={Number(y) - 4} width="5" height="8" rx="1.2" fill={String(c)} transform={`rotate(${r} ${x} ${y})`} />
      ))}
      <path d="M24 38s-11-6.5-11-14a6 6 0 0 1 11-3.4A6 6 0 0 1 35 24c0 7.5-11 14-11 14z" fill="var(--color-emerald-300)" />
    </S>
  );
}

/** The picture for any store item. */
export function ItemArt({ item, size = 48 }: { item: Item; size?: number }) {
  const k = keyOf(item.id);
  switch (item.category) {
    case "sticker":
      return <StickerArt k={k} size={size} />;
    case "jersey":
      return <JerseyArt k={k} size={size} />;
    case "helmet":
      return <HelmetArt k={k} size={size} />;
    case "aura":
      return <AuraArt k={k} size={size} />;
    case "theme":
      return <ThemeArt k={k} size={size} />;
    default:
      return <AbilityArt k={k} size={size} />;
  }
}
