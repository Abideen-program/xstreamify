import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#000000",
          soft: "#111111",
        },
        paper: {
          DEFAULT: "#FFFFFF",
          dim: "#A3A3A3",
        },
        brand: {
          red: "#DC2626",
          "red-dim": "#B91C1C",
          "red-light": "#EF4444",
          green: "#77E238",
          "green-dim": "#5CB82C",
        },
        line: {
          dark: "rgba(255,255,255,0.12)",
          light: "rgba(255,255,255,0.12)",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-plex-sans)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      keyframes: {
        scrollframes: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        scrollframes: "scrollframes 26s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
