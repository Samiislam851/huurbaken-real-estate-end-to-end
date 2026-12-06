import { NextResponse } from "next/server";
import { leadNoteSchema } from "@/lib/admin/schemas";
import { authenticate } from "@/server/auth/api-auth";
import { adminErrorResponse } from "@/server/admin/errors";
import { addLeadNote } from "@/server/admin/leads";

// POST /api/admin/leads/:id/notes — add an internal note.
export async function POST(request: Request, ctx: RouteContext<"/api/admin/leads/[id]/notes">) {
  const auth = await authenticate(request, ["lead.note.create"]);
  if (!auth.ok) return auth.response;

  const parsed = leadNoteSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_input" }, { status: 400 });

  try {
    await addLeadNote(auth.user, (await ctx.params).id, parsed.data.body);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
