import type { LeadStatusKey } from "@/lib/admin/schemas";

const styles: Record<LeadStatusKey, string> = {
  NEW: "bg-sky-50 text-sky-700 ring-sky-600/20",
  CONTACTED: "bg-indigo-50 text-indigo-700 ring-indigo-600/20",
  UNDER_REVIEW: "bg-amber-50 text-amber-800 ring-amber-600/25",
  QUALIFIED: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  NOT_QUALIFIED: "bg-rose-50 text-rose-700 ring-rose-600/20",
  CLOSED: "bg-slate-100 text-slate-600 ring-slate-500/20",
};

export const statusDot: Record<LeadStatusKey, string> = {
  NEW: "bg-sky-500",
  CONTACTED: "bg-indigo-500",
  UNDER_REVIEW: "bg-amber-500",
  QUALIFIED: "bg-emerald-500",
  NOT_QUALIFIED: "bg-rose-500",
  CLOSED: "bg-slate-400",
};

const StatusBadge = ({ status, label }: { status: LeadStatusKey; label: string }) => (
  <span
    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[status]}`}
  >
    <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${statusDot[status]}`} />
    {label}
  </span>
);

export default StatusBadge;
