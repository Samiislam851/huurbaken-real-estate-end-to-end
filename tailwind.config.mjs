import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  daisyui: {
    themes: ["light", "dark", "cupcake"],
  },
  theme: {
    extend: {
      fontFamily: {
        Saira: ["var(--font-saira)"],
      },
      colors: {
        brand: "#2355A0", // main blue (top bar, headings, accents)
        brandLight: "#4EADF2", // buttons, icons on dark backgrounds
        brandDark: "#102C57", // dark sections and footer
        brandPale: "#EEF4FB", // light section backgrounds
      },
    },
  },
  plugins: [daisyui],
};

export default config;
