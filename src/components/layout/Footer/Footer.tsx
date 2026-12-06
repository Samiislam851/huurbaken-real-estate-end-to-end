import ScrollToTopButton from "./ScrollToTopButton";
import Link from "next/link";
import { contact, navLinks } from "@/lib/site";
import { localizePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";

const Footer = async () => {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.footer;

  return (
    <footer className="  bg-brandDark pb-5 pt-10 md:pt-20 text-white">
      <div className="grid md:grid-cols-4 grid-cols-1  mx-auto  px-5 md:px-16 gap-10   max-w-[1600px]">
        <div>
          <div className="flex justify-start pb-5">
            <div className="flex gap-2 w-fit justify-center  items-center">
              <div className="h-auto basis-1/2 ">
                <img className="h-[40px]  w-[40px] float-end" src="/assets/images/logo.svg" alt="" />
              </div>
              <span className="basis-1/2 font-semibold text-5xl">Huurbaken</span>
            </div>
          </div>
          <p className="py-2">{t.tagline}</p>
        </div>

        <div>
          <h3 className="text-2xl">{t.navigation}</h3>
          <ul className="my-2">
            {navLinks.map((link) => (
              <li className="flex gap-2 my-3" key={link.key}>
                <img src="/assets/images/icons/circlePoint.svg" className="w-[20px]" alt="" />
                <Link href={localizePath(locale, link.href)}>{dict.nav.links[link.key]}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-2xl">{t.whatWeBuy}</h3>
          <ul className="my-2">
            {t.propertyTypes.map((type) => (
              <li className="flex gap-2 my-3" key={type}>
                <img src="/assets/images/icons/circlePoint.svg" className="w-[20px]" alt="" /> <p>{type}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-2xl">{t.contact}</h3>
          <ul className="my-2">
            <li className="my-3">
              <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a>
            </li>
            <li className="my-3">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li className="my-3">{dict.contact.hours}</li>
          </ul>
        </div>
      </div>

      <div className="w-full relative border-t mt-10 border-t-gray-700">
        <ScrollToTopButton label={t.backToTop} />
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 py-10 text-white">
        <p>© 2026 Huurbaken. {t.rights}</p>
        <Link href={localizePath(locale, "/privacy")} className="underline-offset-4 hover:underline hover:text-brandLight">
          {t.privacy}
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
