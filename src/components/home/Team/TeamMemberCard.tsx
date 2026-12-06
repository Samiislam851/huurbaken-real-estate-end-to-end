export interface TeamMember {
  name: string;
  role: string;
  note: string;
  image: string;
}

const TeamMemberCard = ({ member }: { member: TeamMember }) => (
  <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg">
    <div className="aspect-[4/5] overflow-hidden bg-brandPale">
      <img
        src={member.image}
        alt={member.name}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
    </div>
    <div className="p-4 md:p-5">
      <h3 className="text-lg font-semibold text-brandDark md:text-xl">{member.name}</h3>
      <p className="text-sm font-medium text-brand md:text-base">{member.role}</p>
      <p className="pt-2 text-sm text-gray-600">{member.note}</p>
    </div>
  </article>
);

export default TeamMemberCard;
