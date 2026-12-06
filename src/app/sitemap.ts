import type { MetadataRoute } from "next";
import { localizePath, locales } from "@/i18n/config";
import { publicPages, siteUrl } from "@/server/seo";

// One entry per page and language, each listing all language versions (hreflang).
// No `lastModified`: with Cache Components a timestamp would make this route dynamic.
export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}${localizePath(locale, path)}`,
      changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 1 : 0.6,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}${localizePath(l, path)}`])),
      },
    })),
  );
}
