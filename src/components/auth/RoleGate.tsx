"use client";

import type { ReactNode } from "react";
import type { Role } from "@/lib/auth/roles";
import { useCurrentUser } from "@/lib/auth/use-current-user";

interface RoleGateProps {
  /** Roles that may see the children. Omit for "any signed-in user". */
  allow?: readonly Role[];
  children: ReactNode;
  /** Rendered when the visitor is signed out or lacks the role. */
  fallback?: ReactNode;
}

// Shows or hides UI by role, e.g. <RoleGate allow={["ADMIN"]}><AdminLink /></RoleGate>.
// This only controls what is displayed — protect the data itself with the proxy route
// rules (src/lib/auth/access.ts) and requireUser() in API routes.
const RoleGate = ({ allow, children, fallback = null }: RoleGateProps) => {
  const { status, hasRole } = useCurrentUser();
  if (status !== "authenticated" || !hasRole(allow)) return <>{fallback}</>;
  return <>{children}</>;
};

export default RoleGate;
