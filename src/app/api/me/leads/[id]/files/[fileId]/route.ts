import { NextResponse } from "next/server";
import { authenticate } from "@/server/auth/api-auth";
import { findOwnFileKey } from "@/server/leads";
import { createDownloadUrl } from "@/server/storage";

// GET /api/me/leads/:id/files/:fileId → { url } — a download link valid for 60 seconds,
// only for a file on one of the owner's own leads.
export async function GET(request: Request, ctx: RouteContext<"/api/me/leads/[id]/files/[fileId]">) {
  const auth = await authenticate(request, ["lead.read.own"]);
  if (!auth.ok) return auth.response;

  const { id, fileId } = await ctx.params;
  const file = await findOwnFileKey(auth.user.id, id, fileId);
  if (!file) return NextResponse.json({ error: "not_found" }, { status: 404 });

  return NextResponse.json({ url: await createDownloadUrl(file.storageKey, file.fileName) }, { headers: { "Cache-Control": "no-store" } });
}
