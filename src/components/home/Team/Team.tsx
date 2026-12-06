import DashedCurve from "@/components/ui/decorations/DashedCurve";
import { getDictionary, getLocale } from "@/server/i18n";
import TeamMemberCard from "./TeamMemberCard";

// Same order as `team.members` in the dictionaries.
const photos = [
  "/assets/images/instructor1.jpeg",
  "/assets/images/instructor2.jpeg",
  "/assets/images/instructor3.jpeg",
  "/assets/images/instructor4.jpeg",
];

const Team = async () => {
  const t = (await getDictionary(await getLocale())).team;

  return (
    <section id="team" className="scroll-mt-16 relative mx-auto max-w-[1600px] px-5 py-20 md:px-16 md:py-28">
      <div aria-hidden className="absolute left-[-400px] top-[-40px] rotate-[5deg] md:left-10 md:top-0">
        <DashedCurve />
      </div>

      <div className="relative">
        <div className="flex gap-2">
          <img src="/assets/images/icons/two-bars.svg" className="w-[60px]" alt="" />
          <p className="my-2 text-xl font-semibold md:text-3xl">{t.eyebrow}</p>
        </div>
        <h2 className="text-2xl font-medium md:py-5 md:text-4xl md:font-bold lg:text-5xl">
          {t.titleLine1} <br />
          {t.titleLine2}
        </h2>
        <p className="pt-3 text-gray-700 md:w-2/3 md:pt-0">{t.intro}</p>
      </div>

      <div className="relative grid grid-cols-2 gap-4 pt-12 md:gap-6 lg:grid-cols-4">
        {t.members.map((member, i) => (
          <TeamMemberCard key={member.name} member={{ ...member, image: photos[i] }} />
        ))}
      </div>
    </section>
  );
};

export default Team;
