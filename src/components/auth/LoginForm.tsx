"use client";

import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionary-type";
import { PasswordField, SubmitButton, TextField } from "./fields";

interface LoginFormProps {
  t: Dictionary["auth"];
  registerHref: string;
  forgotHref: string;
}

const LoginForm = ({ t, registerHref, forgotHref }: LoginFormProps) => {
  const l = t.login;

  return (
    <>
      <div className="rounded-2xl bg-white p-7 shadow-xl sm:p-10">
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-gray-900">{l.title}</h1>
          <p className="pt-1 text-gray-500">{l.subtitle}</p>
        </div>

        {/* No authentication yet: preventDefault keeps the password out of the URL. */}
        <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex flex-col gap-5">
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

          <div className="pt-2">
            <SubmitButton>{l.submit}</SubmitButton>
          </div>
        </form>
      </div>

      <p className="mx-auto mt-6 w-fit rounded-full bg-white/80 px-4 py-2 text-center text-gray-700 backdrop-blur">
        {l.newHere}{" "}
        <Link href={registerHref} className="font-medium text-gray-900 underline underline-offset-4 hover:text-brand">
          {l.createAccount}
        </Link>
      </p>
    </>
  );
};

export default LoginForm;
