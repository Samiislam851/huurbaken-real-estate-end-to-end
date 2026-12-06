import type { Metadata } from "next";
import Link from "next/link";
import { FiChevronDown } from "react-icons/fi";
import PageHeader from "@/components/layout/PageHeader/PageHeader";
import PrimaryButton from "@/components/ui/buttons/PrimaryButton";
import { localizePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/server/i18n";
import { alternatesFor } from "@/server/seo";
import { primaryCtaHref } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).faqPage;
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: alternatesFor(locale, "/faq"),
  };
}

export default async function FaqPage() {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).faqPage;

  // FAQPage structured data so search engines can show the answers as rich results.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: t.groups.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    ),
  };

  return (
    <div className="font-Saira">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHeader eyebrow={t.eyebrow} title={t.title} intro={t.intro} />

      <div className="px-5 md:px-16 py-16 md:py-24 max-w-4xl mx-auto flex flex-col gap-14">
        {t.groups.map((group) => (
          <section key={group.title}>
            <h2 className="text-2xl md:text-3xl font-bold text-brandDark pb-5">{group.title}</h2>
            <div className="flex flex-col gap-3">
              {group.items.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-lg border border-gray-200 bg-white open:border-brandLight open:shadow-sm transition-colors"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-lg font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <FiChevronDown
                      aria-hidden
                      className="shrink-0 text-brand transition-transform duration-200 group-open:rotate-180"
                      size={22}
                    />
                  </summary>
                  <p className="px-5 pb-5 text-gray-700">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}

        <section className="rounded-lg bg-brandPale p-8 md:p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-brandDark">{t.ctaTitle}</h2>
          <p className="pt-3 pb-6 text-gray-700">{t.ctaBody}</p>
          <Link href={localizePath(locale, primaryCtaHref)} className="inline-block">
            <PrimaryButton>
              <span className="uppercase">{t.ctaButton}</span>
            </PrimaryButton>
          </Link>
        </section>
      </div>
    </div>
  );
}
