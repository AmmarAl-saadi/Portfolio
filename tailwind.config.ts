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
          subtle: "#F8F3E2",
          hover: "#EFE8D4",
        },
        ink: {
          DEFAULT: "#2B1B21",
          secondary: "#6E5A60",
          muted: "#7D6B71",
        },
        rule: {
          DEFAULT: "#E9E0CE",
          strong: "#D8CBB4",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
