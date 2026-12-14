// Makes a token for the Claude connector and prints the connector URL. Only its sha256 is stored.
// Usage: node --env-file=.env.local scripts/mcp-token.mjs [label]
import { createHash, randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const { data: coach, error } = await admin.from("profiles").select("id, full_name").eq("role", "coach").eq("email", "eliboldman36@gmail.com").single();
if (error) throw error;
const token = randomBytes(32).toString("base64url");
const { error: e2 } = await admin.from("mcp_tokens").insert({ coach_id: coach.id, token_hash: createHash("sha256").update(token).digest("hex"), label: process.argv[2] ?? "Claude" });
if (e2) throw e2;
console.log(`${process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://diastole.app"}/api/mcp/${token}`);
