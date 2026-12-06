import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import RegisterForm from "@/components/auth/RegisterForm";
import { localizePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";
import { afterLoginPath } from "@/lib/auth/access";
import { loginHref } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).auth.register;
  return {
    title: t.meta.title,
    description: t.meta.description,
    robots: { index: false, follow: true },
  };
}

export default async function RegisterPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <AuthShell locale={locale} dict={dict}>
      <RegisterForm
        t={dict.auth}
        loginHref={localizePath(locale, loginHref)}
        privacyHref={localizePath(locale, "/privacy")}
        afterRegisterHref={localizePath(locale, afterLoginPath)}
      />
    </AuthShell>
  );
}
