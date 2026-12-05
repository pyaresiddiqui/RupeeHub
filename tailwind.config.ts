import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        // Canvas & surfaces
        canvas: "#FBF9F6", // premium warm off-white page background
        paper: "#FFFFFF", // cards / raised surfaces
        ice: "#FFF3EA", // soft warm-orange section tint
        lavender: "#FBF0E7", // light cream section tint
        mist: "#F4EFE8", // very light warm-grey section tint
        // Text
        ink: {
          DEFAULT: "#1A1410", // warm charcoal — headings / primary
          700: "#2B231C",
          600: "#3C3229",
        },
        slate: {
          DEFAULT: "#4A423B", // warm body text
          light: "#7A7067",
        },
        muted: "#928A80",
        // Hairlines
        line: {
          DEFAULT: "#ECE7DF", // warm hairline
          strong: "#DCD5C9",
        },
        // Accent — RupeeHub vermilion-orange (used strategically)
        cobalt: {
          50: "#FFF4ED",
          100: "#FFE6D5",
          200: "#FFC9A8",
          300: "#FFA573",
          400: "#FF7E3E",
          500: "#FB5E1C",
          600: "#EC4A12", // primary vermilion-orange
          700: "#C33A0E",
          800: "#9B2F0F",
        },
        // Secondary — warm coral
        steel: {
          DEFAULT: "#C0563A",
          light: "#E08A6C",
          dark: "#93402A",
        },
        // Dark section surface — deep charcoal
        midnight: {
          DEFAULT: "#14100C",
          600: "#1E1813",
          500: "#2A221B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "var(--font-inter)", "sans-serif"],
      },
      fontSize: {
        // Editorial display scale
        "display-sm": ["2.5rem", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        display: ["3.25rem", { lineHeight: "1.04", letterSpacing: "-0.025em" }],
        "display-lg": ["4rem", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
      },
      letterSpacing: {
        tightest: "-0.03em",
        eyebrow: "0.18em",
      },
      borderRadius: {
        lg: "0.625rem",
        xl: "0.875rem",
        "2xl": "1.125rem",
      },
      boxShadow: {
        xs: "0 1px 2px rgba(26,20,16,0.04)",
        sm: "0 1px 3px rgba(26,20,16,0.05), 0 1px 2px rgba(26,20,16,0.03)",
        md: "0 10px 34px -12px rgba(26,20,16,0.14)",
        lg: "0 24px 60px -24px rgba(26,20,16,0.22)",
        focus: "0 0 0 3px rgba(236,74,18,0.20)",
      },
      maxWidth: {
        prose: "68ch",
      },
      spacing: {
        "4.5": "1.125rem",
        "5.5": "1.375rem",
        18: "4.5rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "draw-line": {
          "0%": { strokeDashoffset: "1" },
          "100%": { strokeDashoffset: "0" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.21,0.47,0.32,0.98) both",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
