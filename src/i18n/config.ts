// Shared by the proxy, server components and client components.
// Keep it free of server-only imports.

export const locales = ["en", "nl"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

// Remembers the visitor's explicit choice from the language switch.
export const localeCookie = "NEXT_LOCALE";

export const localeLabels: Record<Locale, { short: string; name: string }> = {
  en: { short: "EN", name: "English" },
  nl: { short: "NL", name: "Nederlands" },
};

export const hasLocale = (value: string | undefined): value is Locale =>
  !!value && (locales as readonly string[]).includes(value);

/** Prefix a site path ("/", "/#contact", "/login") with the locale. */
export const localizePath = (locale: Locale, path: string) => {
  if (path === "/" || path === "") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
};

/** Swap the locale segment of a pathname, e.g. "/en/login" -> "/nl/login". */
export const switchLocalePath = (pathname: string, locale: Locale) => {
  const segments = pathname.split("/");
  if (hasLocale(segments[1])) {
    segments[1] = locale;
    return segments.join("/");
  }
  return localizePath(locale, pathname);
};
