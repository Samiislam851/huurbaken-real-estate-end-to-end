import type { Metadata } from "next";
import { Suspense } from "react";
import EligibilityCheck from "@/components/eligibility/EligibilityCheck";
import PageHeader from "@/components/layout/PageHeader/PageHeader";
import { localizePath } from "@/i18n/config";
import { sellHref } from "@/lib/site";
import { getDictionary, getLocale } from "@/server/i18n";
import { alternatesFor } from "@/server/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).eligibilityPage;
  return { title: t.meta.title, description: t.meta.description, alternates: alternatesFor(locale, "/eligibility") };
}

// Public, no login. The check runs in the browser and stores nothing on the server.
export default async function EligibilityPage() {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).eligibilityPage;

  return (
    <div className="font-Saira">
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <div className="px-5 md:px-16 py-16 md:py-24 max-w-2xl mx-auto">
        <Suspense fallback={<div className="h-80 rounded-2xl bg-white shadow-xl" />}>
          <EligibilityCheck t={t} submitHref={localizePath(locale, sellHref)} />
        </Suspense>
      </div>
    </div>
  );
}
