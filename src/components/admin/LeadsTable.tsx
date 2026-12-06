import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionary-type";
import { localizePath, type Locale } from "@/i18n/config";
import type { LeadListItem } from "@/server/admin/leads";
import { formatDate } from "./format";
import StatusBadge from "./StatusBadge";

interface LeadsTableProps {
  locale: Locale;
  t: Dictionary["admin"];
  leads: LeadListItem[];
}

// Server component: the lead rows for the overview and the leads list. Each row links to the detail page.
const LeadsTable = ({ locale, t, leads }: LeadsTableProps) => {
  const c = t.leads.columns;
  return (
    <div className="relative overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs font-medium uppercase tracking-wide text-slate-500">
          <tr>
            <th scope="col" className="px-5 py-3">{c.reference}</th>
            <th scope="col" className="px-5 py-3">{c.property}</th>
            <th scope="col" className="hidden px-5 py-3 md:table-cell">{c.owner}</th>
            <th scope="col" className="px-5 py-3">{c.status}</th>
            <th scope="col" className="hidden px-5 py-3 lg:table-cell">{c.assignee}</th>
            <th scope="col" className="hidden px-5 py-3 sm:table-cell">{c.submitted}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {leads.map((lead) => {
            const href = localizePath(locale, `/admin/leads/${lead.id}`);
            return (
              <tr key={lead.id} className="group relative hover:bg-slate-50">
                <td className="whitespace-nowrap px-5 py-3.5">
                  {/* The reference link stretches over the whole row (after:inset-0) so the row is clickable. */}
                  <Link href={href} className="font-mono text-xs font-semibold text-brand after:absolute after:inset-0 group-hover:underline">
                    {lead.reference}
                  </Link>
                </td>
                <td className="px-5 py-3.5">
                  <p className="font-medium text-slate-900">{lead.property.addressLine}</p>
                  <p className="text-xs text-slate-500">
                    {lead.property.postalCode} {lead.property.city} · {t.propertyTypes[lead.property.type]}
                  </p>
                </td>
                <td className="hidden px-5 py-3.5 md:table-cell">
                  <p className="text-slate-900">{lead.property.owner.name}</p>
                  <p className="text-xs text-slate-500">{lead.property.owner.email}</p>
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={lead.status} label={t.status[lead.status]} />
                </td>
                <td className="hidden px-5 py-3.5 text-slate-700 lg:table-cell">
                  {lead.assignedTo?.name ?? <span className="text-slate-400">{t.leads.unassigned}</span>}
                </td>
                <td className="hidden whitespace-nowrap px-5 py-3.5 text-slate-500 sm:table-cell">
                  {formatDate(locale, lead.submittedAt)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default LeadsTable;
