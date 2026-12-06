// Server-only helpers: `next/root-params` fails the build if imported from a Client Component.
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import type { Dictionary } from "./dictionary-type";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  nl: () => import("./dictionaries/nl").then((m) => m.default),
};

/** The locale of the current route (the `[lang]` segment). */
export const getLocale = async (): Promise<Locale> => {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  return locale;
};

export const getDictionary = async (locale?: Locale): Promise<Dictionary> =>
  dictionaries[locale ?? (await getLocale())]();
