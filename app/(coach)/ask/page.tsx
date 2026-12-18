import { redirect } from "next/navigation";

// Ask Diastole was replaced by Spotter (2026-12-18). Old links and bookmarks land there.
export default function AskPage() {
  redirect("/spotter");
}
