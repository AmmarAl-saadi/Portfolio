import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          900: "#3D0012",
          800: "#52001A",
          700: "#66001F",
          600: "#7F0A2B",
          500: "#9A1B3D",
          100: "#F5D9E0",
          50: "#FBEFF2",
        },
        paper: {
          DEFAULT: "#FEFCEF",
          subtle: "#F7F2E3",
          hover: "#EFE8D4",
        },
        ink: {
          DEFAULT: "#2B1B21",
          secondary: "#5B484F",
          muted: "#7D6B71",
        },
        rule: {
          DEFAULT: "#EAE1D0",
          strong: "#D8CBB4",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        serif: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(43, 27, 33, 0.04), 0 6px 20px rgba(43, 27, 33, 0.03)",
        "card-hover": "0 4px 12px rgba(102, 0, 31, 0.07), 0 14px 32px rgba(43, 27, 33, 0.07)",
      },
    },
  },
  plugins: [],
};

export default config;
