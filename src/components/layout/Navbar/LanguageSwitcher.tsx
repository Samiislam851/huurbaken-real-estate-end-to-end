"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeCookie, localeLabels, locales, switchLocalePath, type Locale } from "@/i18n/config";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
}

function rememberLocale(locale: Locale) {
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

// EN | NL toggle. Links to the same page in the other language and
// remembers the choice in a cookie that the proxy reads on later visits.
// usePathname() must sit inside <Suspense> (Cache Components): on routes with dynamic params such
// as /account/properties/[id] the path isn't known while prerendering. Until it is, the toggle
// links to each language's homepage.
const LanguageSwitcher = (props: LanguageSwitcherProps) => (
  <Suspense fallback={<Toggle {...props} pathname={null} />}>
    <CurrentPageToggle {...props} />
  </Suspense>
);

const CurrentPageToggle = (props: LanguageSwitcherProps) => <Toggle {...props} pathname={usePathname()} />;

const Toggle = ({ locale, label, pathname }: LanguageSwitcherProps & { pathname: string | null }) => {
  return (
    <nav aria-label={label}>
      <ul className="flex items-center rounded-full bg-white/15 p-0.5 text-xs font-semibold">
        {locales.map((l) => {
          const active = l === locale;
          return (
            <li key={l}>
              <Link
                href={pathname ? switchLocalePath(pathname, l) : `/${l}`}
                hrefLang={l}
                lang={l}
                aria-current={active ? "true" : undefined}
                title={localeLabels[l].name}
                scroll={false}
                onClick={() => rememberLocale(l)}
                className={`block rounded-full px-2.5 py-1 leading-none transition-colors ${
                  active ? "bg-white text-brand" : "text-white hover:bg-white/20"
                }`}
              >
                <span aria-hidden>{localeLabels[l].short}</span>
                <span className="sr-only">{localeLabels[l].name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default LanguageSwitcher;
