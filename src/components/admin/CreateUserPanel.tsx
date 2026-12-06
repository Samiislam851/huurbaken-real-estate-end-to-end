"use client";

import { useState, type FormEvent } from "react";
import { FiCheck, FiUserPlus, FiX } from "react-icons/fi";
import type { Dictionary } from "@/i18n/dictionary-type";
import { ROLES, type Role } from "@/lib/auth/roles";
import { buttonClass, inputClass } from "./ui";
import { useAdminAction } from "./useAdminAction";

// Staff roles only: owners register themselves on the website.
const STAFF_ROLES = ROLES.filter((r) => r !== "OWNER");

const CreateUserPanel = ({ t }: { t: Dictionary["admin"] }) => {
  const { run, pending, error, setError } = useAdminAction(t.errors);
  const [open, setOpen] = useState(false);
  const [created, setCreated] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (await run("/api/admin/users", "POST", { ...data, roleKey: data.roleKey as Role })) {
      form.reset();
      setOpen(false);
      setCreated(true);
    }
  };

  if (!open) {
    return (
      <div className="flex items-center gap-3">
        {created && (
          <span role="status" className="inline-flex items-center gap-1 text-sm text-emerald-700">
            <FiCheck aria-hidden /> {t.users.created}
          </span>
        )}
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setCreated(false);
            setError(null);
          }}
          className={buttonClass.primary}
        >
          <FiUserPlus aria-hidden /> {t.users.add}
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/40 p-4 pt-[10vh]" role="dialog" aria-modal="true" aria-labelledby="new-staff-title">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-xl bg-white shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-4">
          <div>
            <h2 id="new-staff-title" className="text-lg font-semibold text-slate-900">{t.users.addTitle}</h2>
            <p className="mt-0.5 text-sm text-slate-500">{t.users.addBody}</p>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label={t.users.cancel} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
            <FiX size={18} />
          </button>
        </div>
        <div className="space-y-4 px-6 py-5">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">{t.users.name}</span>
            <input name="name" required maxLength={100} autoComplete="off" className={inputClass} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">{t.users.email}</span>
            <input name="email" type="email" required autoComplete="off" className={inputClass} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">{t.users.password}</span>
            <input name="password" type="password" required minLength={8} maxLength={128} autoComplete="new-password" className={inputClass} />
            <span className="mt-1 block text-xs text-slate-500">{t.users.passwordHint}</span>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-700">{t.users.role}</span>
            <select name="roleKey" defaultValue="STAFF" className={inputClass}>
              {STAFF_ROLES.map((r) => (
                <option key={r} value={r}>
                  {t.roleNames[r]}
                </option>
              ))}
            </select>
          </label>
          {error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
        </div>
        <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">
          <button type="button" onClick={() => setOpen(false)} className={buttonClass.secondary}>
            {t.users.cancel}
          </button>
          <button type="submit" disabled={pending} className={buttonClass.primary}>
            {pending ? t.users.creating : t.users.create}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateUserPanel;
