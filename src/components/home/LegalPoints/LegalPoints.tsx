import GlassCard from "@/components/ui/GlassCard/GlassCard";
import { getDictionary, getLocale } from "@/server/i18n";

// German rules that matter when selling a tenanted property (§ 566, § 311b, § 577 BGB, Grundbuch).
const LegalPoints = async () => {
  const dict = await getDictionary(await getLocale());
  const t = dict.legal;

  return (
    <section id="legal" className="scroll-mt-16 relative isolate overflow-hidden bg-brandDark text-white">
      {/* Soft light blobs behind the glass cards — what the frosted glass blurs. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-[28rem] w-[28rem] rounded-full bg-brandLight/25 blur-3xl" />
        <div className="absolute top-1/3 right-[-8rem] h-[32rem] w-[32rem] rounded-full bg-brand/60 blur-3xl" />
        <div className="absolute bottom-[-10rem] left-1/3 h-[26rem] w-[26rem] rounded-full bg-brandLight/15 blur-3xl" />
      </div>

      <div className="px-5 md:px-16 py-20 md:py-28 max-w-[1600px] mx-auto">
        <div className="flex gap-2">
          <img src="/assets/images/icons/two-bars.svg" className="w-[60px]" alt="" />
          <h3 className="text-xl md:text-3xl my-2 font-semibold">{t.eyebrow}</h3>
        </div>
        <h2 className="text-2xl md:text-4xl lg:text-5xl md:py-5 font-medium md:font-bold">
          {t.titleLine1} <br />
          {t.titleLine2}
        </h2>
        <p className="pt-3 md:pt-0 md:w-2/3 text-white/80">{t.intro}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mt-12">
          {t.points.map((point) => (
            <GlassCard key={point.law} className="p-6 md:p-8">
              <p className="inline-block rounded-full border border-brandLight/30 bg-brandLight/15 px-3 py-1 text-sm font-semibold tracking-wide text-brandLight backdrop-blur-sm">
                {point.law}
              </p>
              <h3 className="text-xl md:text-2xl font-semibold pt-4 pb-2">{point.title}</h3>
              <p className="text-white/80">{point.body}</p>
            </GlassCard>
          ))}
        </div>

        <p className="pt-8 text-sm text-white/60">{t.disclaimer}</p>
      </div>
    </section>
  );
};

export default LegalPoints;
