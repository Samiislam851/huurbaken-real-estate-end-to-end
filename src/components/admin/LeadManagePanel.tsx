"use client";

import { useId, useState, type FormEvent } from "react";
import { FiCheck } from "react-icons/fi";
import type { Dictionary } from "@/i18n/dictionary-type";
import { LEAD_STATUSES, type LeadStatusKey } from "@/lib/admin/schemas";
import { buttonClass, inputClass } from "./ui";
import { useAdminAction } from "./useAdminAction";

interface LeadManagePanelProps {
  t: Dictionary["admin"];
  leadId: string;
  status: LeadStatusKey;
  assignedToId: string | null;
  /** What this user's permissions allow (the server re-checks every change). */
  canChangeStatus: boolean;
  canAssign: boolean;
  assignees: { id: string; name: string; roleLabel: string }[];
}

const LeadManagePanel = ({
  t,
  leadId,
  status,
  assignedToId,
  canChangeStatus,
  canAssign,
  assignees,
}: LeadManagePanelProps) => {
  const { run, pending, error } = useAdminAction(t.errors);
  const [nextStatus, setNextStatus] = useState(status);
  const [nextAssignee, setNextAssignee] = useState(assignedToId ?? "");
  const [saved, setSaved] = useState(false);
  const id = useId();

  const dirty = nextStatus !== status || (nextAssignee || null) !== assignedToId;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaved(false);
    const ok = await run(`/api/admin/leads/${leadId}`, "PATCH", {
      ...(canChangeStatus && nextStatus !== status ? { status: nextStatus } : {}),
      ...(canAssign && (nextAssignee || null) !== assignedToId ? { assignedToId: nextAssignee || null } : {}),
    });
    setSaved(ok);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {canChangeStatus && (
        <div>
          <label htmlFor={`${id}-status`} className="mb-1.5 block text-sm font-medium text-slate-700">
            {t.lead.status}
          </label>
          <select
            id={`${id}-status`}
            value={nextStatus}
            onChange={(e) => setNextStatus(e.target.value as LeadStatusKey)}
            className={inputClass}
          >
            {LEAD_STATUSES.map((s) => (
              <option key={s} value={s}>
                {t.status[s]}
              </option>
            ))}
          </select>
        </div>
      )}
      {canAssign && (
        <div>
          <label htmlFor={`${id}-assignee`} className="mb-1.5 block text-sm font-medium text-slate-700">
            {t.lead.assignee}
          </label>
          <select
            id={`${id}-assignee`}
            value={nextAssignee}
            onChange={(e) => setNextAssignee(e.target.value)}
            className={inputClass}
          >
            <option value="">{t.leads.unassigned}</option>
            {assignees.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} · {a.roleLabel}
              </option>
            ))}
          </select>
        </div>
      )}
      {error && (
        <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error}
        </p>
      )}
      <div className="flex items-center gap-3">
        <button type="submit" disabled={!dirty || pending} className={buttonClass.primary}>
          {pending ? t.lead.saving : t.lead.save}
        </button>
        {saved && !dirty && (
          <span role="status" className="inline-flex items-center gap-1 text-sm text-emerald-700">
            <FiCheck aria-hidden /> {t.lead.saved}
          </span>
        )}
      </div>
    </form>
  );
};

export default LeadManagePanel;
