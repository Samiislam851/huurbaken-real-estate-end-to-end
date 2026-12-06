import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiLock, FiMail, FiPhone } from "react-icons/fi";
import FileDownloadButton from "@/components/admin/FileDownloadButton";
import Forbidden from "@/components/admin/Forbidden";
import { fmt, formatDate, formatMoney, initials } from "@/components/admin/format";
import LeadManagePanel from "@/components/admin/LeadManagePanel";
import LeadNoteForm from "@/components/admin/LeadNoteForm";
import StatusBadge from "@/components/admin/StatusBadge";
import { Body, Card, PageSkeleton } from "@/components/admin/ui";
import { localizePath } from "@/i18n/config";
import { can } from "@/lib/auth/permissions";
import { isRole } from "@/lib/auth/roles";
import { requireAdmin } from "@/server/admin/guard";
import { getLead, listAssignees } from "@/server/admin/leads";
import { getDictionary, getLocale } from "@/server/i18n";

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="grid grid-cols-3 gap-4 py-2.5">
    <dt className="text-sm text-slate-500">{label}</dt>
    <dd className="col-span-2 text-sm text-slate-900">{children}</dd>
  </div>
);

async function LeadDetail({ params }: { params: Promise<{ id: string }> }) {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).admin;
  const { id } = await params;
  const { actor, allowed } = await requireAdmin(locale, `/admin/leads/${id}`, ["lead.read.all", "lead.read.assigned"]);
  if (!allowed) return <Forbidden t={t.forbidden} backHref={localizePath(locale, "/admin")} />;

  // getLead is scoped: a lead outside this user's permissions is simply "not found".
  const lead = await getLead(actor, id);
  if (!lead) notFound();

  const canChangeStatus =
    can(actor.permissions, "lead.update.all") ||
    (can(actor.permissions, "lead.update.assigned") && lead.assignedToId === actor.id);
  const canAssign = can(actor.permissions, "lead.assign");
  const canNote = can(actor.permissions, "lead.note.create");
  const assignees = canAssign ? await listAssignees() : [];
  const { property } = lead;
  const consent = lead.consents.find((c) => c.type === "PRIVACY_POLICY" && !c.withdrawnAt);
  const money = (v: unknown) => (v == null ? <span className="text-slate-400">{t.lead.notGiven}</span> : formatMoney(locale, v as number));

  return (
    <>
      <div className="border-b border-slate-200 bg-white px-5 py-6 lg:px-10">
        <Link href={localizePath(locale, "/admin/leads")} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-brand">
          <FiArrowLeft aria-hidden /> {t.lead.back}
        </Link>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h1 className="font-mono text-2xl font-semibold tracking-tight text-slate-900">{lead.reference}</h1>
          <StatusBadge status={lead.status} label={t.status[lead.status]} />
        </div>
        <p className="mt-1 text-sm text-slate-500">
          {property.addressLine}, {property.postalCode} {property.city} · {fmt(t.lead.submitted, { date: formatDate(locale, lead.submittedAt, true) })}
        </p>
      </div>

      <Body>
        <div className="grid gap-6 xl:grid-cols-3">
          <div className="space-y-6 xl:col-span-2">
            <div className="grid gap-6 md:grid-cols-2">
              <Card title={t.lead.property}>
                <dl className="-my-2.5 divide-y divide-slate-100">
                  <Row label={t.lead.type}>{t.propertyTypes[property.type]}</Row>
                  <Row label={t.lead.address}>
                    {property.addressLine}
                    <br />
                    {property.postalCode} {property.city}, {property.country}
                  </Row>
                  <Row label={t.lead.units}>{property.unitCount ?? <span className="text-slate-400">{t.lead.notGiven}</span>}</Row>
                </dl>
              </Card>
              <Card title={t.lead.rental}>
                <dl className="-my-2.5 divide-y divide-slate-100">
                  <Row label={t.lead.rentalStatus}>{t.rentalStatus[lead.rentalStatus]}</Row>
                  <Row label={t.lead.tenants}>{lead.tenantCount ?? <span className="text-slate-400">{t.lead.notGiven}</span>}</Row>
                  <Row label={t.lead.estimatedValue}>{money(lead.estimatedValue)}</Row>
                  <Row label={t.lead.askingPrice}>{money(lead.askingPrice)}</Row>
                </dl>
              </Card>
            </div>

            <Card title={t.lead.message}>
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">{lead.message || <span className="text-slate-400">{t.lead.noMessage}</span>}</p>
            </Card>

            <Card title={t.lead.files}>
              {lead.files.length === 0 ? (
                <p className="text-sm text-slate-400">{t.lead.noFiles}</p>
              ) : (
                <ul className="divide-y divide-slate-100">
                  {lead.files.map((file) => (
                    <li key={file.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                      <span className="min-w-0 truncate">
                        <span className="text-slate-500">{t.lead.fileCategories[file.category]} · </span>
                        {file.fileName} <span className="text-slate-400">· {Math.ceil(file.sizeBytes / 1024)} KB</span>
                      </span>
                      <FileDownloadButton href={`/api/admin/leads/${lead.id}/files/${file.id}`} label={t.lead.download} failed={t.lead.downloadFailed} />
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            <Card title={t.lead.notes} action={<span className="text-xs text-slate-400">{t.lead.notesHint}</span>}>
              {canNote && (
                <div className="mb-5">
                  <LeadNoteForm t={t} leadId={lead.id} />
                </div>
              )}
              {lead.notes.length === 0 ? (
                <p className="text-sm text-slate-400">{t.lead.noNotes}</p>
              ) : (
                <ul className="space-y-4">
                  {lead.notes.map((note) => (
                    <li key={note.id} className="flex gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brandPale text-xs font-semibold text-brand">
                        {initials(note.author.name)}
                      </span>
                      <div className="min-w-0 flex-1 rounded-lg bg-slate-50 px-4 py-3">
                        <p className="text-xs text-slate-500">
                          <span className="font-medium text-slate-700">{note.author.name}</span> · {formatDate(locale, note.createdAt, true)}
                        </p>
                        <p className="mt-1 whitespace-pre-line text-sm text-slate-800">{note.body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>

          <div className="space-y-6">
            <Card title={t.lead.manage}>
              {canChangeStatus || canAssign ? (
                <LeadManagePanel
                  t={t}
                  leadId={lead.id}
                  status={lead.status}
                  assignedToId={lead.assignedToId}
                  canChangeStatus={canChangeStatus}
                  canAssign={canAssign}
                  assignees={assignees.map((a) => ({
                    id: a.id,
                    name: a.name,
                    roleLabel: isRole(a.role.key) ? t.roleNames[a.role.key] : a.role.key,
                  }))}
                />
              ) : (
                <p className="flex items-start gap-2 text-sm text-slate-500">
                  <FiLock aria-hidden className="mt-0.5 shrink-0" /> {t.lead.readOnly}
                </p>
              )}
              {!canAssign && (
                <p className="mt-4 border-t border-slate-100 pt-4 text-sm text-slate-500">
                  {t.lead.assignee}: <span className="text-slate-900">{lead.assignedTo?.name ?? t.leads.unassigned}</span>
                </p>
              )}
            </Card>

            <Card title={t.lead.owner}>
              <p className="font-medium text-slate-900">{property.owner.name}</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href={`mailto:${property.owner.email}`} className="inline-flex items-center gap-2 text-brand hover:underline">
                    <FiMail aria-hidden /> {property.owner.email}
                  </a>
                </li>
                {property.owner.phone && (
                  <li>
                    <a href={`tel:${property.owner.phone}`} className="inline-flex items-center gap-2 text-brand hover:underline">
                      <FiPhone aria-hidden /> {property.owner.phone}
                    </a>
                  </li>
                )}
              </ul>
              <p className="mt-3 text-xs text-slate-500">
                {t.lead.memberSince} {formatDate(locale, property.owner.createdAt)}
              </p>
              <p className="mt-4 border-t border-slate-100 pt-4 text-sm">
                <span className="text-slate-500">{t.lead.consent}: </span>
                <span className="text-slate-900">
                  {consent ? fmt(t.lead.consentGiven, { date: formatDate(locale, consent.givenAt), version: consent.policyVersion }) : t.lead.consentMissing}
                </span>
              </p>
            </Card>

            <Card title={t.lead.history}>
              {lead.statusChanges.length === 0 ? (
                <p className="text-sm text-slate-400">{t.lead.noHistory}</p>
              ) : (
                <ol className="relative space-y-4 border-l border-slate-200 pl-5">
                  {lead.statusChanges.map((change) => (
                    <li key={change.id} className="relative">
                      <span aria-hidden className="absolute -left-[1.6rem] top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-brand" />
                      <p className="flex flex-wrap items-center gap-1.5 text-sm">
                        {change.fromStatus && (
                          <>
                            <StatusBadge status={change.fromStatus} label={t.status[change.fromStatus]} />
                            <span aria-hidden className="text-slate-400">→</span>
                          </>
                        )}
                        <StatusBadge status={change.toStatus} label={t.status[change.toStatus]} />
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {formatDate(locale, change.createdAt, true)} {t.lead.by} {change.changedBy.name}
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </Card>
          </div>
        </div>
      </Body>
    </>
  );
}

export default function AdminLeadPage({ params }: PageProps<"/[lang]/admin/leads/[id]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <LeadDetail params={params} />
    </Suspense>
  );
}
