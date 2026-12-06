import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}

// Title band for inner pages (FAQ, Privacy, ...), in the same style as the homepage hero.
const PageHeader = ({ eyebrow, title, intro, children }: PageHeaderProps) => {
  return (
    <section className="bg-brandDark text-white">
      <div className="px-5 md:px-16 py-16 md:py-24 max-w-[1600px] mx-auto">
        <div className="flex items-center gap-2">
          <div className="border-brandLight border-2 w-10 md:w-16 h-0" />
          <p className="text-lg md:text-2xl font-semibold">{eyebrow}</p>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold pt-4">{title}</h1>
        {intro && <p className="pt-4 md:w-2/3 text-white/80 text-lg">{intro}</p>}
        {children}
      </div>
    </section>
  );
};

export default PageHeader;
