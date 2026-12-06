import "server-only";
import { getServerSession } from "next-auth";
import { authOptions } from "./options";
import { hasRole, type Role } from "@/lib/auth/roles";

// Server-side helpers for route handlers, server actions and server components.
// Always re-check access here: hiding a button in the UI is not authorization.

export const getSession = () => getServerSession(authOptions);

/** The signed-in user, or null. */
export async function getCurrentUser() {
  return (await getSession())?.user ?? null;
}

type Guard =
  | { ok: true; user: NonNullable<Awaited<ReturnType<typeof getCurrentUser>>> }
  | { ok: false; status: 401 | 403 };

/**
 * Checks the session (and optionally the role) for an API route:
 *   const guard = await requireUser(["ADMIN"]);
 *   if (!guard.ok) return new Response(null, { status: guard.status });
 */
export async function requireUser(roles?: readonly Role[]): Promise<Guard> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, status: 401 };
  if (!hasRole(user.role, roles)) return { ok: false, status: 403 };
  return { ok: true, user };
}
