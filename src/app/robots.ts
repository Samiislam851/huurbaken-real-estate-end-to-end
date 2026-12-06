import type { MetadataRoute } from "next";
import { siteUrl } from "@/server/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Private areas (planned): owner account pages, the admin area and the API.
      disallow: ["/api/", "/en/account/", "/nl/account/", "/en/admin/", "/nl/admin/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
