"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/dictionary-type";
import { buttonClass, inputClass } from "./ui";
import { useAdminAction } from "./useAdminAction";

const LeadNoteForm = ({ t, leadId }: { t: Dictionary["admin"]; leadId: string }) => {
  const { run, pending, error } = useAdminAction(t.errors);
  const [body, setBody] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (await run(`/api/admin/leads/${leadId}/notes`, "POST", { body })) setBody("");
  };

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <label className="block">
        <span className="sr-only">{t.lead.notes}</span>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={3}
          maxLength={4000}
          placeholder={t.lead.notePlaceholder}
          className={`${inputClass} resize-y`}
        />
      </label>
      {error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
      <button type="submit" disabled={!body.trim() || pending} className={buttonClass.primary}>
        {t.lead.addNote}
      </button>
    </form>
  );
};

export default LeadNoteForm;
