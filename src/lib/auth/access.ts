import { ADMIN_AREA, canAny, type Permission } from "./permissions";
import type { Role } from "./roles";

// Route-level access rules, enforced in src/proxy.ts. Paths are locale-free
// ("/account" covers /en/account, /nl/account and everything below them).
// The first matching rule wins, so list more specific paths first.
// `permissions` = the user needs at least one of them; omitted = any signed-in user.
// This is the fast first check: admin pages and API routes re-check against the database.
export interface RouteRule {
  path: string;
  roles?: readonly Role[];
  permissions?: readonly Permission[];
}

export const protectedRoutes: RouteRule[] = [
  { path: "/admin/users", permissions: ["user.manage"] },
  { path: "/admin", permissions: ADMIN_AREA },
  { path: "/account" },
  { path: "/sell-your-property" },
];

// Signed-in users are sent to their account instead of seeing these.
export const guestOnlyRoutes = ["/login", "/register"];

// Where users land after signing in when no safe callback URL was given.
export const afterLoginPath = "/account";
export const adminPath = "/admin";

/** Staff and admins start in the admin area, owners in their account. */
export const homePathFor = (permissions: readonly string[] | null | undefined) =>
  canAny(permissions, ADMIN_AREA) ? adminPath : afterLoginPath;

const matches = (path: string, base: string) => path === base || path.startsWith(`${base}/`);

export const findProtectedRoute = (path: string) => protectedRoutes.find((r) => matches(path, r.path));
export const isGuestOnlyRoute = (path: string) => guestOnlyRoutes.some((r) => matches(path, r));

/** Only same-site relative paths are allowed as post-login redirects (prevents open redirects). */
export const safeCallbackUrl = (value: string | null | undefined, fallback: string) =>
  value && value.startsWith("/") && !value.startsWith("//") && !value.startsWith("/\\") ? value : fallback;
