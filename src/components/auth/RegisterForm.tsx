"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import type { Dictionary } from "@/i18n/dictionary-type";
import { safeCallbackUrl } from "@/lib/auth/access";
import { FormError, PasswordField, SubmitButton, TextField } from "./fields";

interface RegisterFormProps {
  t: Dictionary["auth"];
  loginHref: string;
  privacyHref: string;
  /** Where to go once the new account is signed in. */
  afterRegisterHref: string;
}

// Sign-up: name, email, password, optional phone (no email verification, per the system map).
// Creates the account via /api/auth/register, then signs in with NextAuth.
const RegisterForm = ({ t, loginHref, privacyHref, afterRegisterHref }: RegisterFormProps) => {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const r = t.register;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setPending(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        setError(res.status === 400 ? t.errors.registrationFailed : t.errors.generic);
        setPending(false);
        return;
      }

      const result = await signIn("credentials", { email: form.email, password: form.password, redirect: false });
      if (!result?.ok || result.error) throw new Error(result?.error ?? "sign-in failed");

      router.replace(safeCallbackUrl(new URLSearchParams(window.location.search).get("callbackUrl"), afterRegisterHref));
      router.refresh();
    } catch {
      setError(t.errors.generic);
      setPending(false);
    }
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

          <FormError message={error} />
          <SubmitButton pending={pending}>{pending ? t.creatingAccount : r.submit}</SubmitButton>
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
