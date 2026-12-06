import { NextResponse } from "next/server";
import { authenticate } from "@/server/auth/api-auth";
import { getOwnLead } from "@/server/leads";

// GET /api/me/leads/:id — one of the owner's own submissions (read-only). Another owner's lead is a 404.
export async function GET(request: Request, ctx: RouteContext<"/api/me/leads/[id]">) {
  const auth = await authenticate(request, ["lead.read.own"]);
  if (!auth.ok) return auth.response;

  const lead = await getOwnLead(auth.user.id, (await ctx.params).id);
  if (!lead) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json(lead, { headers: { "Cache-Control": "no-store" } });
}
