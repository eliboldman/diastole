import type { Metadata } from "next";

import AthleteShell from "@/components/AthleteShell";
import CopyLink from "@/components/CopyLink";
import BackLink from "@/components/layout/BackLink";
import { makeCalendarLinks, removeCalendarLinks } from "@/lib/ics/actions";
import { FEED_SPORTS, SPORT_COLOR, SPORT_LABEL } from "@/lib/ics/ics";
import { createClient, requireUser } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Calendar links · Diastole" };

const ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://diastole.app").replace(/\/$/, "");

export default async function CalendarLinksPage() {
  const me = await requireUser();
  const supabase = await createClient();
  const { data: feed } = await supabase.from("calendar_feeds").select("token, last_fetched_at").eq("athlete_id", me.id).maybeSingle();
  const url = (file: string) => `${ORIGIN}/api/calendar/${feed?.token}/${file}.ics`;
  const webcal = (file: string) => url(file).replace(/^https?:/, "webcal:");

  return (
    <AthleteShell isCoach={me.role === "coach"}>
      <BackLink href="/connect" label="Connections" />
      <h1 className="mt-2 text-3xl font-medium tracking-tight">Calendar links</h1>
      <p className="mt-2 max-w-xl text-white/60">
        See your training plan in Skylight, Google Calendar, Apple Calendar or Outlook. Sessions show up on their day with the
        targets inside, and finished ones get a ✓. Changes from your coach follow on their own, usually within a few hours.
      </p>

      {!feed ? (
        <form action={makeCalendarLinks} className="mt-8">
          <button className="min-h-12 rounded-2xl bg-emerald-300 px-6 font-medium text-emerald-950 hover:bg-emerald-200">Make my calendar links</button>
        </form>
      ) : (
        <div className="mt-8 grid max-w-2xl gap-8">
          <section className="grid gap-3">
            <h2 className="text-sm font-medium text-white/70">One link per sport</h2>
            <p className="text-sm text-white/50">
              Add each one as its own calendar so every sport gets its own color. On a Skylight each link becomes a profile: name it
              after the sport and pick its color.
            </p>
            {FEED_SPORTS.map((s) => (
              <div key={s} className="grid gap-2 rounded-[20px] border border-white/10 bg-white/[0.04] p-4">
                <span className="flex items-center gap-2 font-medium">
                  <span aria-hidden className="h-3 w-3 rounded-full" style={{ background: SPORT_COLOR[s] }} />
                  {SPORT_LABEL[s]}
                </span>
                <CopyLink url={url(s)} label={SPORT_LABEL[s]} />
              </div>
            ))}
          </section>

          <section className="grid gap-3">
            <h2 className="text-sm font-medium text-white/70">Everything in one calendar</h2>
            <div className="grid gap-2 rounded-[20px] border border-white/10 bg-white/[0.04] p-4">
              <CopyLink url={url("all")} label="All sessions" />
              <div className="flex flex-wrap gap-2 text-sm">
                <a href={`https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcal("all"))}`} target="_blank" rel="noreferrer" className="flex min-h-11 items-center rounded-xl border border-white/15 px-4 hover:bg-white/[0.06]">
                  Add to Google Calendar
                </a>
                <a href={webcal("all")} className="flex min-h-11 items-center rounded-xl border border-white/15 px-4 hover:bg-white/[0.06]">
                  Add to Apple Calendar
                </a>
              </div>
            </div>
          </section>

          <section className="grid gap-2 rounded-[20px] border border-white/10 bg-white/[0.04] p-5">
            <h2 className="font-medium">On a Skylight</h2>
            <ol className="list-decimal space-y-1 pl-5 text-sm text-white/65">
              <li>Copy a sport&apos;s link above.</li>
              <li>In the Skylight app, open My Skylight, then Sync Calendars, then Sync new calendar, then Calendar URL.</li>
              <li>Paste the link and tap Sync Calendar URL. Sessions appear in a few minutes.</li>
              <li>Rename the new profile (it&apos;s named after a color code) to the sport, and set its color.</li>
              <li>Repeat for each sport you train.</li>
            </ol>
          </section>

          <section className="grid gap-3 text-sm text-white/45">
            <p>
              Anyone with these links can see your plan, so share them only with your own calendars.
              {feed.last_fetched_at ? ` A calendar last checked them ${new Date(feed.last_fetched_at).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: me.timezone })}.` : ""}
            </p>
            <div className="flex flex-wrap gap-4">
              <form action={makeCalendarLinks}>
                <button className="min-h-11 text-white/60 hover:text-white/80">Make new links (old ones stop working)</button>
              </form>
              <form action={removeCalendarLinks}>
                <button className="min-h-11 text-white/60 hover:text-white/80">Turn calendar links off</button>
              </form>
            </div>
          </section>
        </div>
      )}
    </AthleteShell>
  );
}
