import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader/PageHeader";
import PropertyForm from "@/components/sell/PropertyForm";
import { localizePath } from "@/i18n/config";
import { can } from "@/lib/auth/permissions";
import { myPropertiesHref } from "@/lib/site";
import { getActor } from "@/server/auth/session";
import { getDictionary, getLocale } from "@/server/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getDictionary(await getLocale())).sellPage;
  return { title: t.meta.title, description: t.meta.description, robots: { index: false, follow: false } };
}

// Login is checked here on the server too (the proxy is only the fast first check).
async function Form() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const actor = await getActor();
  if (!actor) redirect(`/${locale}/login?callbackUrl=${encodeURIComponent(`/${locale}/sell-your-property`)}`);
  if (!can(actor.permissions, "lead.create.own")) return <p className="rounded-2xl bg-white p-7 shadow-xl">{dict.sellPage.noPermission}</p>;

  return (
    <PropertyForm
      locale={locale}
      owner={{ id: actor.id, name: actor.name, email: actor.email, phone: actor.phone }}
      t={dict.sellPage}
      options={{ types: dict.eligibilityPage.types, rental: dict.eligibilityPage.rental }}
      privacyHref={localizePath(locale, "/privacy")}
      accountHref={localizePath(locale, myPropertiesHref)}
    />
  );
}

export default async function SellYourPropertyPage() {
  const t = (await getDictionary(await getLocale())).sellPage;
  return (
    <div className="font-Saira">
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <div className="px-5 md:px-16 py-16 md:py-24 max-w-2xl mx-auto">
        <Suspense fallback={<div className="h-96 rounded-2xl bg-white shadow-xl" />}>
          <Form />
        </Suspense>
      </div>
    </div>
  );
}
