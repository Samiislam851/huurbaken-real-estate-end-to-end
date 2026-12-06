// Shared by the proxy, server code and client components — keep it free of server-only imports.

// PLACEHOLDER: the real roles will be defined later. Add them here (e.g. "OWNER", "STAFF", "ADMIN");
// everything else — types, the session, route rules, <RoleGate> — picks them up from this list.
export const ROLES = ["USER"] as const;
export type Role = (typeof ROLES)[number];

/** Role given to every newly registered account. Never taken from the request. */
export const DEFAULT_ROLE: Role = "USER";

export const isRole = (value: unknown): value is Role =>
  typeof value === "string" && (ROLES as readonly string[]).includes(value);

/** True when `role` is one of `allowed`. An empty / missing `allowed` means "any signed-in user". */
export const hasRole = (role: string | null | undefined, allowed?: readonly Role[]) => {
  if (!isRole(role)) return false;
  return !allowed || allowed.length === 0 || allowed.includes(role);
};
