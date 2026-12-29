import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Morning
        "mist-white": "#F3F1E8",
        "fog-gray": "#C8D0C5",
        "mountain-sage": "#84977A",
        // Daytime
        "rice-green": "#72864A",
        "forest-green": "#233D2B",
        "warm-ivory": "#F7F2E7",
        // Sunset
        "harvest-gold": "#D6A354",
        "burnt-terracotta": "#B86642",
        "warm-amber": "#E6AF69",
        // Evening
        "midnight-forest": "#101E1B",
        "mountain-navy": "#101C2C",
        "lantern-gold": "#F3C77B",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Manrope", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        editorial: "0.22em",
        wordmark: "0.34em",
      },
      transitionTimingFunction: {
        cinema: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
