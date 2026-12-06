import { NextResponse } from "next/server";
import { updateUserSchema } from "@/lib/admin/schemas";
import { authenticate } from "@/server/auth/api-auth";
import { adminErrorResponse } from "@/server/admin/errors";
import { updateUser } from "@/server/admin/users";

// PATCH /api/admin/users/:id — change role and/or block/unblock (user.manage only).
export async function PATCH(request: Request, ctx: RouteContext<"/api/admin/users/[id]">) {
  const auth = await authenticate(request, ["user.manage"]);
  if (!auth.ok) return auth.response;

  const parsed = updateUserSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_input" }, { status: 400 });

  try {
    await updateUser(auth.user, (await ctx.params).id, parsed.data);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
