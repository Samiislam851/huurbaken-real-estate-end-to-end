import { RiDoubleQuotesL } from "react-icons/ri";
import { getDictionary, getLocale } from "@/server/i18n";

// PLACEHOLDER reviews: replace with real reviews (with the owners' permission) before launch.
// Publishing invented reviews as genuine is not allowed under EU consumer law.
const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const Reviews = async () => {
  const t = (await getDictionary(await getLocale())).reviews;

  return (
    <section id="reviews" className="scroll-mt-16 bg-brandPale">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-16 md:py-28">
        <div className="flex gap-2">
          <img src="/assets/images/icons/two-bars.svg" className="w-[60px]" alt="" />
          <p className="my-2 text-xl font-semibold md:text-3xl">{t.eyebrow}</p>
        </div>
        <h2 className="text-2xl font-medium md:py-5 md:text-4xl md:font-bold lg:text-5xl">
          {t.titleLine1} <br />
          {t.titleLine2}
        </h2>

        <ul className="grid grid-cols-1 gap-5 pt-12 md:grid-cols-3 md:gap-6">
          {t.items.map((review) => (
            <li key={review.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
                <RiDoubleQuotesL aria-hidden className="text-brandLight" size={36} />
                <blockquote className="flex-1 pt-3 text-gray-700 leading-relaxed">{review.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
                  <span
                    aria-hidden
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white"
                  >
                    {initials(review.name)}
                  </span>
                  <span>
                    <span className="block font-semibold text-brandDark">{review.name}</span>
                    <span className="block text-sm text-gray-500">{review.detail}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Reviews;
