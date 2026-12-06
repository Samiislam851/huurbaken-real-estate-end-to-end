"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSession, signIn } from "next-auth/react";
import type { Dictionary } from "@/i18n/dictionary-type";
import { safeCallbackUrl } from "@/lib/auth/access";
import { ADMIN_AREA, canAny } from "@/lib/auth/permissions";
import { FormError, PasswordField, SubmitButton, TextField } from "./fields";

interface LoginFormProps {
  t: Dictionary["auth"];
  registerHref: string;
  forgotHref: string;
  /** Where to go after signing in when the URL has no (safe) ?callbackUrl=. */
  defaultRedirect: string;
  /** Same, for staff and admins (users who can open the admin area). */
  staffRedirect: string;
}

const LoginForm = ({ t, registerHref, forgotHref, defaultRedirect, staffRedirect }: LoginFormProps) => {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const l = t.login;
  // The proxy adds ?callbackUrl= when a protected page sent the visitor here (false during server render).
  const redirected = useSyncExternalStore(() => () => {}, () => new URLSearchParams(window.location.search).has("callbackUrl"), () => false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setPending(true);
    setError(null);

    const result = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    }).catch(() => null); // a thrown signIn() must not leave the form stuck on "Signing in…"

    if (result?.ok && !result.error) {
      // ?callbackUrl= is set by the proxy when a protected page sent the visitor here.
      const callbackUrl = new URLSearchParams(window.location.search).get("callbackUrl");
      const permissions = (await getSession())?.user.permissions;
      router.replace(safeCallbackUrl(callbackUrl, canAny(permissions, ADMIN_AREA) ? staffRedirect : defaultRedirect));
      router.refresh();
      return;
    }

    setPending(false);
    setError(result?.error === "CredentialsSignin" ? t.errors.invalidCredentials : t.errors.generic);
  };

  return (
    <>
      <div className="rounded-2xl bg-white p-7 shadow-xl sm:p-10">
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-gray-900">{l.title}</h1>
          <p className="pt-1 text-gray-500">{l.subtitle}</p>
        </div>
        {redirected && <p role="status" className="mt-6 rounded-lg bg-brandPale px-4 py-3 text-center text-sm text-brandDark">{l.loginFirst}</p>}

        <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
          <TextField
            id="email"
            label={l.email}
            type="email"
            autoComplete="email"
            placeholder={l.emailPlaceholder}
            required
          />
          <div className="flex flex-col gap-3">
            <PasswordField
              id="password"
              label={l.password}
              autoComplete="current-password"
              placeholder={l.passwordPlaceholder}
              required
              showLabel={t.showPassword}
              hideLabel={t.hidePassword}
            />
            <Link
              href={forgotHref}
              className="self-end text-sm font-medium text-gray-700 underline underline-offset-4 hover:text-brand"
            >
              {l.forgot}
            </Link>
          </div>

          <FormError message={error} />
          <div className="pt-2">
            <SubmitButton pending={pending}>{pending ? t.signingIn : l.submit}</SubmitButton>
          </div>
        </form>
      </div>

      <p className="mx-auto mt-6 w-fit rounded-full bg-white/80 px-4 py-2 text-center text-gray-700 backdrop-blur">
        {l.newHere}{" "}
        <Link href={registerHref} onClick={(e) => { e.preventDefault(); router.push(registerHref + window.location.search); }} className="font-medium text-gray-900 underline underline-offset-4 hover:text-brand">
          {l.createAccount}
        </Link>
      </p>
    </>
  );
};

export default LoginForm;
