import "server-only";
import { NextResponse } from "next/server";
import { hasRole, type Role } from "@/lib/auth/roles";
import { verifyAccessToken } from "./tokens";

type ApiAuth = { ok: true; user: { id: string; role: Role } } | { ok: false; response: NextResponse };

/**
 * Checks the "Authorization: Bearer <access token>" header of an API request:
 *   const auth = await authenticate(request, ["ADMIN"]);
 *   if (!auth.ok) return auth.response;
 * 401 = missing/expired/invalid token (the client refreshes and retries), 403 = wrong role.
 */
export async function authenticate(request: Request, roles?: readonly Role[]): Promise<ApiAuth> {
  const header = request.headers.get("authorization");
  const token = header?.startsWith("Bearer ") ? header.slice(7) : null;
  const user = token ? await verifyAccessToken(token) : null;

  if (!user) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "invalid_token" },
        { status: 401, headers: { "WWW-Authenticate": 'Bearer error="invalid_token"' } },
      ),
    };
  }
  if (!hasRole(user.role, roles)) {
    return { ok: false, response: NextResponse.json({ error: "forbidden" }, { status: 403 }) };
  }
  return { ok: true, user };
}
