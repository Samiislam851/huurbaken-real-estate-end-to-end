// Server-only: dictionaries + current locale (`next/root-params` also fails the build in Client Components).
import "server-only";
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary-type";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("@/i18n/dictionaries/en").then((m) => m.default),
  nl: () => import("@/i18n/dictionaries/nl").then((m) => m.default),
};

/** The locale of the current route (the `[lang]` segment). */
export const getLocale = async (): Promise<Locale> => {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  return locale;
};

export const getDictionary = async (locale?: Locale): Promise<Dictionary> =>
  dictionaries[locale ?? (await getLocale())]();
