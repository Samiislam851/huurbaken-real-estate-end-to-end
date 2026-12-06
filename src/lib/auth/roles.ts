// Shared by the proxy, server code and client components — keep it free of server-only imports.

// Must match the role keys in the database (created by the init migration).
export const ROLES = ["OWNER", "STAFF", "ADMIN"] as const;
export type Role = (typeof ROLES)[number];

/** Role given to every newly registered account. Never taken from the request. */
export const DEFAULT_ROLE: Role = "OWNER";

export const isRole = (value: unknown): value is Role =>
  typeof value === "string" && (ROLES as readonly string[]).includes(value);

/** True when `role` is one of `allowed`. An empty / missing `allowed` means "any signed-in user". */
export const hasRole = (role: string | null | undefined, allowed?: readonly Role[]) => {
  if (!isRole(role)) return false;
  return !allowed || allowed.length === 0 || allowed.includes(role);
};
