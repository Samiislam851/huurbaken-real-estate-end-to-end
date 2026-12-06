import type { ReactNode } from "react";

interface PrimaryButtonProps {
  children: ReactNode;
  /** Periodic left-to-right shine (see .shine in globals.css). */
  shine?: boolean;
  /** "dark" = brandDark (#102C57), the hero CTA colour. Default: brandLight. */
  tone?: "light" | "dark";
}

const PrimaryButton = ({ children, shine = false, tone = "light" }: PrimaryButtonProps) => {
  return (
    <div className={`${shine ? "shine " : ""}px-3 py-2 rounded-md ${tone === "dark" ? "bg-brandDark" : "bg-brandLight"} hover:bg-brand text-white md:hover:scale-110 transition-all ease-in-out duration-300 md:hover:px-4 md:hover:rounded-lg`}>
      {children}
    </div>
  );
};

export default PrimaryButton;
