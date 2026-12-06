import { Suspense } from "react";
import type { Metadata } from "next";
import AdminSidebar, { type AdminNavItem } from "@/components/admin/AdminSidebar";
import { localizePath } from "@/i18n/config";
import { can } from "@/lib/auth/permissions";
import { getActor } from "@/server/auth/session";
import { getDictionary, getLocale } from "@/server/i18n";

// Admin area: own layout (no public header/footer). Access is checked three times:
// the proxy (route rules), every page (requireAdmin) and every API route (authenticate).
export async function generateMetadata(): Promise<Metadata> {
  const t = (await getDictionary(await getLocale())).admin;
  return { title: t.meta.title, robots: { index: false, follow: false } };
}

async function Sidebar() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.admin;
  const actor = await getActor();
  if (!actor) return null; // the page redirects to login

  const items: AdminNavItem[] = [
    { key: "overview", href: localizePath(locale, "/admin"), label: t.nav.overview },
    ...(can(actor.permissions, "lead.read.all") || can(actor.permissions, "lead.read.assigned")
      ? [{ key: "leads" as const, href: localizePath(locale, "/admin/leads"), label: t.nav.leads }]
      : []),
    ...(can(actor.permissions, "user.manage")
      ? [{ key: "users" as const, href: localizePath(locale, "/admin/users"), label: t.nav.users }]
      : []),
  ];

  return (
    <AdminSidebar
      locale={locale}
      items={items}
      user={{ name: actor.name, roleLabel: t.roleNames[actor.role] }}
      labels={{ brand: t.brand, viewSite: t.nav.viewSite, logout: t.nav.logout, menu: t.nav.menu, language: dict.nav.language }}
      homeHref={localizePath(locale, "/")}
    />
  );
}

export default function AdminLayout({ children }: LayoutProps<"/[lang]/admin">) {
  return (
    <div className="min-h-screen bg-slate-50 font-Saira text-slate-900 lg:flex">
      <Suspense fallback={<div className="hidden h-screen w-64 shrink-0 bg-brandDark lg:block" />}>
        <Sidebar />
      </Suspense>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
