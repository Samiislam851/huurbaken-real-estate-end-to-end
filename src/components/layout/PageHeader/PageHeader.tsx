import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: ReactNode;
  /** Smaller band for account pages (less padding, smaller type). */
  compact?: boolean;
}

// Title band for inner pages (FAQ, Privacy, ...), in the same style as the homepage hero.
const PageHeader = ({ eyebrow, title, intro, children, compact = false }: PageHeaderProps) => {
  return (
    <section className="bg-brandDark text-white">
      <div className={`px-5 md:px-16 max-w-[1600px] mx-auto ${compact ? "py-8 md:py-10" : "py-16 md:py-24"}`}>
        <div className="flex items-center gap-2">
          <div className={`border-brandLight border-2 h-0 ${compact ? "w-8 md:w-10" : "w-10 md:w-16"}`} />
          <p className={`font-semibold ${compact ? "text-sm md:text-base" : "text-lg md:text-2xl"}`}>{eyebrow}</p>
        </div>
        <h1 className={`font-bold ${compact ? "text-2xl md:text-3xl pt-2" : "text-3xl md:text-5xl pt-4"}`}>{title}</h1>
        {intro && <p className={`md:w-2/3 text-white/80 ${compact ? "pt-2" : "pt-4 text-lg"}`}>{intro}</p>}
        {children}
      </div>
    </section>
  );
};

export default PageHeader;
