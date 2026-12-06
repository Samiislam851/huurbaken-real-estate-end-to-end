"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import type { Dictionary } from "@/i18n/dictionary-type";
import { apiFetch } from "@/lib/auth/api-client";
import { can } from "@/lib/auth/permissions";
import { useCurrentUser } from "@/lib/auth/use-current-user";

type Me = { name: string; email: string; role: string; permissions: string[] };

interface AccountOverviewProps {
  t: Dictionary["accountPage"];
  /** Where to go after logging out. */
  logoutHref: string;
  /** The owner's "My properties" page. */
  propertiesHref: string;
}

// Body of the protected account page. The proxy already guarantees a signed-in visitor.
const AccountOverview = ({ t, logoutHref, propertiesHref }: AccountOverviewProps) => {
  const { user, status } = useCurrentUser();
  // Account details come from the API with the access token (refreshed automatically when needed).
  const [me, setMe] = useState<Me | null>(null);

  useEffect(() => {
    if (status !== "authenticated") return;
    apiFetch("/api/auth/me")
      .then((res) => (res.ok ? (res.json() as Promise<Me>) : null))
      .then(setMe)
      .catch(() => setMe(null));
  }, [status]);

  if (status === "loading" || !user || !me) {
    return <div className="h-64 animate-pulse rounded-2xl bg-brandPale" aria-busy="true" />;
  }

  const rows = [
    [t.name, me.name],
    [t.email, me.email],
    [t.role, me.role],
  ];

  return (
    <>
      <h1 className="text-3xl md:text-5xl font-bold text-brandDark">
        {t.welcome} {user.name}
      </h1>
      {/* The "your submitted properties" note only applies to owners, not admins. */}
      {me.role !== "ADMIN" && <p className="pt-3 text-gray-700">{t.intro}</p>}
      {can(me.permissions, "lead.read.own") && (
        <Link href={propertiesHref} className="btn mt-6 bg-brandDark hover:bg-brand text-white border-none">
          {t.myProperties}
        </Link>
      )}

      <section className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-brandDark pb-4">{t.details}</h2>
        <dl className="divide-y divide-gray-100">
          {rows.map(([label, value]) => (
            <div key={label} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
              <dt className="w-32 shrink-0 text-sm text-gray-500">{label}</dt>
              <dd className="font-medium text-gray-900">{value}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: logoutHref })}
          className="mt-6 rounded-lg bg-brandDark px-5 py-2.5 font-medium text-white transition-colors hover:bg-brand"
        >
          {t.logout}
        </button>
      </section>
    </>
  );
};

export default AccountOverview;
