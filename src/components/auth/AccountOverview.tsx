"use client";

import { signOut } from "next-auth/react";
import type { Dictionary } from "@/i18n/dictionary-type";
import { useCurrentUser } from "@/lib/auth/use-current-user";

interface AccountOverviewProps {
  t: Dictionary["accountPage"];
  /** Where to go after logging out. */
  logoutHref: string;
}

// Body of the protected account page. The proxy already guarantees a signed-in visitor.
const AccountOverview = ({ t, logoutHref }: AccountOverviewProps) => {
  const { user, status } = useCurrentUser();

  if (status === "loading" || !user) {
    return <div className="h-64 animate-pulse rounded-2xl bg-brandPale" aria-busy="true" />;
  }

  const rows = [
    [t.name, user.name],
    [t.email, user.email],
    [t.role, user.role],
  ];

  return (
    <>
      <h1 className="text-3xl md:text-5xl font-bold text-brandDark">
        {t.welcome} {user.name}
      </h1>
      <p className="pt-3 text-gray-700">{t.intro}</p>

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
