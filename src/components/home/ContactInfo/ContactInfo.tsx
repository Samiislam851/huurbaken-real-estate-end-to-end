import Link from "next/link";
import PrimaryButton from "@/components/ui/buttons/PrimaryButton";
import { localizePath } from "@/i18n/config";
import { contact, sellHref } from "@/lib/site";
import { getDictionary, getLocale } from "@/server/i18n";

const ContactInfo = async () => {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.contactSection;

  return (
    <div id="contact" className="scroll-mt-16 border-t-brand border-t-2 pt-2">
      <div className="px-5 md:px-16 pt-16 max-w-[1600px] mx-auto text-center">
        <h2 className="text-2xl md:text-5xl font-medium md:font-bold">{t.title}</h2>
        <p className="pt-4 pb-8 md:w-1/2 mx-auto">
          {t.body}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pb-12 md:pb-16">
          <a href={`tel:${contact.phoneHref}`} className="inline-block">
            <PrimaryButton>
              <span className="uppercase">{dict.cta.callUs}</span>
            </PrimaryButton>
          </a>
          {/* Login required: signed-out visitors are sent to login and back to the form (proxy). */}
          <Link href={localizePath(locale, sellHref)} className="inline-block">
            <PrimaryButton shine>
              <span className="uppercase">{dict.cta.submitDetails}</span>
            </PrimaryButton>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3  mx-auto  px-5 md:px-16   max-w-[1600px]">
        <div className=" p-5 md:p-20">
          <div className="flex flex-col items-start justify-center gap-2 text-start w-fit mx-auto">
            <img src="/assets/images/icons/two-bars.svg" alt="" />
            <h3 className="text-brand md:text-2xl">{t.phone}</h3>
            <a href={`tel:${contact.phoneHref}`} className="md:text-2xl">
              {contact.phone}
            </a>
          </div>
        </div>
        <div className="md:border-x-2 md:border-x-brand p-5 md:p-20">
          <div className="flex flex-col items-start justify-center gap-2 text-start w-fit mx-auto">
            <img src="/assets/images/icons/two-bars.svg" alt="" />
            <h3 className="text-brand md:text-2xl">{t.email}</h3>
            <a href={`mailto:${contact.email}`} className="md:text-2xl">
              {contact.email}
            </a>
          </div>
        </div>
        <div className=" p-5 md:p-20">
          <div className="flex flex-col items-start justify-center gap-2 text-start w-fit mx-auto">
            <img src="/assets/images/icons/two-bars.svg" alt="" />
            <h3 className="text-brand md:text-2xl">{t.hours}</h3>
            <p className="md:text-2xl">{dict.contact.hours}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
