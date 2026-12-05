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
        canvas: "#FAFAF7", // warm off-white page background
        paper: "#FFFFFF", // cards / raised surfaces
        ice: "#EAF2FC", // soft ice blue section tint
        lavender: "#F1EEFB", // light lavender section tint
        mist: "#EDEFF5", // very light blue-grey section tint
        // Text
        ink: {
          DEFAULT: "#0B1120", // midnight navy — headings / primary
          700: "#1C2534",
          600: "#2B3545",
        },
        slate: {
          DEFAULT: "#454E5E", // body text
          light: "#737B88",
        },
        muted: "#8A919E",
        // Hairlines
        line: {
          DEFAULT: "#E8E7E0", // warm hairline
          strong: "#D8D7CE",
        },
        // Accent — rich cobalt (used strategically)
        cobalt: {
          50: "#EEF1FE",
          100: "#DCE2FD",
          200: "#BBC7FB",
          300: "#8FA3F6",
          400: "#5B74EE",
          500: "#3450E6",
          600: "#1E3ED9", // primary cobalt
          700: "#1A33B4",
          800: "#172C91",
        },
        // Secondary — muted steel blue
        steel: {
          DEFAULT: "#5E7595",
          light: "#8DA0BC",
          dark: "#44587A",
        },
        // Dark section surface
        midnight: {
          DEFAULT: "#0B1120",
          600: "#121A2B",
          500: "#1A2335",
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
        xs: "0 1px 2px rgba(11,17,32,0.04)",
        sm: "0 1px 3px rgba(11,17,32,0.05), 0 1px 2px rgba(11,17,32,0.03)",
        md: "0 10px 34px -12px rgba(11,17,32,0.14)",
        lg: "0 24px 60px -24px rgba(11,17,32,0.22)",
        focus: "0 0 0 3px rgba(30,62,217,0.18)",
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
