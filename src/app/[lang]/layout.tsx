import type { Metadata } from "next";
import { Saira_Semi_Condensed } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll/SmoothScroll";
import { locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { alternatesFor, siteUrl } from "@/lib/seo";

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
    icons: {
      icon: { url: "/assets/images/logo.svg", type: "image/svg+xml" },
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  // Any first segment other than "en" / "nl" ends here with a 404.
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <html lang={locale} data-theme="light" className={saira.variable}>
      <body>
        <SmoothScroll>
          <div id="top" className="font-Saira">
            <Navbar locale={locale} dict={dict.nav} hours={dict.contact.hours} />
            {children}
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
