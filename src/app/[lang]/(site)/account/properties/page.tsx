import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FiChevronRight, FiPaperclip } from "react-icons/fi";
import { fmt, formatDate } from "@/components/admin/format";
import StatusBadge from "@/components/admin/StatusBadge";
import PageHeader from "@/components/layout/PageHeader/PageHeader";
import { localizePath } from "@/i18n/config";
import { can } from "@/lib/auth/permissions";
import { accountHref, myPropertiesHref, sellHref } from "@/lib/site";
import { getActor } from "@/server/auth/session";
import { getDictionary, getLocale } from "@/server/i18n";
import { listOwnLeads } from "@/server/leads";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getDictionary(await getLocale())).myProperties;
  return { title: t.meta.title, description: t.meta.description, robots: { index: false, follow: false } };
}

// The proxy already requires a session for /account; checked again here, and the list is always
// filtered by the signed-in owner's id on the server.
async function PropertyList() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.myProperties;
  const actor = await getActor();
  if (!actor) redirect(`/${locale}/login?callbackUrl=${encodeURIComponent(localizePath(locale, myPropertiesHref))}`);
  if (!can(actor.permissions, "lead.read.own")) return <p className="rounded-2xl bg-white p-7 shadow-xl">{t.noPermission}</p>;

  const leads = await listOwnLeads(actor.id);
  const sell = localizePath(locale, sellHref);

  if (leads.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
        <h2 className="text-xl font-semibold text-brandDark">{t.empty.title}</h2>
        <p className="pt-2 text-gray-600">{t.empty.body}</p>
        <Link href={sell} className="btn mt-6 bg-brandDark hover:bg-brand text-white border-none">{t.empty.cta}</Link>
      </div>
    );
  }

  return (
    <>
      <ul className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {leads.map((lead) => (
          <li key={lead.id}>
            <Link
              href={localizePath(locale, `${myPropertiesHref}/${lead.id}`)}
              className="flex items-center gap-4 p-5 transition-colors hover:bg-brandPale/60 md:p-6"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-semibold text-brandDark">{lead.reference}</span>
                  <StatusBadge status={lead.status} label={t.status[lead.status]} />
                </div>
                <p className="truncate pt-1.5 font-medium text-gray-900">
                  {lead.property.addressLine}, {lead.property.postalCode} {lead.property.city}
                </p>
                <p className="flex flex-wrap items-center gap-x-3 pt-1 text-sm text-gray-500">
                  <span>{dict.eligibilityPage.types[lead.property.type]}</span>
                  <span>{fmt(t.submitted, { date: formatDate(locale, lead.submittedAt) })}</span>
                  {lead._count.files > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <FiPaperclip aria-hidden /> {fmt(t.files, { count: lead._count.files })}
                    </span>
                  )}
                </p>
              </div>
              <FiChevronRight aria-hidden className="shrink-0 text-gray-400" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={sell} className="btn bg-brandDark hover:bg-brand text-white border-none">{t.submitAnother}</Link>
        <Link href={localizePath(locale, accountHref)} className="btn btn-ghost">{t.backToAccount}</Link>
      </div>
    </>
  );
}

export default async function MyPropertiesPage() {
  const t = (await getDictionary(await getLocale())).myProperties;
  return (
    <div className="font-Saira">
      <PageHeader compact eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <div className="px-5 md:px-16 py-16 md:py-20 max-w-3xl mx-auto">
        <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-brandPale" aria-busy="true" />}>
          <PropertyList />
        </Suspense>
      </div>
    </div>
  );
}
