import { getDictionary, getLocale } from "@/server/i18n";
import CountUpNumber from "./CountUpNumber";

// PLACEHOLDER figures: replace with real numbers before launch.
const KeyFigures = async () => {
  const t = (await getDictionary(await getLocale())).keyFigures;

  return (
    <section aria-label={t.label} className="relative isolate overflow-hidden bg-brand text-white">
      {/* Decorative house drawings, faint in the background. */}
      <img
        src="/assets/images/house2.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -left-6 top-1/2 -z-10 w-40 -translate-y-1/2 opacity-10 invert md:w-56"
      />
      <img
        src="/assets/images/home-decor2.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-6 bottom-0 -z-10 w-40 opacity-10 invert md:w-56"
      />

      <ul className="mx-auto grid max-w-[1600px] grid-cols-2 gap-x-6 gap-y-10 px-5 py-16 md:grid-cols-4 md:px-16 md:py-20">
        {t.items.map((item) => (
          <li key={item.label} className="text-center">
            <p className="text-5xl font-bold md:text-7xl tabular-nums">
              <CountUpNumber value={item.value} suffix={item.suffix} />
            </p>
            <p className="mx-auto mt-2 max-w-[14rem] text-base text-white/85 md:text-lg">{item.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default KeyFigures;
