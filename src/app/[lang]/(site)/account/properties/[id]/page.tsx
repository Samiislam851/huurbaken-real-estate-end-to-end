import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { FiArrowLeft, FiLock } from "react-icons/fi";
import FileDownloadButton from "@/components/admin/FileDownloadButton";
import { fmt, formatDate, formatMoney } from "@/components/admin/format";
import StatusBadge from "@/components/admin/StatusBadge";
import PageHeader from "@/components/layout/PageHeader/PageHeader";
import { localizePath } from "@/i18n/config";
import { can } from "@/lib/auth/permissions";
import { myPropertiesHref } from "@/lib/site";
import { getActor } from "@/server/auth/session";
import { getDictionary, getLocale } from "@/server/i18n";
import { getOwnLead } from "@/server/leads";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getDictionary(await getLocale())).myProperties;
  return { title: t.meta.title, robots: { index: false, follow: false } };
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
    <h2 className="pb-3 text-lg font-semibold text-brandDark">{title}</h2>
    {children}
  </section>
);

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:gap-6">
    <dt className="w-40 shrink-0 text-sm text-gray-500">{label}</dt>
    <dd className="whitespace-pre-line font-medium text-gray-900">{children}</dd>
  </div>
);

const formatSize = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

// Read-only view of one of the owner's own submissions. getOwnLead() filters by the session
// owner, so another owner's lead id is simply "not found".
async function LeadDetail({ params }: { params: Promise<{ id: string }> }) {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.myProperties;
  const d = t.detail;
  const { id } = await params;
  const self = localizePath(locale, `${myPropertiesHref}/${id}`);

  const actor = await getActor();
  if (!actor) redirect(`/${locale}/login?callbackUrl=${encodeURIComponent(self)}`);
  if (!can(actor.permissions, "lead.read.own")) return <p className="rounded-2xl bg-white p-7 shadow-xl">{t.noPermission}</p>;

  const lead = await getOwnLead(actor.id, id);
  if (!lead) notFound();

  const { property } = lead;
  const notGiven = <span className="font-normal text-gray-400">{d.notGiven}</span>;
  const money = (v: string | null) => (v == null ? notGiven : formatMoney(locale, v));

  return (
    <div className="space-y-6">
      <div>
        <Link href={localizePath(locale, myPropertiesHref)} className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand">
          <FiArrowLeft aria-hidden /> {d.back}
        </Link>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h1 className="font-mono text-2xl font-semibold text-brandDark md:text-3xl">{lead.reference}</h1>
          <StatusBadge status={lead.status} label={t.status[lead.status]} />
        </div>
        <p className="pt-1 text-gray-600">
          {property.addressLine}, {property.postalCode} {property.city} · {fmt(t.submitted, { date: formatDate(locale, lead.submittedAt) })}
        </p>
        <p className="mt-4 flex items-start gap-2 rounded-xl bg-brandPale px-4 py-3 text-sm text-gray-700">
          <FiLock aria-hidden className="mt-0.5 shrink-0" /> {d.readOnly}
        </p>
      </div>

      <Section title={d.property}>
        <dl className="divide-y divide-gray-100">
          <Row label={d.type}>{dict.eligibilityPage.types[property.type]}</Row>
          <Row label={d.address}>{property.addressLine}, {property.postalCode} {property.city}</Row>
          <Row label={d.units}>{property.unitCount}</Row>
        </dl>
      </Section>

      <Section title={d.rental}>
        <dl className="divide-y divide-gray-100">
          <Row label={d.rentalStatus}>{dict.eligibilityPage.rental[lead.rentalStatus]}</Row>
          <Row label={d.tenants}>{lead.tenantCount ?? notGiven}</Row>
        </dl>
      </Section>

      <Section title={d.info}>
        <dl className="divide-y divide-gray-100">
          <Row label={d.estimatedValue}>{money(lead.estimatedValue)}</Row>
          <Row label={d.askingPrice}>{money(lead.askingPrice)}</Row>
          <Row label={d.message}>{lead.message || notGiven}</Row>
        </dl>
      </Section>

      <Section title={d.files}>
        {lead.files.length === 0 ? (
          <p className="text-sm text-gray-500">{d.noFiles}</p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {lead.files.map((file) => (
              <li key={file.id} className="flex items-center gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900">{file.fileName}</p>
                  <p className="text-xs text-gray-500">{d.categories[file.category]} · {formatSize(file.sizeBytes)}</p>
                </div>
                <FileDownloadButton href={`/api/me/leads/${lead.id}/files/${file.id}`} label={d.download} failed={d.downloadFailed} />
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title={d.history}>
        <ol className="space-y-3">
          {lead.statusChanges.map((change, i) => (
            <li key={i} className="flex flex-wrap items-center gap-3 text-sm">
              <span className="w-32 shrink-0 text-gray-500">{formatDate(locale, change.createdAt, true)}</span>
              <StatusBadge status={change.toStatus} label={t.status[change.toStatus]} />
            </li>
          ))}
        </ol>
      </Section>
    </div>
  );
}

export default async function MyPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const t = (await getDictionary(await getLocale())).myProperties;
  return (
    <div className="font-Saira">
      <PageHeader compact eyebrow={t.eyebrow} title={t.title} />
      <div className="px-5 md:px-16 py-16 md:py-20 max-w-3xl mx-auto">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-brandPale" aria-busy="true" />}>
          <LeadDetail params={params} />
        </Suspense>
      </div>
    </div>
  );
}
