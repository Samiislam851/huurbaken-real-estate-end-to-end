import type { ReactNode } from "react";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import LanguageSwitcher from "@/components/layout/Navbar/LanguageSwitcher";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary-type";

// Full-page background photo for login and register.
export const AUTH_BACKGROUND = "/assets/images/auth-frankfurt-skyline.jpg";

interface AuthShellProps {
  locale: Locale;
  dict: Dictionary;
  children: ReactNode;
}

const AuthShell = ({ locale, dict, children }: AuthShellProps) => {
  const home = localizePath(locale, "/");

  return (
    <main
      className="flex min-h-screen flex-col bg-cover bg-center p-5 sm:p-10 lg:p-14"
      style={{ backgroundImage: `url('${AUTH_BACKGROUND}')` }}
    >
      <div className="flex items-center justify-between gap-4">
        <Link href={home} className="flex items-center gap-2 md:gap-3">
          <img className="h-10 w-10 md:h-12 md:w-12" src="/assets/images/logo.svg" alt="" />
          <span className="text-brand font-extrabold uppercase text-2xl md:text-3xl leading-none tracking-wide">
            Huurbaken
          </span>
        </Link>
        <div className="rounded-full bg-brandDark/70 p-1 backdrop-blur">
          <LanguageSwitcher locale={locale} label={dict.nav.language} />
        </div>
      </div>

      <div className="flex flex-1 items-center py-10 lg:py-12">
        <div className="w-full max-w-md mx-auto lg:mx-0 lg:ms-8 xl:ms-16">{children}</div>
      </div>

      <Link
        href={home}
        className="inline-flex w-fit items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-sm font-medium text-brandDark backdrop-blur hover:text-brand"
      >
        <FiArrowLeft aria-hidden />
        {dict.auth.backToSite}
      </Link>
    </main>
  );
};

export default AuthShell;
