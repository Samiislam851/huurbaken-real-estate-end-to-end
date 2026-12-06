import { NextResponse } from "next/server";
import { authenticate } from "@/server/auth/api-auth";
import { getLead } from "@/server/admin/leads";
import { createDownloadUrl } from "@/server/storage";

// GET /api/admin/leads/:id/files/:fileId → { url } — a download link valid for 60 seconds.
// Same access as the lead itself: getLead() applies scope(), so staff only reach their assigned leads.
export async function GET(request: Request, ctx: RouteContext<"/api/admin/leads/[id]/files/[fileId]">) {
  const auth = await authenticate(request, ["lead.read.all", "lead.read.assigned"]);
  if (!auth.ok) return auth.response;

  const { id, fileId } = await ctx.params;
  const file = (await getLead(auth.user, id))?.files.find((f) => f.id === fileId);
  if (!file) return NextResponse.json({ error: "not_found" }, { status: 404 });

  return NextResponse.json({ url: await createDownloadUrl(file.storageKey, file.fileName) });
}
