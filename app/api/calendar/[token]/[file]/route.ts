import { buildFeed, feedOwner } from "@/lib/ics/feed";
import { isFeedFile } from "@/lib/ics/ics";

// An athlete's training plan as a calendar subscription: /api/calendar/<token>/<all|swim|bike|run|strength>.ics.
// The secret token in the path is the only credential (calendar apps can't sign in).

export async function GET(_request: Request, ctx: { params: Promise<{ token: string; file: string }> }) {
  const { token, file } = await ctx.params;
  const name = /^([a-z]+)\.ics$/.exec(file)?.[1] ?? "";
  if (!isFeedFile(name)) return new Response("Not found", { status: 404 });
  const athleteId = await feedOwner(token);
  if (!athleteId) return new Response("Not found", { status: 404 });
  const body = await buildFeed(athleteId, name);
  return new Response(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `inline; filename="diastole-${name}.ics"`,
      "Cache-Control": "private, max-age=900",
    },
  });
}
