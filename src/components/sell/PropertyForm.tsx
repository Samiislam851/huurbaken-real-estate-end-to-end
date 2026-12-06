"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary-type";
import { apiFetch } from "@/lib/auth/api-client";
import { eligibilityStorageKey, needsUnitCount, propertyTypes, rentalStatuses, type PropertyType } from "@/lib/eligibility";
import { formSteps, stepSchemas, type FormStep } from "@/lib/leads";
import FileUploads, { type UploadItem } from "./FileUploads";

type Values = {
  propertyType: string; addressLine: string; postalCode: string; city: string;
  rentalStatus: string; tenantCount: string; unitCount: string;
  estimatedValue: string; askingPrice: string; message: string;
  name: string; phone: string; consent: boolean; website: string;
};
type Owner = { id: string; name: string; email: string; phone: string | null };
interface Props {
  locale: Locale;
  owner: Owner;
  t: Dictionary["sellPage"];
  options: Pick<Dictionary["eligibilityPage"], "types" | "rental">;
  privacyHref: string;
  accountHref: string;
}

const steps = [...formSteps, "review"] as const;
type Step = (typeof steps)[number];
const draftKey = (ownerId: string) => `huurbaken.leadDraft.${ownerId}`;
const num = (s: string) => (s.trim() === "" ? undefined : Number(s));
const digits = (s: string) => s.replace(/\D/g, "");
const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, k) => `${values[k]}`);

/** Starting values: the saved draft, otherwise the eligibility answers; contact details from the account. */
function initialState(owner: Owner): { values: Values; files: UploadItem[] } {
  const values: Values = {
    propertyType: "", addressLine: "", postalCode: "", city: "", rentalStatus: "", tenantCount: "", unitCount: "",
    estimatedValue: "", askingPrice: "", message: "", name: owner.name, phone: owner.phone ?? "", consent: false, website: "",
  };
  try {
    const draft = JSON.parse(localStorage.getItem(draftKey(owner.id)) ?? "null");
    if (draft) return { values: { ...values, ...draft.values, consent: false }, files: draft.files ?? [] };
    const answers = JSON.parse(sessionStorage.getItem(eligibilityStorageKey) ?? "null");
    if (answers) Object.assign(values, { propertyType: answers.type, postalCode: answers.postalCode, rentalStatus: answers.rentalStatus, unitCount: needsUnitCount(answers.type) ? String(answers.units) : "" });
  } catch { /* ignore unreadable storage */ }
  return { values, files: [] };
}

/** The values one step validates (numbers parsed, irrelevant fields left out). */
function stepData(step: FormStep, v: Values, files: UploadItem[]) {
  const type = v.propertyType as PropertyType;
  return {
    property: { propertyType: v.propertyType, addressLine: v.addressLine, postalCode: v.postalCode, city: v.city },
    rental: { rentalStatus: v.rentalStatus, tenantCount: v.rentalStatus === "VACANT" ? undefined : num(v.tenantCount), unitCount: needsUnitCount(type) ? (num(v.unitCount) ?? 0) : undefined },
    info: { estimatedValue: num(v.estimatedValue), askingPrice: num(v.askingPrice), message: v.message.trim() || undefined },
    files: { files: files.filter((f) => f.status === "done").map((f) => ({ category: f.category, key: f.key!, fileName: f.fileName })) },
    owner: { name: v.name, phone: v.phone, consent: v.consent },
  }[step];
}

/** Field names with an error in this step (zod issue paths). */
const stepErrors = (step: FormStep, v: Values, files: UploadItem[]) => {
  const result = stepSchemas[step].safeParse(stepData(step, v, files));
  return new Set(result.success ? [] : result.error.issues.map((i) => String(i.path[0])));
};

// Multi-step property submission (plan §3). Renders only in the browser: it starts from browser storage.
const PropertyForm = (props: Props) => {
  const ready = useSyncExternalStore(() => () => {}, () => true, () => false);
  return ready ? <Wizard {...props} /> : <div className="h-96 rounded-2xl bg-white shadow-xl" />;
};

function Wizard({ locale, owner, t, options, privacyHref, accountHref }: Props) {
  const [start] = useState(() => initialState(owner));
  const [values, setValues] = useState(start.values);
  const [files, setFiles] = useState<UploadItem[]>(start.files.filter((f) => f.status === "done"));
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Set<string>>(new Set());
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const current: Step = steps[step];

  // Keep a local draft so an expired session or a closed tab doesn't lose the owner's work.
  useEffect(() => {
    if (reference) return;
    const { consent, website, ...rest } = values;
    void consent; void website;
    localStorage.setItem(draftKey(owner.id), JSON.stringify({ values: rest, files: files.filter((f) => f.status === "done") }));
  }, [values, files, owner.id, reference]);

  const set = (field: keyof Values) => (value: string | boolean) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => { const next = new Set(e); next.delete(field); return next; });
  };

  function next() {
    if (current === "review") return;
    if (current === "files" && files.some((f) => f.status !== "done")) return setFormError(t.errors.uploadsPending);
    const found = stepErrors(current, values, files);
    setErrors(found);
    setFormError(null);
    if (found.size === 0) setStep(step + 1);
  }

  async function submit() {
    // Re-check every step; jump to the first one with a problem.
    const bad = formSteps.findIndex((s) => stepErrors(s, values, files).size > 0);
    if (bad !== -1) { setStep(bad); setErrors(stepErrors(formSteps[bad], values, files)); return; }
    setPending(true);
    setFormError(null);
    const payload = Object.assign({ language: locale, website: values.website || undefined }, ...formSteps.map((s) => stepData(s, values, files)));
    const res = await apiFetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }).catch(() => null);
    setPending(false);
    if (res?.ok) {
      localStorage.removeItem(draftKey(owner.id));
      sessionStorage.removeItem(eligibilityStorageKey);
      setReference(((await res.json()) as { reference: string }).reference);
      return;
    }
    const code = res ? ((await res.json().catch(() => ({}))) as { error?: string }).error : undefined;
    setFormError(t.errors[code as "invalid_input" | "invalid_file" | "too_many"] ?? t.errors.server_error);
  }

  if (reference) {
    return (
      <div aria-live="polite" className="rounded-2xl border-t-4 border-green-600 bg-white p-7 shadow-xl sm:p-10">
        <FiCheckCircle size={40} className="text-green-600" aria-hidden />
        <h2 className="pt-3 text-2xl md:text-3xl font-bold text-brandDark">{t.success.title}</h2>
        <p className="pt-2 text-gray-700">{fill(t.success.body, { reference })}</p>
        <div className="flex flex-wrap gap-3 pt-6">
          <Link href={accountHref} className="btn bg-brandDark hover:bg-brand text-white border-none">{t.success.account}</Link>
          <button type="button" onClick={() => location.reload()} className="btn btn-ghost">{t.success.another}</button>
        </div>
      </div>
    );
  }

  const error = (field: keyof typeof t.errors) => errors.has(field) && <p role="alert" className="pt-1 text-xs text-red-600">{t.errors[field]}</p>;
  const input = (field: keyof Values & keyof typeof t.fields, props: { inputMode?: "numeric" | "tel"; autoComplete?: string; numeric?: boolean; maxLength?: number } = {}) => (
    <label className="block">
      <span className="mb-1.5 block text-sm text-gray-500">{t.fields[field]}</span>
      <input
        value={values[field] as string}
        onChange={(e) => set(field)(props.numeric ? digits(e.target.value) : e.target.value)}
        inputMode={props.inputMode} autoComplete={props.autoComplete} maxLength={props.maxLength}
        aria-invalid={errors.has(field)} className={`input input-bordered w-full ${errors.has(field) ? "input-error" : ""}`}
      />
      {error(field as keyof typeof t.errors)}
    </label>
  );
  const choices = (field: "propertyType" | "rentalStatus", list: readonly string[], labels: Record<string, string>) => (
    <fieldset>
      <legend className="mb-1.5 text-sm text-gray-500">{t.fields[field]}</legend>
      <div className="grid grid-cols-2 gap-3">
        {list.map((value) => (
          <button key={value} type="button" aria-pressed={values[field] === value} onClick={() => set(field)(value)}
            className={`rounded-lg border-2 p-3 text-left font-medium transition-colors hover:border-brand ${values[field] === value ? "border-brand bg-brandPale" : "border-gray-200"}`}>
            {labels[value]}
          </button>
        ))}
      </div>
      {error(field)}
    </fieldset>
  );
  const row = (label: string, value: ReactNode) => (
    <div className="flex justify-between gap-4 py-1"><dt className="text-gray-500">{label}</dt><dd className="text-right font-medium">{value || t.review.empty}</dd></div>
  );
  const euro = (s: string) => (s ? `€ ${Number(s).toLocaleString(locale)}` : "");

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (current === "review") void submit(); else next(); }} noValidate className="rounded-2xl bg-white p-7 shadow-xl sm:p-10">
      <p className="text-sm text-gray-500">{fill(t.stepOf, { current: step + 1, total: steps.length })}</p>
      <progress className="progress progress-info w-full" value={step + 1} max={steps.length} />
      <h2 className="py-5 text-2xl md:text-3xl font-bold text-brandDark">{t.steps[current]}</h2>

      <div className="flex flex-col gap-5">
        {current === "property" && (<>
          {choices("propertyType", propertyTypes, options.types)}
          {input("addressLine", { autoComplete: "street-address" })}
          <div className="grid gap-5 sm:grid-cols-2">
            {input("postalCode", { inputMode: "numeric", autoComplete: "postal-code", numeric: true, maxLength: 5 })}
            {input("city", { autoComplete: "address-level2" })}
          </div>
        </>)}
        {current === "rental" && (<>
          {choices("rentalStatus", rentalStatuses, options.rental)}
          {values.rentalStatus !== "VACANT" && input("tenantCount", { inputMode: "numeric", numeric: true, maxLength: 5 })}
          {needsUnitCount(values.propertyType as PropertyType) && input("unitCount", { inputMode: "numeric", numeric: true, maxLength: 5 })}
        </>)}
        {current === "info" && (<>
          <p className="text-sm text-gray-600">{t.hints.prices}</p>
          <div className="grid gap-5 sm:grid-cols-2">
            {input("estimatedValue", { inputMode: "numeric", numeric: true, maxLength: 10 })}
            {input("askingPrice", { inputMode: "numeric", numeric: true, maxLength: 10 })}
          </div>
          <label className="block">
            <span className="mb-1.5 block text-sm text-gray-500">{t.fields.message}</span>
            <textarea value={values.message} onChange={(e) => set("message")(e.target.value)} maxLength={5000} rows={5} className="textarea textarea-bordered w-full" />
            {error("message")}
          </label>
        </>)}
        {current === "files" && <FileUploads t={t.files} items={files} setItems={setFiles} />}
        {current === "owner" && (<>
          <p className="text-sm text-gray-600">{t.hints.owner}</p>
          {input("name", { autoComplete: "name" })}
          <div>
            <span className="mb-1.5 block text-sm text-gray-500">{t.fields.email}</span>
            <p className="font-medium">{owner.email}</p>
            <p className="text-xs text-gray-500">{t.hints.email}</p>
          </div>
          {input("phone", { inputMode: "tel", autoComplete: "tel" })}
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" checked={values.consent} onChange={(e) => set("consent")(e.target.checked)} className="checkbox checkbox-sm mt-0.5" />
            <span>{t.fields.consentBefore} <Link href={privacyHref} target="_blank" className="underline">{t.fields.privacyLink}</Link>.</span>
          </label>
          {error("consent")}
          {/* Honeypot: hidden from people, often filled in by bots. */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden value={values.website} onChange={(e) => set("website")(e.target.value)} className="hidden" />
        </>)}
        {current === "review" && (
          <dl className="divide-y divide-gray-100 text-sm">
            {formSteps.map((s, i) => (
              <div key={s} className="py-3">
                <div className="flex items-center justify-between pb-1">
                  <h3 className="font-semibold text-brandDark">{t.steps[s]}</h3>
                  <button type="button" onClick={() => setStep(i)} className="btn btn-link btn-xs">{t.review.edit}</button>
                </div>
                {s === "property" && (<>
                  {row(t.fields.propertyType, options.types[values.propertyType as PropertyType])}
                  {row(t.fields.addressLine, `${values.addressLine}, ${values.postalCode} ${values.city}`)}
                </>)}
                {s === "rental" && (<>
                  {row(t.fields.rentalStatus, options.rental[values.rentalStatus as keyof typeof options.rental])}
                  {values.rentalStatus !== "VACANT" && row(t.fields.tenantCount, values.tenantCount)}
                  {needsUnitCount(values.propertyType as PropertyType) && row(t.fields.unitCount, values.unitCount)}
                </>)}
                {s === "info" && (<>
                  {row(t.fields.estimatedValue, euro(values.estimatedValue))}
                  {row(t.fields.askingPrice, euro(values.askingPrice))}
                  {row(t.fields.message, values.message.trim())}
                </>)}
                {s === "files" && row(t.steps.files, fill(t.review.files, { count: files.length }))}
                {s === "owner" && (<>
                  {row(t.fields.name, values.name)}
                  {row(t.fields.email, owner.email)}
                  {row(t.fields.phone, values.phone)}
                </>)}
              </div>
            ))}
          </dl>
        )}
      </div>

      {formError && <p role="alert" className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{formError}</p>}
      <div className="flex justify-between pt-8">
        <button type="button" onClick={() => { setStep(step - 1); setFormError(null); }} disabled={step === 0 || pending} className="btn btn-ghost">{t.back}</button>
        <button type="submit" disabled={pending} aria-busy={pending} className="btn bg-brandDark hover:bg-brand text-white border-none">
          {current === "review" ? (pending ? t.submitting : t.submit) : t.next}
        </button>
      </div>
    </form>
  );
}

export default PropertyForm;
