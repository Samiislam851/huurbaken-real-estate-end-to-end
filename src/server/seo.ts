import "server-only";
import type { Metadata } from "next";
import { defaultLocale, localizePath, locales, type Locale } from "@/i18n/config";

// Absolute base URL for canonical links, hreflang alternates and the sitemap.
// Set APP_URL in production (e.g. https://huurbaken.com); on Vercel the production
// domain is used automatically when APP_URL is missing.
export const siteUrl = (
  process.env.APP_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

// Every public, indexable page (locale-free). Add new pages here so they reach the sitemap.
export const publicPages = ["/", "/eligibility", "/faq", "/privacy"] as const;

/** Canonical URL plus en / nl / x-default alternates for a locale-free path. */
export const alternatesFor = (locale: Locale, path: string): Metadata["alternates"] => ({
  canonical: localizePath(locale, path),
  languages: {
    ...Object.fromEntries(locales.map((l) => [l, localizePath(l, path)])),
    "x-default": localizePath(defaultLocale, path),
  },
});
