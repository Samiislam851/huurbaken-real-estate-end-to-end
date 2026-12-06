import { FiCheck, FiMinus } from "react-icons/fi";
import { getDictionary, getLocale } from "@/server/i18n";

// "Direct sale vs. open market": a table from md up, stacked cards on phones.
const Comparison = async () => {
  const dict = await getDictionary(await getLocale());
  const t = dict.comparison;

  return (
    <section id="comparison" className="scroll-mt-16 px-5 md:px-16 py-20 md:py-28 max-w-[1600px] mx-auto">
      <div className="flex gap-2">
        <img src="/assets/images/icons/two-bars.svg" className="w-[60px]" alt="" />
        <h3 className="text-xl md:text-3xl my-2 font-semibold">{t.eyebrow}</h3>
      </div>
      <h2 className="text-2xl md:text-4xl lg:text-5xl md:py-5 font-medium md:font-bold">
        {t.titleLine1} <br />
        {t.titleLine2}
      </h2>
      <p className="pt-3 md:pt-0 md:w-2/3 text-gray-700">{t.intro}</p>

      {/* md and up: real table */}
      <div className="hidden md:block mt-12 overflow-hidden rounded-lg border border-gray-200 shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr>
              <th scope="col" className="w-1/5 bg-gray-50 p-5 text-gray-500 font-medium">
                <span className="sr-only">{t.colTopic}</span>
              </th>
              <th scope="col" className="w-2/5 bg-brand p-5 text-white text-xl font-semibold">
                {t.colDirect}
              </th>
              <th scope="col" className="w-2/5 bg-gray-100 p-5 text-gray-700 text-xl font-semibold">
                {t.colMarket}
              </th>
            </tr>
          </thead>
          <tbody>
            {t.rows.map((row) => (
              <tr key={row.topic} className="border-t border-gray-200 align-top">
                <th scope="row" className="p-5 bg-gray-50 font-semibold text-brandDark">
                  {row.topic}
                </th>
                <td className="p-5 bg-brandPale">
                  <span className="flex gap-3">
                    <FiCheck aria-hidden className="mt-1 shrink-0 text-brand" size={18} />
                    {row.direct}
                  </span>
                </td>
                <td className="p-5 text-gray-600">
                  <span className="flex gap-3">
                    <FiMinus aria-hidden className="mt-1 shrink-0 text-gray-400" size={18} />
                    {row.market}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phones: one card per topic */}
      <ul className="md:hidden mt-10 flex flex-col gap-5">
        {t.rows.map((row) => (
          <li key={row.topic} className="rounded-lg border border-gray-200 overflow-hidden shadow-sm">
            <h4 className="bg-gray-50 px-4 py-3 font-semibold text-brandDark">{row.topic}</h4>
            <div className="px-4 py-3 bg-brandPale">
              <p className="text-xs uppercase tracking-wide font-semibold text-brand pb-1">{t.colDirect}</p>
              <p className="flex gap-2">
                <FiCheck aria-hidden className="mt-1 shrink-0 text-brand" />
                {row.direct}
              </p>
            </div>
            <div className="px-4 py-3">
              <p className="text-xs uppercase tracking-wide font-semibold text-gray-500 pb-1">{t.colMarket}</p>
              <p className="flex gap-2 text-gray-600">
                <FiMinus aria-hidden className="mt-1 shrink-0 text-gray-400" />
                {row.market}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Comparison;
