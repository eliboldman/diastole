import assert from "node:assert/strict";
import { buildCalendar, duration, escapeText, eventTitle, fold, isFeedFile, stamp } from "./ics.ts";

// Titles carry the status, since calendar apps show only titles.
assert.equal(eventTitle({ sport: "bike", title: "Sweet spot 3 × 12", minutes: 75, status: "upcoming" }), "Bike · Sweet spot 3 × 12 · 75 min");
assert.equal(eventTitle({ sport: "run", title: "Easy", minutes: 40, status: "done" }), "✓ Run · Easy · 40 min");
assert.equal(eventTitle({ sport: "run", title: "Easy", minutes: 40, status: "short" }), "✓ Run · Easy · 40 min");
assert.equal(eventTitle({ sport: "run", title: "Easy", minutes: 40, status: "missed" }), "Missed: Run · Easy · 40 min");
assert.equal(eventTitle({ sport: "swim", title: "Aerobic", minutes: null, status: "today", optional: true }), "Swim · Aerobic (optional)");
assert.equal(eventTitle({ sport: "swim", title: "Aerobic", minutes: 40, status: "skipped", optional: true }), "Skipped: Swim · Aerobic · 40 min");
assert.equal(eventTitle({ sport: "yoga", title: "Flow", minutes: 30, status: "upcoming" }), "Yoga · Flow · 30 min");

assert.equal(eventTitle({ sport: "bike", title: "Easy ride 60 min", minutes: 60, status: "done" }), "✓ Bike · Easy ride 60 min");
assert.equal(duration(75), "75 min");
assert.equal(duration(90), "1 h 30 min");
assert.equal(duration(120), "2 h");

assert.equal(escapeText("a, b; c\\d\ne"), "a\\, b\\; c\\\\d\\ne");
assert.equal(stamp(Date.UTC(2026, 11, 21, 15, 57, 27, 400)), "20261221T155727Z");

// Folding: no line over 75 octets, multi-byte characters kept whole, unfolds to the original.
const long = "DESCRIPTION:" + "3 × 12 min @ 245–255 W · ".repeat(8);
const folded = fold(long);
for (const l of folded.split("\r\n")) assert.ok(new TextEncoder().encode(l).length <= 75, l);
assert.equal(folded.replace(/\r\n /g, ""), long);
assert.equal(fold("SHORT:ok"), "SHORT:ok");

assert.ok(isFeedFile("bike") && isFeedFile("all") && !isFeedFile("yoga"));

const ics = buildCalendar({
  name: "Diastole · Bike",
  color: "#FCD34D",
  now: Date.UTC(2026, 11, 21, 12),
  events: [
    { uid: "a@diastole.app", date: "2026-12-21", startMs: Date.UTC(2026, 11, 21, 23, 30), minutes: 75, title: "Bike · Sweet spot", description: "Warm-up 10:00\n3 × 12:00 245–255 W", updated: Date.UTC(2026, 11, 20) },
    { uid: "b@diastole.app", date: "2026-12-31", minutes: 60, title: "Run, easy", description: "", updated: Date.UTC(2026, 11, 20) },
  ],
});
assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\nVERSION:2.0\r\n"));
assert.ok(ics.endsWith("END:VCALENDAR\r\n"));
assert.ok(ics.includes("DTSTART:20261221T233000Z\r\nDTEND:20261222T004500Z"));
assert.ok(ics.includes("DTSTART;VALUE=DATE:20261231\r\nDTEND;VALUE=DATE:20270101"), "all-day ends the next day, across the year");
assert.ok(ics.includes("SUMMARY:Run\\, easy"));
assert.ok(ics.includes("DESCRIPTION:Warm-up 10:00\\n3 × 12:00 245–255 W"));
assert.ok(ics.includes("X-APPLE-CALENDAR-COLOR:#FCD34D"));
assert.equal((ics.match(/BEGIN:VEVENT/g) ?? []).length, 2);
assert.ok(!/[^\r]\n/.test(ics), "every line ends in CRLF");

console.log("ics tests passed");
