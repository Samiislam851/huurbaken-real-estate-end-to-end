"use client";

import { useState } from "react";
import Link from "next/link";
import { FaFacebook, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";
import { FiClock, FiLogOut, FiMapPin, FiMenu, FiPhone, FiUser, FiX } from "react-icons/fi";
import { signOut } from "next-auth/react";
import { accountHref, contact, loginHref, navLinks, socials } from "@/lib/site";
import { useCurrentUser } from "@/lib/auth/use-current-user";
import { adminPath } from "@/lib/auth/access";
import { ADMIN_AREA, canAny } from "@/lib/auth/permissions";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary-type";
import LanguageSwitcher from "./LanguageSwitcher";

const socialLinks = [
  { label: "Facebook", href: socials.facebook, Icon: FaFacebook },
  { label: "Twitter", href: socials.twitter, Icon: FaTwitter },
  { label: "YouTube", href: socials.youtube, Icon: FaYoutube },
  { label: "LinkedIn", href: socials.linkedin, Icon: FaLinkedin },
];

interface NavbarProps {
  locale: Locale;
  dict: Dictionary["nav"];
  hours: string;
}

const Navbar = ({ locale, dict, hours }: NavbarProps) => {
  const [open, setOpen] = useState(false);
  // The menu slides open/closed from the toggle button, but closes instantly
  // when a link is tapped, so the smooth scroll to the section lands exactly.
  const [animateMenu, setAnimateMenu] = useState(true);
  const toggleMenu = () => {
    setAnimateMenu(true);
    setOpen(!open);
  };
  const closeMenuForLink = () => {
    setAnimateMenu(false);
    setOpen(false);
  };
  const localHref = (path: string) => localizePath(locale, path);
  const { isAuthenticated, user } = useCurrentUser();
  // Staff and admins get a link to the dashboard instead of the owner account page.
  const isStaff = canAny(user?.permissions, ADMIN_AREA);
  const accountLink = isStaff ? adminPath : accountHref;
  const accountLabel = isStaff ? dict.dashboard : dict.account;
  const logOut = () => {
    closeMenuForLink();
    signOut({ callbackUrl: localHref("/") });
  };

  return (
    <header className="relative z-50 shadow-md">
      {/* Top info bar */}
      <div className="bg-brand text-white text-sm">
        <div className="max-w-[1600px] mx-auto px-5 md:px-16 py-2.5 flex items-center justify-between gap-4">
          <ul className="flex items-center gap-x-6 gap-y-1 flex-wrap">
            <li className="hidden md:flex items-center gap-2">
              <FiMapPin aria-hidden className="shrink-0" />
              {contact.address}
            </li>
            <li>
              <a href={`tel:${contact.phoneHref}`} className="flex items-center gap-2 hover:text-brandLight">
                <FiPhone aria-hidden className="shrink-0" />
                {contact.phone}
              </a>
            </li>
            <li className="hidden sm:flex items-center gap-2">
              <FiClock aria-hidden className="shrink-0" />
              {hours}
            </li>
          </ul>
          <div className="flex items-center gap-4 md:gap-6">
            <ul className="hidden sm:flex items-center gap-4">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} aria-label={label} className="block hover:text-brandLight transition-colors">
                    <Icon size={16} />
                  </a>
                </li>
              ))}
            </ul>
            <LanguageSwitcher locale={locale} label={dict.language} />
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="bg-white">
        <div className="max-w-[1600px] mx-auto px-5 md:px-16 py-3 md:py-4 flex items-center justify-between gap-6">
          <Link
            href={localHref("/#top")}
            className="flex items-center gap-2 md:gap-3 shrink-0"
            onClick={closeMenuForLink}
          >
            <img className="h-10 w-10 md:h-12 md:w-12" src="/assets/images/logo.svg" alt="" />
            <span className="text-brand font-extrabold uppercase text-2xl md:text-3xl leading-none tracking-wide">
              Huurbaken
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label={dict.mainNav}>
            <ul className="flex items-center gap-5 xl:gap-8">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <Link href={localHref(link.href)} className="whitespace-nowrap text-base xl:text-lg text-gray-800 hover:text-brand transition-colors">
                    {dict.links[link.key]}
                  </Link>
                </li>
              ))}
            </ul>
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link
                  href={localHref(accountLink)}
                  className="inline-flex items-center gap-2 whitespace-nowrap text-base xl:text-lg bg-brandLight hover:bg-brand text-white px-5 xl:px-6 py-2.5 rounded-md transition-colors"
                >
                  <FiUser aria-hidden />
                  {accountLabel}
                </Link>
                <button
                  type="button"
                  onClick={logOut}
                  title={dict.logout}
                  className="inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-gray-700 hover:text-brand transition-colors"
                >
                  <FiLogOut aria-hidden size={18} />
                  <span className="sr-only xl:not-sr-only">{dict.logout}</span>
                </button>
              </div>
            ) : (
              <Link
                href={localHref(loginHref)}
                className="whitespace-nowrap text-base xl:text-lg bg-brandLight hover:bg-brand text-white px-5 xl:px-7 py-2.5 rounded-md transition-colors"
              >
                {dict.login}
              </Link>
            )}
          </nav>

          <button
            type="button"
            aria-label={open ? dict.closeMenu : dict.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={toggleMenu}
            className="lg:hidden p-2 -me-2 text-brand"
          >
            {open ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>

        {/* Mobile / tablet menu */}
        <nav
          id="mobile-menu"
          aria-label={dict.mobileNav}
          className={`lg:hidden overflow-hidden ${animateMenu ? "transition-[max-height] duration-300 ease-in-out" : ""} ${
            open ? "max-h-[500px]" : "max-h-0"
          }`}
        >
          <ul className="px-5 md:px-16 pb-5 flex flex-col border-t border-gray-100">
            {navLinks.map((link) => (
              <li key={link.key}>
                <Link
                  href={localHref(link.href)}
                  onClick={closeMenuForLink}
                  className="block py-3 text-lg text-gray-800 hover:text-brand border-b border-gray-100"
                >
                  {dict.links[link.key]}
                </Link>
              </li>
            ))}
            <li className="pt-4 flex flex-col gap-2">
              {isAuthenticated ? (
                <>
                  <Link
                    href={localHref(accountLink)}
                    onClick={closeMenuForLink}
                    className="flex items-center justify-center gap-2 text-lg bg-brandLight hover:bg-brand text-white px-7 py-2.5 rounded-md transition-colors"
                  >
                    <FiUser aria-hidden />
                    {accountLabel}
                  </Link>
                  <button
                    type="button"
                    onClick={logOut}
                    className="flex items-center justify-center gap-2 text-lg text-gray-700 hover:text-brand px-7 py-2.5 rounded-md border border-gray-200 transition-colors"
                  >
                    <FiLogOut aria-hidden />
                    {dict.logout}
                  </button>
                </>
              ) : (
                <Link
                  href={localHref(loginHref)}
                  onClick={closeMenuForLink}
                  className="block text-center text-lg bg-brandLight hover:bg-brand text-white px-7 py-2.5 rounded-md transition-colors"
                >
                  {dict.login}
                </Link>
              )}
            </li>
          </ul>
        </nav>
      </div>
      </header>
  );
};

export default Navbar;
