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
        parchment: {
          50: "#FBF5E8",
          100: "#F4E6C8",
          200: "#EAD5AD",
          300: "#DEC08A",
          400: "#C9A15E",
        },
        cinema: {
          maroon: "#7B1113",
          crimson: "#9E1B1E",
          velvet: "#4A090B",
          dark: "#160B09",
          ink: "#231410",
          sepia: "#3D261C",
        },
        marquee: {
          gold: "#E5B44B",
          amber: "#F5C451",
          brass: "#B8860B",
          glow: "#FFE18B",
        },
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "Times New Roman", "serif"],
        poster: ["'Bebas Neue'", "Impact", "Arial Narrow", "sans-serif"],
        serif: ["'Lora'", "Georgia", "serif"],
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "film-grain":
          "radial-gradient(rgba(35, 20, 16, 0.08) 1px, transparent 0)",
        "spotlight-radial":
          "radial-gradient(circle at 50% 35%, rgba(245, 196, 81, 0.18), rgba(22, 11, 9, 0.96) 70%)",
      },
      animation: {
        "marquee-slow": "marquee 36s linear infinite",
        "marquee-reverse": "marquee-reverse 40s linear infinite",
        "bulb-pulse": "bulbPulse 2.4s ease-in-out infinite",
        "reel-spin": "spin 12s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        bulbPulse: {
          "0%, 100%": { opacity: "1", filter: "brightness(1.1)" },
          "50%": { opacity: "0.65", filter: "brightness(0.85)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
