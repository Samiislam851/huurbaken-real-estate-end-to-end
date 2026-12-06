import type { Metadata } from "next";
import { Saira_Semi_Condensed } from "next/font/google";
import "../globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll/SmoothScroll";
import AuthProvider from "@/components/auth/AuthProvider";
import { locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/server/i18n";
import { alternatesFor, siteUrl } from "@/server/seo";

const saira = Saira_Semi_Condensed({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-saira",
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    metadataBase: new URL(siteUrl),
    alternates: alternatesFor(locale, "/"),
    // Files live in /public. See the "Brand identity" section of the README.
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  // Any first segment other than "en" / "nl" ends here with a 404.
  const locale = await getLocale();

  return (
    <html lang={locale} data-theme="light" className={saira.variable}>
      <body>
        <SmoothScroll>
          {/* Header and footer live in (site)/layout.tsx; (auth) pages are full-screen. */}
          <div id="top" className="font-Saira">
            <AuthProvider>{children}</AuthProvider>
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
