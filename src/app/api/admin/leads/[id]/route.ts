import { NextResponse } from "next/server";
import { updateLeadSchema } from "@/lib/admin/schemas";
import { authenticate } from "@/server/auth/api-auth";
import { adminErrorResponse } from "@/server/admin/errors";
import { updateLead } from "@/server/admin/leads";

// PATCH /api/admin/leads/:id — change status and/or assignee.
// Coarse gate here; updateLead() checks lead.update.* / lead.assign per change.
export async function PATCH(request: Request, ctx: RouteContext<"/api/admin/leads/[id]">) {
  const auth = await authenticate(request, ["lead.update.all", "lead.update.assigned", "lead.assign"]);
  if (!auth.ok) return auth.response;

  const parsed = updateLeadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_input" }, { status: 400 });

  try {
    await updateLead(auth.user, (await ctx.params).id, parsed.data);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
