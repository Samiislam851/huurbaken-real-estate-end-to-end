"use client";

import { useSession } from "next-auth/react";
import { can, type Permission } from "./permissions";
import { hasRole, type Role } from "./roles";

/**
 * The signed-in user on the client.
 *   const { user, status, hasRole } = useCurrentUser();
 *   if (hasRole(["ADMIN"])) ...
 * `status` is "loading" until the session has been fetched.
 */
export function useCurrentUser() {
  const session = useSession();
  // A session whose refresh token failed is about to be signed out: treat it as signed out now.
  const expired = session.data?.error === "RefreshTokenError";
  const status = expired ? "unauthenticated" : session.status;
  const user = expired ? null : (session.data?.user ?? null);
  return {
    user,
    status,
    isAuthenticated: status === "authenticated",
    hasRole: (allowed?: readonly Role[]) => hasRole(user?.role, allowed),
    /** For showing/hiding UI only — the server re-checks every action. */
    can: (permission: Permission) => can(user?.permissions, permission),
  };
}
