import { Suspense } from "react";
import Link from "next/link";
import { FiInbox, FiSearch } from "react-icons/fi";
import Forbidden from "@/components/admin/Forbidden";
import { fmt } from "@/components/admin/format";
import LeadsTable from "@/components/admin/LeadsTable";
import { Body, Card, EmptyState, PageHeader, PageSkeleton, buttonClass, inputClass } from "@/components/admin/ui";
import { localizePath } from "@/i18n/config";
import { LEAD_STATUSES, PAGE_SIZE, isLeadStatus } from "@/lib/admin/schemas";
import { requireAdmin } from "@/server/admin/guard";
import { listLeads } from "@/server/admin/leads";
import { getDictionary, getLocale } from "@/server/i18n";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

async function Leads({ searchParams }: { searchParams: SearchParams }) {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).admin;
  const { actor, allowed } = await requireAdmin(locale, "/admin/leads", ["lead.read.all", "lead.read.assigned"]);
  if (!allowed) return <Forbidden t={t.forbidden} backHref={localizePath(locale, "/admin")} />;

  const params = await searchParams;
  const statusParam = first(params.status);
  const status = isLeadStatus(statusParam) ? statusParam : undefined;
  const q = first(params.q)?.trim() || undefined;
  const page = Math.max(1, Number(first(params.page)) || 1);

  const { items, total, counts } = await listLeads(actor, { status, q, page });
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const base = localizePath(locale, "/admin/leads");
  const allCount = Object.values(counts).reduce((sum, n) => sum + (n ?? 0), 0);
  const href = (next: { status?: string; page?: number }) => {
    const qs = new URLSearchParams();
    const s = "status" in next ? next.status : status;
    if (s) qs.set("status", s);
    if (q) qs.set("q", q);
    if (next.page && next.page > 1) qs.set("page", String(next.page));
    const query = qs.toString();
    return query ? `${base}?${query}` : base;
  };

  const tabs = [{ key: undefined, label: t.leads.all, count: allCount }, ...LEAD_STATUSES.map((s) => ({ key: s, label: t.status[s], count: counts[s] ?? 0 }))];

  return (
    <>
      <PageHeader title={t.nav.leads} subtitle={t.leads.subtitle} />
      <Body>
        <Card>
          <div className="-m-5">
            {/* Filters */}
            <div className="flex flex-col gap-4 border-b border-slate-100 p-4 lg:flex-row lg:items-center lg:justify-between">
              <nav aria-label={t.leads.columns.status} className="-mx-1 flex gap-1 overflow-x-auto pb-1 lg:pb-0">
                {tabs.map((tab) => {
                  const active = tab.key === status;
                  return (
                    <Link
                      key={tab.key ?? "all"}
                      href={href({ status: tab.key, page: 1 })}
                      aria-current={active ? "page" : undefined}
                      className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                        active ? "bg-brand text-white" : "text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {tab.label}
                      <span
                        className={`rounded-full px-1.5 text-xs tabular-nums ${active ? "bg-white/20" : "bg-slate-100 text-slate-500"}`}
                      >
                        {tab.count}
                      </span>
                    </Link>
                  );
                })}
              </nav>
              <form action={base} className="flex w-full gap-2 lg:w-96">
                {status && <input type="hidden" name="status" value={status} />}
                <label className="relative flex-1">
                  <span className="sr-only">{t.leads.search}</span>
                  <FiSearch aria-hidden className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input name="q" defaultValue={q} placeholder={t.leads.searchPlaceholder} className={`${inputClass} pl-9`} />
                </label>
                <button type="submit" className={buttonClass.secondary}>
                  {t.leads.search}
                </button>
              </form>
            </div>

            {items.length === 0 ? (
              <EmptyState
                icon={<FiInbox size={22} />}
                title={allCount === 0 && !q ? t.leads.emptyAll : t.leads.empty}
                action={
                  (status || q) && (
                    <Link href={base} className={buttonClass.secondary}>
                      {t.leads.clear}
                    </Link>
                  )
                }
              />
            ) : (
              <>
                <LeadsTable locale={locale} t={t} leads={items} />
                <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-5 py-3 text-sm text-slate-500">
                  <span>{fmt(t.leads.results, { count: total })}</span>
                  <div className="flex items-center gap-2">
                    <span className="hidden sm:inline">{fmt(t.leads.page, { page, pages })}</span>
                    {page > 1 ? (
                      <Link href={href({ page: page - 1 })} className={buttonClass.secondary}>
                        {t.leads.previous}
                      </Link>
                    ) : null}
                    {page < pages ? (
                      <Link href={href({ page: page + 1 })} className={buttonClass.secondary}>
                        {t.leads.next}
                      </Link>
                    ) : null}
                  </div>
                </div>
              </>
            )}
          </div>
        </Card>
      </Body>
    </>
  );
}

export default function AdminLeadsPage({ searchParams }: PageProps<"/[lang]/admin/leads">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Leads searchParams={searchParams} />
    </Suspense>
  );
}
