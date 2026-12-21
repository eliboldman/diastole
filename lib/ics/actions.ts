"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";

import { createAdminClient, requireUser } from "@/lib/supabase/server";

/** Makes the athlete's calendar links, or new ones: the old links stop working. */
export async function makeCalendarLinks() {
  const me = await requireUser();
  const token = randomBytes(32).toString("base64url");
  const { error } = await createAdminClient()
    .from("calendar_feeds")
    .upsert({ athlete_id: me.id, token, created_at: new Date().toISOString(), last_fetched_at: null }, { onConflict: "athlete_id" });
  if (error) throw new Error("Couldn't make calendar links");
  revalidatePath("/me/calendar");
}

/** Turns the calendar links off. */
export async function removeCalendarLinks() {
  const me = await requireUser();
  await createAdminClient().from("calendar_feeds").delete().eq("athlete_id", me.id);
  revalidatePath("/me/calendar");
}
