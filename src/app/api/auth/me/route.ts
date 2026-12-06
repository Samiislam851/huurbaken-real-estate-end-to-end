import { NextResponse } from "next/server";
import { authenticate } from "@/server/auth/api-auth";
import { findActiveUser } from "@/server/auth/user-store";

// GET /api/auth/me — the signed-in user, fresh from the database. Requires a valid access token.
export async function GET(request: Request) {
  const auth = await authenticate(request);
  if (!auth.ok) return auth.response;

  const user = await findActiveUser(auth.user.id);
  if (!user) return NextResponse.json({ error: "invalid_token" }, { status: 401 });
  return NextResponse.json(user, { headers: { "Cache-Control": "no-store" } });
}
