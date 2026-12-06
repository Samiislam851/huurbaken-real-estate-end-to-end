import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader/PageHeader";
import { getDictionary, getLocale } from "@/server/i18n";
import { alternatesFor } from "@/server/seo";
import { contact } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).privacyPage;
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: alternatesFor(locale, "/privacy"),
  };
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).privacyPage;

  return (
    <div className="font-Saira">
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro}>
        <p className="pt-6 text-sm text-white/60">{t.updated}</p>
      </PageHeader>

      <div className="px-5 md:px-16 py-16 md:py-24 max-w-3xl mx-auto flex flex-col gap-10 text-gray-800">
        {t.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl md:text-2xl font-bold text-brandDark pb-3">{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="pb-3 leading-relaxed">
                {paragraph}
              </p>
            ))}
            {section.list.length > 0 && (
              <ul className="list-disc ps-6 flex flex-col gap-2 leading-relaxed marker:text-brand">
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="rounded-lg bg-brandPale p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold text-brandDark pb-2">{t.contactTitle}</h2>
          <p className="pb-2">{t.contactBody}</p>
          <a href={`mailto:${contact.email}`} className="font-semibold text-brand hover:underline">
            {contact.email}
          </a>
        </section>
      </div>
    </div>
  );
}
