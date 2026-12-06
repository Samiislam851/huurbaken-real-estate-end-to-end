import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader/PageHeader";
import { getDictionary, getLocale } from "@/server/i18n";

// Login required (src/lib/auth/access.ts). PLACEHOLDER until the multi-step submission form is built.
export async function generateMetadata(): Promise<Metadata> {
  const t = (await getDictionary(await getLocale())).sellPage;
  return { title: t.title, robots: { index: false, follow: false } };
}

export default async function SellYourPropertyPage() {
  const t = (await getDictionary(await getLocale())).sellPage;
  return <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />;
}
