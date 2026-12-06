import { getDictionary } from "@/i18n/server";

const AboutOurCompany = async () => {
  const t = (await getDictionary()).about;

  return (
    <div id="about" className="scroll-mt-10 bg-brandPale">
      <div className="flex flex-col md:flex-row gap-5 justify-center items-center py-20 px-5 md:px-16 w-full  max-w-[1600px] mx-auto">
        <div className="basis-1/2 w-full">
          <img
            src="/assets/images/woodiness-house.jpeg"
            className="w-full h-[315px] object-cover"
            alt={t.imageAlt}
          />
        </div>
        <div className="basis-1/2">
          <div className="flex gap-2">
            <img src="/assets/images/icons/two-bars.svg" className="w-[60px]" alt="" />
            <h3 className="text-xl md:text-3xl my-2 font-semibold z-10">{t.eyebrow}</h3>
          </div>
          <h2 className="text-2xl md:text-4xl md:py-5 font-medium md:font-bold">
            {t.titleLine1} <br />
            {t.titleLine2}
          </h2>

          <p className="py-2">{t.body}</p>
          <ul className="my-6">
            {t.points.map((point, i) => (
              <li className="flex gap-2 my-3" key={i}>
                <img src="/assets/images/icons/circlePoint.svg" className="w-[20px]" alt="" /> {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AboutOurCompany;
