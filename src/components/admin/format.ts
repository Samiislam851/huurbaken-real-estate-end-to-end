import type { Locale } from "@/i18n/config";

// Formatting helpers shared by admin server and client components.

const intlLocale = (locale: Locale) => (locale === "nl" ? "nl-NL" : "en-GB");

/** Replaces {name} placeholders: fmt("Page {page}", { page: 2 }). */
export const fmt = (text: string, vars: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ""));

export const formatDate = (locale: Locale, date: Date | string, withTime = false) =>
  new Intl.DateTimeFormat(intlLocale(locale), {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(new Date(date));

export const formatMoney = (locale: Locale, value: number | string | { toString(): string }) =>
  new Intl.NumberFormat(intlLocale(locale), { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(
    Number(value.toString()),
  );

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
