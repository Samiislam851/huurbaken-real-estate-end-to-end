"use client";

import { useState } from "react";
import Link from "next/link";
import { FaFacebook, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";
import { FiClock, FiMapPin, FiMenu, FiPhone, FiX } from "react-icons/fi";
import { contact, loginHref, navLinks, socials } from "@/lib/site";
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
  const localHref = (path: string) => localizePath(locale, path);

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
            onClick={() => setOpen(false)}
          >
            <img className="h-10 w-10 md:h-12 md:w-12" src="/assets/images/logo.svg" alt="" />
            <span className="text-brand font-extrabold uppercase text-2xl md:text-3xl leading-none tracking-wide">
              Huurbaken
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label={dict.mainNav}>
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <Link href={localHref(link.href)} className="text-lg text-gray-800 hover:text-brand transition-colors">
                    {dict.links[link.key]}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={localHref(loginHref)}
              className="text-lg bg-brandLight hover:bg-brand text-white px-7 py-2.5 rounded-md transition-colors"
            >
              {dict.login}
            </Link>
          </nav>

          <button
            type="button"
            aria-label={open ? dict.closeMenu : dict.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 -me-2 text-brand"
          >
            {open ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>

        {/* Mobile / tablet menu */}
        <nav
          id="mobile-menu"
          aria-label={dict.mobileNav}
          className={`lg:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out ${
            open ? "max-h-[500px]" : "max-h-0"
          }`}
        >
          <ul className="px-5 md:px-16 pb-5 flex flex-col border-t border-gray-100">
            {navLinks.map((link) => (
              <li key={link.key}>
                <Link
                  href={localHref(link.href)}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-lg text-gray-800 hover:text-brand border-b border-gray-100"
                >
                  {dict.links[link.key]}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <Link
                href={localHref(loginHref)}
                onClick={() => setOpen(false)}
                className="block text-center text-lg bg-brandLight hover:bg-brand text-white px-7 py-2.5 rounded-md transition-colors"
              >
                {dict.login}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
