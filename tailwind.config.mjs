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
        primaryDonkeyBrown: "#B98E75",
        primaryDark: "#252531",
        secondaryDarkGray: "#343438",
        secondaryAshGray: "#D5D2DA",
      },
    },
  },
  plugins: [daisyui],
};

export default config;
