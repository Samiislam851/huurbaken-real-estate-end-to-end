import { Suspense } from "react";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle, FiClock, FiInbox, FiTrendingUp, FiUsers } from "react-icons/fi";
import Forbidden from "@/components/admin/Forbidden";
import LeadsTable from "@/components/admin/LeadsTable";
import { statusDot } from "@/components/admin/StatusBadge";
import { Body, Card, EmptyState, PageHeader, PageSkeleton } from "@/components/admin/ui";
import { localizePath } from "@/i18n/config";
import { LEAD_STATUSES } from "@/lib/admin/schemas";
import { ADMIN_AREA, can } from "@/lib/auth/permissions";
import { requireAdmin } from "@/server/admin/guard";
import { dashboardStats } from "@/server/admin/leads";
import { getDictionary, getLocale } from "@/server/i18n";

async function Overview() {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).admin;
  const { actor, allowed } = await requireAdmin(locale, "/admin", ADMIN_AREA);
  if (!allowed) return <Forbidden t={t.forbidden} backHref={localizePath(locale, "/")} />;

  const stats = await dashboardStats(actor);
  const canSeeLeads = can(actor.permissions, "lead.read.all") || can(actor.permissions, "lead.read.assigned");
  const inProgress = (stats.counts.CONTACTED ?? 0) + (stats.counts.UNDER_REVIEW ?? 0);
  const leadsHref = localizePath(locale, "/admin/leads");

  const kpis = [
    { label: t.overview.kpis.total, value: stats.total, icon: FiInbox, tone: "bg-brandPale text-brand" },
    { label: t.overview.kpis.newThisWeek, value: stats.newThisWeek, icon: FiTrendingUp, tone: "bg-sky-50 text-sky-600" },
    { label: t.overview.kpis.inProgress, value: inProgress, icon: FiClock, tone: "bg-amber-50 text-amber-600" },
    { label: t.overview.kpis.qualified, value: stats.counts.QUALIFIED ?? 0, icon: FiCheckCircle, tone: "bg-emerald-50 text-emerald-600" },
  ];

  return (
    <>
      <PageHeader
        title={`${t.overview.greeting} ${actor.name.split(" ")[0]}`}
        subtitle={can(actor.permissions, "lead.read.all") ? t.overview.subtitle : t.overview.assignedOnly}
      />
      <Body>
        {canSeeLeads && (
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {kpis.map(({ label, value, icon: Icon, tone }) => (
              <div key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium text-slate-500">{label}</p>
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${tone}`}>
                    <Icon aria-hidden size={18} />
                  </span>
                </div>
                <p className="mt-3 text-3xl font-semibold tabular-nums text-slate-900">{value}</p>
              </div>
            ))}
          </div>
        )}

        <div className="grid gap-6 xl:grid-cols-3">
          {canSeeLeads && (
            <Card title={t.overview.pipeline} className="xl:col-span-2">
              <ul className="space-y-3">
                {LEAD_STATUSES.map((status) => {
                  const count = stats.counts[status] ?? 0;
                  const share = stats.total ? Math.round((count / stats.total) * 100) : 0;
                  return (
                    <li key={status}>
                      <Link
                        href={`${leadsHref}?status=${status}`}
                        className="group grid grid-cols-[9rem_1fr_3rem] items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-slate-50 sm:grid-cols-[11rem_1fr_3rem]"
                      >
                        <span className="flex items-center gap-2 text-sm text-slate-700">
                          <span aria-hidden className={`h-2 w-2 rounded-full ${statusDot[status]}`} />
                          {t.status[status]}
                        </span>
                        <span className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <span className={`block h-full rounded-full ${statusDot[status]}`} style={{ width: `${share}%` }} />
                        </span>
                        <span className="text-right text-sm font-medium tabular-nums text-slate-900">{count}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Card>
          )}

          {stats.owners !== null && (
            <Card title={t.overview.team}>
              <dl className="space-y-4">
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-slate-500">{t.overview.owners}</dt>
                  <dd className="text-2xl font-semibold tabular-nums">{stats.owners}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-slate-500">{t.overview.staff}</dt>
                  <dd className="text-2xl font-semibold tabular-nums">{stats.staff}</dd>
                </div>
              </dl>
              <Link
                href={localizePath(locale, "/admin/users")}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brandDark"
              >
                <FiUsers aria-hidden /> {t.overview.manageUsers}
              </Link>
            </Card>
          )}
        </div>

        {canSeeLeads && (
          <Card
            title={t.overview.recent}
            action={
              stats.recent.length > 0 && (
                <Link href={leadsHref} className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:text-brandDark">
                  {t.overview.viewAll} <FiArrowRight aria-hidden />
                </Link>
              )
            }
          >
            {stats.recent.length === 0 ? (
              <EmptyState icon={<FiInbox size={22} />} title={t.overview.emptyTitle} body={t.overview.emptyBody} />
            ) : (
              <div className="-m-5">
                <LeadsTable locale={locale} t={t} leads={stats.recent} />
              </div>
            )}
          </Card>
        )}
      </Body>
    </>
  );
}

export default function AdminOverviewPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Overview />
    </Suspense>
  );
}
