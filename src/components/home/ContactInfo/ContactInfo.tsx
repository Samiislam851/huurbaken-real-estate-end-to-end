import PrimaryButton from "@/components/ui/buttons/PrimaryButton";
import { contact } from "@/lib/site";
import { getDictionary } from "@/i18n/server";

const ContactInfo = async () => {
  const dict = await getDictionary();
  const t = dict.contactSection;

  return (
    <div id="contact" className="scroll-mt-16 border-t-brand border-t-2 pt-2 mt-24">
      <div className="px-5 md:px-16 pt-16 max-w-[1600px] mx-auto text-center">
        <h2 className="text-2xl md:text-5xl font-medium md:font-bold">{t.title}</h2>
        <p className="pt-4 pb-8 md:w-1/2 mx-auto">
          {t.body}
        </p>
        <a href={`mailto:${contact.email}?subject=${encodeURIComponent(t.emailSubject)}`} className="inline-block">
          <PrimaryButton>
            <span className="uppercase">{dict.cta.discuss}</span>
          </PrimaryButton>
        </a>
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
