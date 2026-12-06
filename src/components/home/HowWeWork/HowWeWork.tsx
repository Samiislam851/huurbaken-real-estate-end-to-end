import ArrowLineRight from "@/components/ui/decorations/ArrowLineRight";
import HowWeWorkChildrenComponent from "@/components/home/HowWeWorkChildrenComponent/HowWeWorkChildrenComponent";
import { getDictionary } from "@/i18n/server";

// Same order as `howItWorks.steps` in the dictionaries.
const images = [
  "/assets/images/visit-project.png",
  "/assets/images/planningDesign.png",
  "/assets/images/project-sketch.png",
  "/assets/images/startworking.png",
];

const HowWeWork = async () => {
  const t = (await getDictionary()).howItWorks;

  return (
    <div id="how-it-works" className="scroll-mt-16 bg-brandDark text-white py-10">
      <div className="px-5 md:px-16   max-w-[1600px] mx-auto">
        <div className="flex justify-center">
          <div className="basis-[30%] md:basis-1/2">
            <div className="scale-50 md:scale-100">
              <ArrowLineRight />
            </div>
          </div>

          <div className="basis-[70%] md:basis-1/2 bottom-10   px-5 lg:px-16   max-w-[1600px] mx-auto">
            <div className="flex gap-2">
              <img src="/assets/images/icons/two-bars.svg" className="w-[60px]" alt="" />
              <h3 className="text-xl md:text-3xl my-2 font-semibold z-10">{t.eyebrow}</h3>
            </div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl md:py-5 font-medium md:font-bold">
              {t.titleLine1} <br />
              {t.titleLine2}
            </h2>
          </div>
        </div>

        <div className="relative pt-16">
          <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4 z-[100]">
            {t.steps.map((step, i) => (
              <HowWeWorkChildrenComponent key={i} i={i + 1} data={{ ...step, image: images[i] }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowWeWork;
