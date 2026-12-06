import { NextResponse } from "next/server";
import { createStaffSchema } from "@/lib/admin/schemas";
import { authenticate } from "@/server/auth/api-auth";
import { adminErrorResponse } from "@/server/admin/errors";
import { createStaff } from "@/server/admin/users";

// POST /api/admin/users — create a staff/admin account (user.manage only).
export async function POST(request: Request) {
  const auth = await authenticate(request, ["user.manage"]);
  if (!auth.ok) return auth.response;

  const parsed = createStaffSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_input" }, { status: 400 });

  try {
    const user = await createStaff(parsed.data);
    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
