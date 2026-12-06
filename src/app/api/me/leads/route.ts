import { NextResponse } from "next/server";
import { authenticate } from "@/server/auth/api-auth";
import { listOwnLeads } from "@/server/leads";

// GET /api/me/leads — the signed-in owner's own submissions, newest first.
export async function GET(request: Request) {
  const auth = await authenticate(request, ["lead.read.own"]);
  if (!auth.ok) return auth.response;
  return NextResponse.json(await listOwnLeads(auth.user.id), { headers: { "Cache-Control": "no-store" } });
}
