import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "off-black": "#0D0D0D",
        "soft-white": "#F5F5F3",
        teal: {
          DEFAULT: "#1ABCAA",
          dark: "#083D37",
          deeper: "#031A17",
          light: "#7DD9CE",
        },
        gold: "#D4A853",
        rhapsody: {
          mist: "#EDE9F5",
          light: "#C9C0DF",
          DEFAULT: "#6B5B8C",
          deep: "#4A3D66",
          dusk: "#2E2340",
        },
        navy: "#0D1825",
      },
      fontFamily: {
        barlow: ["var(--font-barlow)", "sans-serif"],
        instrument: ["var(--font-instrument)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        "section-label": "0.24em",
        "sub-label": "0.18em",
      },
    },
  },
  plugins: [],
};

export default config;
