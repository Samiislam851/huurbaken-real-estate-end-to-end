"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { FiExternalLink, FiGrid, FiInbox, FiLogOut, FiMenu, FiUsers, FiX } from "react-icons/fi";
import LanguageSwitcher from "@/components/layout/Navbar/LanguageSwitcher";
import type { Locale } from "@/i18n/config";
import { initials } from "./format";

const icons = { overview: FiGrid, leads: FiInbox, users: FiUsers } as const;

export interface AdminNavItem {
  key: keyof typeof icons;
  href: string;
  label: string;
}

interface AdminSidebarProps {
  locale: Locale;
  items: AdminNavItem[];
  user: { name: string; roleLabel: string };
  labels: { brand: string; viewSite: string; logout: string; menu: string; language: string };
  homeHref: string;
}

const AdminSidebar = ({ locale, items, user, labels, homeHref }: AdminSidebarProps) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Exact match for the overview, prefix match for sections (so lead details keep "Leads" active).
  const isActive = (item: AdminNavItem) =>
    item.key === "overview" ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`);

  const nav = (
    <nav aria-label={labels.menu} className="flex flex-col gap-1">
      {items.map((item) => {
        const Icon = icons[item.key];
        const active = isActive(item);
        return (
          <Link
            key={item.key}
            href={item.href}
            onClick={() => setOpen(false)}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              active ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon aria-hidden size={18} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  const footer = (
    <div className="space-y-3 border-t border-white/10 pt-4">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brandLight text-sm font-semibold text-white">
          {initials(user.name)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium text-white">{user.name}</span>
          <span className="block text-xs text-white/60">{user.roleLabel}</span>
        </span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <Link href={homeHref} className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white">
          <FiExternalLink aria-hidden /> {labels.viewSite}
        </Link>
        <LanguageSwitcher locale={locale} label={labels.language} />
      </div>
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: homeHref })}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white"
      >
        <FiLogOut aria-hidden size={18} /> {labels.logout}
      </button>
    </div>
  );

  const brand = (
    <Link href={items[0]?.href ?? homeHref} className="flex items-center gap-2.5">
      <img src="/assets/images/logo.svg" alt="" className="h-8 w-8 rounded bg-white p-0.5" />
      <span className="text-lg font-bold uppercase tracking-wide text-white">Huurbaken</span>
      <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/80">
        {labels.brand}
      </span>
    </Link>
  );

  return (
    <>
      {/* Desktop: full-height dark column with a sidebar that stays in view while scrolling */}
      <div className="hidden w-64 shrink-0 bg-brandDark lg:block">
        <aside className="sticky top-0 flex h-screen flex-col justify-between px-4 py-6">
          <div className="space-y-8">
            {brand}
            {nav}
          </div>
          {footer}
        </aside>
      </div>

      {/* Mobile / tablet: top bar with a collapsible menu */}
      <div className="sticky top-0 z-40 bg-brandDark lg:hidden">
        <div className="flex items-center justify-between px-5 py-3">
          {brand}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={labels.menu}
            className="rounded-lg p-2 text-white hover:bg-white/10"
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
        {open && <div className="space-y-4 px-4 pb-5">{nav}{footer}</div>}
      </div>
    </>
  );
};

export default AdminSidebar;
