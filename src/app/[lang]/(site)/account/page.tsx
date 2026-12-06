import type { Metadata } from "next";
import AccountOverview from "@/components/auth/AccountOverview";
import PageHeader from "@/components/layout/PageHeader/PageHeader";
import { localizePath } from "@/i18n/config";
import { myPropertiesHref } from "@/lib/site";
import { getDictionary, getLocale } from "@/server/i18n";

// Protected by the proxy (src/lib/auth/access.ts): signed-out visitors are sent to the login page.
export async function generateMetadata(): Promise<Metadata> {
  const t = (await getDictionary(await getLocale())).accountPage;
  return { title: t.meta.title, description: t.meta.description, robots: { index: false, follow: false } };
}

export default async function AccountPage() {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).accountPage;

  return (
    <div className="font-Saira">
      <PageHeader compact eyebrow={t.eyebrow} title={t.details} />
      <div className="px-5 md:px-16 py-16 md:py-20 max-w-3xl mx-auto">
        <AccountOverview t={t} logoutHref={localizePath(locale, "/")} propertiesHref={localizePath(locale, myPropertiesHref)} />
      </div>
    </div>
  );
}
