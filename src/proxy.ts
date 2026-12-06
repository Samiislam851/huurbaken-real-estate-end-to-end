import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { defaultLocale, hasLocale, localeCookie, locales, type Locale } from "@/i18n/config";
import { findProtectedRoute, homePathFor, isGuestOnlyRoute, safeCallbackUrl } from "@/lib/auth/access";
import { canAny } from "@/lib/auth/permissions";
import { hasRole } from "@/lib/auth/roles";

// Pick the best supported locale from an Accept-Language header,
// e.g. "nl-NL,nl;q=0.9,en;q=0.8" -> "nl".
function fromAcceptLanguage(header: string | null): Locale | undefined {
  if (!header) return undefined;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q.trim().slice(2)) : 1 };
    })
    .filter((entry) => entry.lang && entry.q > 0)
    .sort((a, b) => b.q - a.q);
  return ranked.map((entry) => entry.lang).find((lang) => hasLocale(lang)) as Locale | undefined;
}

// Route guard: login required for protected routes (and the right role, when a rule lists roles);
// signed-in users skip the login/register pages. Rules live in src/lib/auth/access.ts.
// This is a fast first check — API routes must still verify with requireUser() themselves.
async function guard(request: NextRequest, locale: Locale) {
  const { pathname, search } = request.nextUrl;
  const path = pathname.slice(locale.length + 1) || "/";
  const rule = findProtectedRoute(path);
  const guestOnly = isGuestOnlyRoute(path);
  if (!rule && !guestOnly) return;

  const jwt = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  // A session whose refresh token failed counts as signed out.
  const token = jwt && !jwt.error ? jwt : null;
  const redirectTo = (target: string) => NextResponse.redirect(new URL(target, request.url));

  if (rule && !token) {
    const login = new URL(`/${locale}/login`, request.url);
    login.searchParams.set("callbackUrl", pathname + search);
    return NextResponse.redirect(login);
  }
  if (rule && (!hasRole(token?.role, rule.roles) || !canAny(token?.permissions, rule.permissions ?? []))) {
    // Signed in but not allowed here: send them to their own start page.
    return redirectTo(`/${locale}${homePathFor(token?.permissions)}`);
  }
  // Keep ?callbackUrl= so a refresh of /login right after signing in still lands on the page that required login.
  if (guestOnly && token) return redirectTo(safeCallbackUrl(request.nextUrl.searchParams.get("callbackUrl"), `/${locale}${homePathFor(token?.permissions)}`));
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const current = locales.find((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`));
  if (current) return guard(request, current);

  // An explicit choice from the language switch wins over the browser setting.
  const saved = request.cookies.get(localeCookie)?.value;
  const locale = hasLocale(saved)
    ? saved
    : (fromAcceptLanguage(request.headers.get("accept-language")) ?? defaultLocale);

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, API routes and anything that looks like a file (images, favicon, ...).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
