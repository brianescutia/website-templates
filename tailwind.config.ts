import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./config/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#F1ECDF",
        card: "#FFFFFF",
        ink: "#151311",
        ink2: "#3A3530",
        muted: "#7A726A",
        brand: {
          DEFAULT: "#D03F1E",
          dark: "#A6310F",
          soft: "#FBE9E2",
        },
        navy: "#0E2440",
        cream2: "#E8E1CE",
        yellow: "#F2C744",
      },
      borderColor: {
        line: "rgba(21,19,17,0.10)",
        lineSoft: "rgba(21,19,17,0.06)",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tighter2: "-0.025em",
        tightest: "-0.035em",
      },
      boxShadow: {
        brand: "0 6px 16px rgba(208,63,30,0.25)",
        brandLg: "0 12px 28px rgba(208,63,30,0.45), 0 0 0 1px rgba(255,255,255,0.1) inset",
      },
    },
  },
  plugins: [],
};

export default config;
