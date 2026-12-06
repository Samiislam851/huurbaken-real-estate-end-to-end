"use client";

import { useId } from "react";
import type { Dictionary } from "@/i18n/dictionary-type";
import { ROLES, type Role } from "@/lib/auth/roles";
import { fmt } from "./format";
import { buttonClass, inputClass } from "./ui";
import { useAdminAction } from "./useAdminAction";

interface UserRowActionsProps {
  t: Dictionary["admin"];
  user: { id: string; name: string; role: Role; isActive: boolean };
  isSelf: boolean;
}

// Role change + block/unblock for one user row. The server enforces the safeguards
// (no self-changes, at least one active administrator).
const UserRowActions = ({ t, user, isSelf }: UserRowActionsProps) => {
  const { run, pending, error } = useAdminAction(t.errors);
  const id = useId();

  if (isSelf) return <span className="text-xs text-slate-400">—</span>;

  const toggleActive = () => {
    if (user.isActive && !window.confirm(fmt(t.users.confirmBlock, { name: user.name }))) return;
    run(`/api/admin/users/${user.id}`, "PATCH", { isActive: !user.isActive });
  };

  return (
    <div className="flex flex-col items-end gap-1.5">
      <div className="flex items-center justify-end gap-2">
        <label htmlFor={id} className="sr-only">
          {t.users.role} — {user.name}
        </label>
        <select
          id={id}
          value={user.role}
          disabled={pending}
          onChange={(e) => run(`/api/admin/users/${user.id}`, "PATCH", { roleKey: e.target.value })}
          className={`${inputClass} w-36 py-1.5`}
        >
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {t.roleNames[r]}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={toggleActive}
          disabled={pending}
          className={user.isActive ? buttonClass.danger : `${buttonClass.secondary} px-3 py-1.5`}
        >
          {user.isActive ? t.users.block : t.users.unblock}
        </button>
      </div>
      {error && (
        <p role="alert" className="max-w-xs text-right text-xs text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
};

export default UserRowActions;
