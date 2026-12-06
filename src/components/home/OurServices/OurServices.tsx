import ArrowLineLeft from "@/components/ui/decorations/ArrowLineLeft";
import ServicesComponent from "@/components/home/ServicesComponent/ServicesComponent";
import { localizePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/server/i18n";
import { eligibilityHref } from "@/lib/site";

// Same order as `whatWeBuy.items` in the dictionaries.
const images = ["/assets/images/house.png", "/assets/images/interior.png", "/assets/images/homedecor.png"];

const OurServices = async () => {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.whatWeBuy;
  // "Check mine" opens the eligibility check with the card's property type preselected (same order as t.items).
  const ctaHrefs = ["house", "apartment", "building-or-portfolio"].map((type) => `${localizePath(locale, eligibilityHref)}?type=${type}`);

  return (
    <div id="what-we-buy" className="scroll-mt-16 px-5 md:px-16   max-w-[1600px] mx-auto">
      <div className="relative my-24  z-[100]">
        <div className="absolute scale-[.4] md:scale-100 right-[-80%] top-[-10%]  md:right-[-10%] z-[-100]">
          <div className=" md:w-full">
            <ArrowLineLeft />
          </div>
        </div>

        <div className="z-[100] ">
          <div className="flex gap-2">
            <img src="/assets/images/icons/two-bars.svg" className="w-[60px]" alt="" />
            <h3 className="text-xl md:text-3xl font-semibold z-10">{t.eyebrow}</h3>
          </div>

          <h2 className="text-2xl md:text-5xl md:py-5 font-medium md:font-bold">
            {t.titleLine1} <br />
            {t.titleLine2}
          </h2>

          <div className="grid grid-cols-1  pt-10 md:grid-cols-3 gap-5">
            {t.items.map((item, index) => (
              <ServicesComponent
                key={index}
                data={{ ...item, image: images[index] }}
                index={index + 1}
                ctaHref={ctaHrefs[index]}
                ctaLabel={dict.cta.checkSuitability}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurServices;
