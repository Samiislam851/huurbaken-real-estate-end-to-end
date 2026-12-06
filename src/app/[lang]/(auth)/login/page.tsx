import type { Metadata } from "next";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";
import { localizePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/server/i18n";
import { adminPath, afterLoginPath } from "@/lib/auth/access";
import { registerHref } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = (await getDictionary(locale)).auth.login;
  return {
    title: t.meta.title,
    description: t.meta.description,
    robots: { index: false, follow: true },
  };
}

export default async function LoginPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <AuthShell locale={locale} dict={dict}>
      <LoginForm
        t={dict.auth}
        registerHref={localizePath(locale, registerHref)}
        // No password reset flow yet: point to the contact details instead.
        forgotHref={localizePath(locale, "/#contact")}
        defaultRedirect={localizePath(locale, afterLoginPath)}
        staffRedirect={localizePath(locale, adminPath)}
      />
    </AuthShell>
  );
}
