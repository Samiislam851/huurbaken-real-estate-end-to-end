import "server-only";
import { NextResponse } from "next/server";
import { canAny, type Permission } from "@/lib/auth/permissions";
import { verifyAccessToken } from "./tokens";
import { findActiveUser, type PublicUser } from "./user-store";

type ApiAuth = { ok: true; user: PublicUser } | { ok: false; response: NextResponse };

const deny = (status: 401 | 403) =>
  NextResponse.json(
    { error: status === 401 ? "invalid_token" : "forbidden" },
    { status, headers: status === 401 ? { "WWW-Authenticate": 'Bearer error="invalid_token"' } : undefined },
  );

/**
 * Checks the "Authorization: Bearer <access token>" header of an API request, then re-reads the
 * user from the database so blocks and role/permission changes apply immediately:
 *   const auth = await authenticate(request, ["user.manage"]);
 *   if (!auth.ok) return auth.response;
 * `required` = the user needs at least one of these permissions (omit for any signed-in user).
 * 401 = missing/expired/invalid token or blocked account (the client refreshes and retries), 403 = not allowed.
 */
export async function authenticate(request: Request, required: readonly Permission[] = []): Promise<ApiAuth> {
  const header = request.headers.get("authorization");
  const claims = header?.startsWith("Bearer ") ? await verifyAccessToken(header.slice(7)) : null;
  const user = claims ? await findActiveUser(claims.id) : null;

  if (!user) return { ok: false, response: deny(401) };
  if (!canAny(user.permissions, required)) return { ok: false, response: deny(403) };
  return { ok: true, user };
}
