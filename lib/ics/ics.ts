// iCalendar (RFC 5545) feeds of an athlete's plan, for Skylight and other calendar apps.
// Pure module (no imports) so it can be tested directly with `node`.

export const FEED_SPORTS = ["swim", "bike", "run", "strength"] as const;
export type FeedSport = (typeof FEED_SPORTS)[number];
export type FeedFile = "all" | FeedSport;
export const FEED_FILES: FeedFile[] = ["all", ...FEED_SPORTS];

export const SPORT_LABEL: Record<FeedSport, string> = { swim: "Swim", bike: "Bike", run: "Run", strength: "Strength" };
/** The app calendar's sport colors (Tailwind 300s). Calendar apps that read a feed's color use these. */
export const SPORT_COLOR: Record<FeedSport, string> = { swim: "#7DD3FC", bike: "#FCD34D", run: "#6EE7B7", strength: "#F0ABFC" };

export const isFeedFile = (s: string): s is FeedFile => (FEED_FILES as string[]).includes(s);

export type EventStatus = "done" | "short" | "missed" | "skipped" | "today" | "upcoming";
export type CalEvent = {
  uid: string;
  date: string; // athlete-local YYYY-MM-DD
  /** start instant (ms) when the session has a planned time; otherwise an all-day event */
  startMs?: number | null;
  minutes: number;
  title: string;
  description: string;
  updated: number; // ms
};

export function duration(min: number): string {
  if (min < 90) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

/** "Bike · Sweet spot 3 × 12 · 75 min", with done, missed and skipped marked in the title (calendar apps show only titles). */
export function eventTitle(o: { sport: string; title: string; minutes: number | null; status: EventStatus; optional?: boolean }): string {
  const sport = (SPORT_LABEL as Record<string, string>)[o.sport] ?? (o.sport ? o.sport[0].toUpperCase() + o.sport.slice(1) : "Workout");
  const title = o.title.trim();
  // Leave the length off when the title already says it ("Easy ride 60 min").
  const len = o.minutes && !new RegExp(`\\b${o.minutes}\\s*min`, "i").test(title) && !title.includes(duration(o.minutes)) ? duration(o.minutes) : "";
  const body = [sport, title, len].filter(Boolean).join(" · ");
  if (o.status === "done" || o.status === "short") return `✓ ${body}`;
  if (o.status === "missed") return `Missed: ${body}`;
  if (o.status === "skipped") return `Skipped: ${body}`;
  return o.optional ? `${body} (optional)` : body;
}

export const escapeText = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

const enc = new TextEncoder();
/** Lines over 75 octets continue on the next line after a space, never splitting a character. */
export function fold(line: string): string {
  if (enc.encode(line).length <= 75) return line;
  const out: string[] = [];
  let cur = "";
  let bytes = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    const limit = out.length ? 74 : 75; // continuation lines start with a space
    if (bytes + n > limit) {
      out.push(cur);
      cur = "";
      bytes = 0;
    }
    cur += ch;
    bytes += n;
  }
  out.push(cur);
  return out.join("\r\n ");
}

export const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const day = (d: string) => d.replace(/-/g, "");
const nextDay = (d: string) => new Date(Date.parse(`${d}T12:00:00Z`) + 86_400_000).toISOString().slice(0, 10);

export function buildCalendar(o: { name: string; color?: string; events: CalEvent[]; now: number }): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Diastole//Training plan//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeText(o.name)}`,
    `NAME:${escapeText(o.name)}`,
    "X-WR-CALDESC:Your training plan from Diastole",
    // Ask apps to check back often; most choose their own interval anyway.
    "REFRESH-INTERVAL;VALUE=DURATION:PT1H",
    "X-PUBLISHED-TTL:PT1H",
    ...(o.color ? [`X-APPLE-CALENDAR-COLOR:${o.color}`] : []),
  ];
  for (const e of o.events) {
    lines.push("BEGIN:VEVENT", `UID:${e.uid}`, `DTSTAMP:${stamp(o.now)}`, `LAST-MODIFIED:${stamp(e.updated)}`);
    if (e.startMs != null) {
      lines.push(`DTSTART:${stamp(e.startMs)}`, `DTEND:${stamp(e.startMs + Math.max(e.minutes, 15) * 60_000)}`);
    } else {
      lines.push(`DTSTART;VALUE=DATE:${day(e.date)}`, `DTEND;VALUE=DATE:${day(nextDay(e.date))}`);
    }
    lines.push(`SUMMARY:${escapeText(e.title)}`);
    if (e.description) lines.push(`DESCRIPTION:${escapeText(e.description)}`);
    lines.push("TRANSP:TRANSPARENT", "END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}
