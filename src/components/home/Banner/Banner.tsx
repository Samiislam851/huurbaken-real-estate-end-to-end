import { FiCheckCircle } from "react-icons/fi";
import MagneticCtaButton from "@/components/ui/buttons/MagneticCtaButton";
import { eligibilityHref } from "@/lib/site";
import { localizePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/server/i18n";

const Banner = async () => {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.banner;

  return (
    <section
      style={{ backgroundImage: `url('/assets/images/banner-header.jpeg')` }}
      className="bg-cover bg-center bg-no-repeat"
    >
      <div className="bg-gradient-to-r from-brandDark/80 via-brandDark/45 via-30% to-transparent to-70%">
        <div className=" text-white h-fit py-20 px-5 md:px-16  max-w-[1600px] mx-auto ">
          <div className="flex justify-start  items-center gap-2">
            <div>
              <div className="border-brandLight appear-animation border-2 w-14 md:w-20 h-0"></div>
            </div>

            <div className="text-2xl md:text-4xl  md:font-semibold appear-animation ">{t.eyebrow}</div>
          </div>
          <div className="py-5">
            <h1 className="md:font-bold text-3xl md:text-5xl flex flex-col gap-2">
              <span className="pb-3 md:pb-5 appear-animation1">{t.titleLine1}</span>
              <span className="appear-animation1">{t.titleLine2}</span>
            </h1>
          </div>
          <p className="md:w-1/2  w-3/4 pt-3 pb-8 appear-animation1-2">
            {t.body}
          </p>

          <div className="appear-animation">
            <MagneticCtaButton className="shine" href={localizePath(locale, eligibilityHref)}>{dict.cta.assess}</MagneticCtaButton>
          </div>

          <ul className="appear-animation1-2 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-3 pt-10">
            {t.trust.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm md:text-base">
                <FiCheckCircle aria-hidden className="shrink-0 text-brandLight" size={20} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Banner;
