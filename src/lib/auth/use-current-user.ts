"use client";

import { useSession } from "next-auth/react";
import { hasRole, type Role } from "./roles";

/**
 * The signed-in user on the client.
 *   const { user, status, hasRole } = useCurrentUser();
 *   if (hasRole(["ADMIN"])) ...
 * `status` is "loading" until the session has been fetched.
 */
export function useCurrentUser() {
  const { data, status } = useSession();
  const user = data?.user ?? null;
  return {
    user,
    status,
    isAuthenticated: status === "authenticated",
    hasRole: (allowed?: readonly Role[]) => hasRole(user?.role, allowed),
  };
}
