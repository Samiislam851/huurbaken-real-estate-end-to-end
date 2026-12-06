import type { Role } from "./roles";

// Route-level access rules, enforced in src/proxy.ts. Paths are locale-free
// ("/account" covers /en/account, /nl/account and everything below them).
// `roles` omitted = any signed-in user. Add role-specific areas here once roles exist, e.g.
//   { path: "/admin", roles: ["ADMIN"] },
export const protectedRoutes: { path: string; roles?: readonly Role[] }[] = [{ path: "/account" }, { path: "/sell-your-property" }];

// Signed-in users are sent to their account instead of seeing these.
export const guestOnlyRoutes = ["/login", "/register"];

// Where users land after signing in when no safe callback URL was given.
export const afterLoginPath = "/account";

const matches = (path: string, base: string) => path === base || path.startsWith(`${base}/`);

export const findProtectedRoute = (path: string) => protectedRoutes.find((r) => matches(path, r.path));
export const isGuestOnlyRoute = (path: string) => guestOnlyRoutes.some((r) => matches(path, r));

/** Only same-site relative paths are allowed as post-login redirects (prevents open redirects). */
export const safeCallbackUrl = (value: string | null | undefined, fallback: string) =>
  value && value.startsWith("/") && !value.startsWith("//") && !value.startsWith("/\\") ? value : fallback;
