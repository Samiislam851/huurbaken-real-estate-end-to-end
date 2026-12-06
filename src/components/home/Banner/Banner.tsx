import Link from "next/link";
import PrimaryButton from "@/components/ui/buttons/PrimaryButton";
import { primaryCtaHref } from "@/lib/site";
import { localizePath } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/server";

const Banner = async () => {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.banner;

  return (
    <section
      style={{ backgroundImage: `url('/assets/images/banner-header.jpeg')` }}
      className="bg-cover bg-center bg-no-repeat"
    >
      <div className="bg-gradient-to-r from-brandDark/90 via-brandDark/60 to-transparent">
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

          <span className="appear-animation">
            <Link href={localizePath(locale, primaryCtaHref)} className="inline-block">
              <PrimaryButton>
                <span className="uppercase">{dict.cta.discuss}</span>
              </PrimaryButton>
            </Link>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Banner;
