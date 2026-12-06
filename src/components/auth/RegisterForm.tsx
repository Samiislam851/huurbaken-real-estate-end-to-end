"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionary-type";
import { PasswordField, PreviewNotice, SubmitButton, TextField } from "./fields";

interface RegisterFormProps {
  t: Dictionary["auth"];
  loginHref: string;
  privacyHref: string;
}

// Owner sign-up: name, email, password, optional phone (no email verification, per the system map).
// UI only: the submit handler is a placeholder until authentication is chosen.
const RegisterForm = ({ t, loginHref, privacyHref }: RegisterFormProps) => {
  const [submitted, setSubmitted] = useState(false);
  const r = t.register;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <div className="rounded-2xl bg-white p-7 shadow-xl sm:p-10">
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-gray-900">{r.title}</h1>
          <p className="pt-1 text-gray-500">{r.subtitle}</p>
        </div>

        <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
          <TextField id="name" label={r.name} autoComplete="name" placeholder={r.namePlaceholder} required />
          <TextField
            id="email"
            label={r.email}
            type="email"
            autoComplete="email"
            placeholder={r.emailPlaceholder}
            required
          />
          <TextField id="phone" label={r.phone} type="tel" autoComplete="tel" placeholder={r.phonePlaceholder} />
          <PasswordField
            id="password"
            label={r.password}
            autoComplete="new-password"
            placeholder={r.passwordPlaceholder}
            minLength={8}
            required
            showLabel={t.showPassword}
            hideLabel={t.hidePassword}
          />

          <p className="text-sm text-gray-500">
            {r.privacyBefore}{" "}
            <Link href={privacyHref} className="font-medium text-gray-700 underline underline-offset-4 hover:text-brand">
              {r.privacyLink}
            </Link>
            .
          </p>

          <SubmitButton>{r.submit}</SubmitButton>
          {submitted && <PreviewNotice message={t.notConnected} />}
        </form>
      </div>

      <p className="mx-auto mt-6 w-fit rounded-full bg-white/80 px-4 py-2 text-center text-gray-700 backdrop-blur">
        {r.haveAccount}{" "}
        <Link href={loginHref} className="font-medium text-gray-900 underline underline-offset-4 hover:text-brand">
          {r.signIn}
        </Link>
      </p>
    </>
  );
};

export default RegisterForm;
