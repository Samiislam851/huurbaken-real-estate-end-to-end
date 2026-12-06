"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FiCheckCircle, FiHelpCircle, FiMail, FiPhone, FiXCircle } from "react-icons/fi";
import { MdApartment, MdBusiness, MdHouse, MdLocationCity } from "react-icons/md";
import type { Dictionary } from "@/i18n/dictionary-type";
import { contact } from "@/lib/site";
import {
  checkEligibility, eligibilitySchema, eligibilityStorageKey, needsUnitCount, postalCodePattern,
  propertyTypes, rentalStatuses, typePresets, type EligibilityAnswers, type EligibilityResult,
} from "@/lib/eligibility";

const typeIcons = { HOUSE: MdHouse, APARTMENT: MdApartment, BUILDING: MdBusiness, PORTFOLIO: MdLocationCity };
const resultStyles = {
  SUITABLE: { Icon: FiCheckCircle, color: "text-green-600 border-green-600" },
  UNSURE: { Icon: FiHelpCircle, color: "text-amber-500 border-amber-500" },
  UNLIKELY: { Icon: FiXCircle, color: "text-red-600 border-red-600" },
};
const optionClass = "flex items-center gap-3 rounded-lg border-2 p-4 text-left font-medium transition-colors hover:border-brand";

// Step-by-step eligibility check. Must be rendered inside <Suspense> (reads ?type=).
const EligibilityCheck = ({ t, submitHref }: { t: Dictionary["eligibilityPage"]; submitHref: string }) => {
  const preset = typePresets[useSearchParams().get("type") ?? ""];
  const single = preset?.length === 1 ? preset[0] : undefined;
  const [a, setA] = useState<Partial<EligibilityAnswers>>({ type: single, postalCode: "" });
  const [step, setStep] = useState(single ? 1 : 0);
  const [outcome, setOutcome] = useState<EligibilityResult | null>(null);

  // On landing, glide so the card sits in the middle of the screen (once).
  const lenis = useLenis();
  const card = useRef<HTMLFormElement>(null);
  const centered = useRef(false);
  useEffect(() => {
    if (!lenis || !card.current || centered.current) return;
    centered.current = true;
    const el = card.current;
    requestAnimationFrame(() => {
      const top = el.getBoundingClientRect().top + window.scrollY - Math.max(0, (window.innerHeight - el.offsetHeight) / 2);
      lenis.scrollTo(top, { immediate: lenis.prefersReducedMotion });
    });
  }, [lenis]);

  const steps: ("type" | "location" | "rental" | "units")[] = ["type", "location", "rental", ...(needsUnitCount(a.type) ? ["units" as const] : [])];
  const current = steps[step];
  const valid = { type: !!a.type, location: postalCodePattern.test(a.postalCode ?? ""), rental: !!a.rentalStatus, units: (a.units ?? 0) >= 1 }[current];

  const next = (patch: Partial<EligibilityAnswers> = {}) => {
    const answers = { ...a, ...patch };
    setA(answers);
    if (step < (needsUnitCount(answers.type) ? 3 : 2)) return setStep(step + 1);
    const parsed = eligibilitySchema.safeParse({ ...answers, units: needsUnitCount(answers.type) ? answers.units : 1 });
    if (!parsed.success) return;
    sessionStorage.setItem(eligibilityStorageKey, JSON.stringify(parsed.data));
    setOutcome(checkEligibility(parsed.data));
  };

  if (outcome) {
    const { Icon, color } = resultStyles[outcome.result];
    return (
      <div aria-live="polite" className={`rounded-2xl border-t-4 bg-white p-7 shadow-xl sm:p-10 ${color}`}>
        <Icon size={40} aria-hidden />
        <h2 className="pt-3 text-2xl md:text-3xl font-bold text-brandDark">{t.results[outcome.result]}</h2>
        <p className="pt-2 text-gray-700">{t.reasons[outcome.reason]}</p>
        {outcome.result === "UNLIKELY" && <p className="pt-2 text-gray-700">{t.thinkWrong}</p>}
        <div className="flex flex-wrap gap-3 pt-6">
          {outcome.result === "SUITABLE" ? (
            <Link href={submitHref} className="btn bg-brandDark hover:bg-brand text-white border-none">{t.startSubmission}</Link>
          ) : (
            <>
              <a href={`tel:${contact.phoneHref}`} className="btn bg-brandDark hover:bg-brand text-white border-none"><FiPhone /> {t.callUs}</a>
              <a href={`mailto:${contact.email}`} className="btn btn-outline"><FiMail /> {t.emailUs}</a>
            </>
          )}
          <button type="button" onClick={() => { setOutcome(null); setStep(0); }} className="btn btn-ghost">{t.changeAnswers}</button>
        </div>
      </div>
    );
  }

  const choice = (selected: boolean) => `${optionClass} ${selected ? "border-brand bg-brandPale" : "border-gray-200"}`;
  return (
    <form ref={card} onSubmit={(e) => { e.preventDefault(); if (valid) next(); }} aria-live="polite" className="rounded-2xl bg-white p-7 shadow-xl sm:p-10">
      <p className="text-sm text-gray-500">{t.stepOf.replace("{current}", `${step + 1}`).replace("{total}", `${steps.length}`)}</p>
      <progress className="progress progress-info w-full" value={step + 1} max={steps.length} />
      <h2 className="py-5 text-2xl md:text-3xl font-bold text-brandDark">{t.questions[current]}</h2>

      {current === "type" && (
        <div className="grid grid-cols-2 gap-3">
          {(preset && !single ? preset : propertyTypes).map((type) => {
            const Icon = typeIcons[type];
            return <button key={type} type="button" onClick={() => next({ type })} className={choice(a.type === type)}><Icon size={28} className="text-brand" aria-hidden />{t.types[type]}</button>;
          })}
        </div>
      )}
      {current === "location" && (
        <label className="block">
          <span className="mb-1.5 block text-sm text-gray-500">{t.postalCode}</span>
          <input autoFocus inputMode="numeric" autoComplete="postal-code" maxLength={5} value={a.postalCode} placeholder="10115"
            onChange={(e) => setA({ ...a, postalCode: e.target.value.replace(/\D/g, "") })} className="input input-bordered w-full" />
        </label>
      )}
      {current === "rental" && (
        <div className="grid gap-3 sm:grid-cols-2">
          {rentalStatuses.map((rentalStatus) => (
            <button key={rentalStatus} type="button" onClick={() => next({ rentalStatus })} className={choice(a.rentalStatus === rentalStatus)}>{t.rental[rentalStatus]}</button>
          ))}
        </div>
      )}
      {current === "units" && (
        <label className="block">
          <span className="mb-1.5 block text-sm text-gray-500">{t.units}</span>
          <input autoFocus type="number" min={1} max={10000} value={a.units ?? ""}
            onChange={(e) => setA({ ...a, units: e.target.value ? Number(e.target.value) : undefined })} className="input input-bordered w-full" />
        </label>
      )}

      <div className="flex justify-between pt-8">
        <button type="button" onClick={() => setStep(step - 1)} disabled={step === 0} className="btn btn-ghost">{t.back}</button>
        <button type="submit" disabled={!valid} className="btn bg-brandDark hover:bg-brand text-white border-none">{step === steps.length - 1 ? t.seeResult : t.next}</button>
      </div>
    </form>
  );
};

export default EligibilityCheck;
