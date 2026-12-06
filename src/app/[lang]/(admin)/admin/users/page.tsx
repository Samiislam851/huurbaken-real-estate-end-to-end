import { Suspense } from "react";
import Link from "next/link";
import { FiCheck, FiMinus, FiSearch, FiUsers } from "react-icons/fi";
import CreateUserPanel from "@/components/admin/CreateUserPanel";
import Forbidden from "@/components/admin/Forbidden";
import { fmt, formatDate, initials } from "@/components/admin/format";
import UserRowActions from "@/components/admin/UserRowActions";
import { Body, Card, EmptyState, PageHeader, PageSkeleton, buttonClass, inputClass } from "@/components/admin/ui";
import { localizePath } from "@/i18n/config";
import { PAGE_SIZE } from "@/lib/admin/schemas";
import { PERMISSIONS } from "@/lib/auth/permissions";
import { ROLES, isRole } from "@/lib/auth/roles";
import { requireAdmin } from "@/server/admin/guard";
import { listRoles, listUsers } from "@/server/admin/users";
import { getDictionary, getLocale } from "@/server/i18n";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

const roleBadge = {
  OWNER: "bg-slate-100 text-slate-700",
  STAFF: "bg-sky-50 text-sky-700",
  ADMIN: "bg-violet-50 text-violet-700",
} as const;

async function Users({ searchParams }: { searchParams: SearchParams }) {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).admin;
  const { actor, allowed } = await requireAdmin(locale, "/admin/users", ["user.manage"]);
  if (!allowed) return <Forbidden t={t.forbidden} backHref={localizePath(locale, "/admin")} />;

  const params = await searchParams;
  const roleParam = first(params.role);
  const role = isRole(roleParam) ? roleParam : undefined;
  const q = first(params.q)?.trim() || undefined;
  const page = Math.max(1, Number(first(params.page)) || 1);

  const [{ items, total }, roles] = await Promise.all([listUsers({ q, role, page }), listRoles()]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const base = localizePath(locale, "/admin/users");
  const href = (next: { role?: string; page?: number }) => {
    const qs = new URLSearchParams();
    const r = "role" in next ? next.role : role;
    if (r) qs.set("role", r);
    if (q) qs.set("q", q);
    if (next.page && next.page > 1) qs.set("page", String(next.page));
    const query = qs.toString();
    return query ? `${base}?${query}` : base;
  };
  const c = t.users.columns;
  const rolesByKey = Object.fromEntries(roles.map((r) => [r.key, r]));

  return (
    <>
      <PageHeader title={t.nav.users} subtitle={t.users.subtitle} actions={<CreateUserPanel t={t} />} />
      <Body>
        <Card>
          <div className="-m-5">
            <div className="flex flex-col gap-4 border-b border-slate-100 p-4 lg:flex-row lg:items-center lg:justify-between">
              <nav aria-label={c.role} className="-mx-1 flex gap-1 overflow-x-auto">
                {[undefined, ...ROLES].map((r) => {
                  const active = r === role;
                  return (
                    <Link
                      key={r ?? "all"}
                      href={href({ role: r, page: 1 })}
                      aria-current={active ? "page" : undefined}
                      className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${active ? "bg-brand text-white" : "text-slate-600 hover:bg-slate-100"}`}
                    >
                      {r ? t.roleNames[r] : t.users.allRoles}
                    </Link>
                  );
                })}
              </nav>
              <form action={base} className="flex w-full gap-2 lg:w-80">
                {role && <input type="hidden" name="role" value={role} />}
                <label className="relative flex-1">
                  <span className="sr-only">{t.leads.search}</span>
                  <FiSearch aria-hidden className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input name="q" defaultValue={q} placeholder={t.users.searchPlaceholder} className={`${inputClass} pl-9`} />
                </label>
                <button type="submit" className={buttonClass.secondary}>{t.leads.search}</button>
              </form>
            </div>

            {items.length === 0 ? (
              <EmptyState icon={<FiUsers size={22} />} title={t.users.empty} />
            ) : (
              <div className="relative overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-medium uppercase tracking-wide text-slate-500">
                    <tr>
                      <th scope="col" className="px-5 py-3">{c.user}</th>
                      <th scope="col" className="px-5 py-3">{c.role}</th>
                      <th scope="col" className="px-5 py-3">{c.status}</th>
                      <th scope="col" className="hidden px-5 py-3 md:table-cell">{c.lastLogin}</th>
                      <th scope="col" className="hidden px-5 py-3 lg:table-cell">{c.activity}</th>
                      <th scope="col" className="px-5 py-3 text-right">{c.actions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {items.map((user) => {
                      const key = isRole(user.role.key) ? user.role.key : "OWNER";
                      const isSelf = user.id === actor.id;
                      return (
                        <tr key={user.id} className={user.isActive ? "" : "bg-slate-50/60"}>
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brandPale text-xs font-semibold text-brand">
                                {initials(user.name)}
                              </span>
                              <div className="min-w-0">
                                <p className="flex items-center gap-2 font-medium text-slate-900">
                                  {user.name}
                                  {isSelf && <span className="rounded bg-slate-100 px-1.5 text-[10px] font-semibold uppercase text-slate-500">{t.users.you}</span>}
                                </p>
                                <p className="truncate text-xs text-slate-500">{user.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-3.5">
                            <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${roleBadge[key]}`}>{t.roleNames[key]}</span>
                          </td>
                          <td className="px-5 py-3.5">
                            <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${user.isActive ? "text-emerald-700" : "text-rose-700"}`}>
                              <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${user.isActive ? "bg-emerald-500" : "bg-rose-500"}`} />
                              {user.isActive ? t.users.active : t.users.blocked}
                            </span>
                          </td>
                          <td className="hidden whitespace-nowrap px-5 py-3.5 text-slate-500 md:table-cell">
                            {user.lastLoginAt ? formatDate(locale, user.lastLoginAt, true) : t.users.never}
                          </td>
                          <td className="hidden px-5 py-3.5 text-slate-500 lg:table-cell">
                            {key === "OWNER" ? fmt(t.users.properties, { count: user._count.properties }) : fmt(t.users.assigned, { count: user._count.assignedLeads })}
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <UserRowActions t={t} user={{ id: user.id, name: user.name, role: key, isActive: user.isActive }} isSelf={isSelf} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
            {pages > 1 && (
              <div className="flex items-center justify-end gap-2 border-t border-slate-100 px-5 py-3 text-sm text-slate-500">
                <span className="mr-auto">{fmt(t.leads.page, { page, pages })}</span>
                {page > 1 && <Link href={href({ page: page - 1 })} className={buttonClass.secondary}>{t.leads.previous}</Link>}
                {page < pages && <Link href={href({ page: page + 1 })} className={buttonClass.secondary}>{t.leads.next}</Link>}
              </div>
            )}
          </div>
        </Card>

        <Card title={t.users.rolesTitle}>
          <p className="-mt-1 mb-5 max-w-3xl text-sm text-slate-500">{t.users.rolesBody}</p>
          <div className="relative -mx-5 -mb-5 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-y border-slate-100 bg-slate-50 text-left">
                  <th scope="col" className="px-5 py-3 text-xs font-medium uppercase tracking-wide text-slate-500">{t.users.permission}</th>
                  {ROLES.map((r) => (
                    <th key={r} scope="col" className="px-5 py-3 text-center">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${roleBadge[r]}`}>{t.roleNames[r]}</span>
                      <span className="mt-1 block text-[11px] font-normal text-slate-400">
                        {fmt(t.users.usersCount, { count: rolesByKey[r]?._count.users ?? 0 })}
                        {rolesByKey[r]?.isDefault ? ` · ${t.users.defaultRole}` : ""}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PERMISSIONS.map((permission) => (
                  <tr key={permission}>
                    <th scope="row" className="px-5 py-2.5 text-left font-normal">
                      <span className="text-slate-900">{t.permissions[permission]}</span>
                      <code className="ml-2 text-[11px] text-slate-400">{permission}</code>
                    </th>
                    {ROLES.map((r) => {
                      const granted = rolesByKey[r]?.permissions.some((p) => p.permission.key === permission);
                      return (
                        <td key={r} className="px-5 py-2.5 text-center">
                          {granted ? (
                            <FiCheck aria-label="✓" className="mx-auto text-emerald-600" size={16} />
                          ) : (
                            <FiMinus aria-label="–" className="mx-auto text-slate-300" size={16} />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </Body>
    </>
  );
}

export default function AdminUsersPage({ searchParams }: PageProps<"/[lang]/admin/users">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Users searchParams={searchParams} />
    </Suspense>
  );
}
