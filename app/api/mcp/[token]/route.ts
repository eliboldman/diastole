import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";

import { hash } from "@/lib/devices/auth";
import { buildServer, type McpCoach } from "@/lib/mcp/server";
import { createAdminClient } from "@/lib/supabase/server";

// The Diastole connector for Claude: add https://diastole.app/api/mcp/<token> as a custom connector.
// The token (made by scripts/mcp-token.mjs) is the only credential; only its sha256 is stored.
// Stateless Streamable HTTP: every request builds a fresh server.

export const maxDuration = 60;

async function coachFor(token: string): Promise<McpCoach | null> {
  if (!/^[A-Za-z0-9_-]{32,100}$/.test(token)) return null;
  const admin = createAdminClient();
  const { data: t } = await admin.from("mcp_tokens").select("id, coach_id, revoked_at").eq("token_hash", hash(token)).maybeSingle();
  if (!t || t.revoked_at) return null;
  const { data: p } = await admin.from("profiles").select("id, full_name, role").eq("id", t.coach_id).maybeSingle();
  if (!p || p.role !== "coach") return null;
  await admin.from("mcp_tokens").update({ last_used_at: new Date().toISOString() }).eq("id", t.id);
  return { id: p.id, full_name: p.full_name };
}

async function handle(request: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  const coach = await coachFor(token);
  if (!coach) return new Response("Not found", { status: 404 });
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  const server = buildServer(coach);
  await server.connect(transport);
  return transport.handleRequest(request);
}

export { handle as GET, handle as POST, handle as DELETE };
