import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: { DEFAULT: "#171916", soft: "#22251F", line: "#2E3129" },
        ivory: { DEFAULT: "#F4F3EE", dim: "#ECEAE2" },
        sage: { DEFAULT: "#A4A58D", deep: "#7E8069" },
        stone: { DEFAULT: "#C9BDAA", deep: "#A89B85" },
        ash: { DEFAULT: "#85867E", deep: "#5F605A" },
      },
      fontFamily: {
        heading: ["var(--font-manrope)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
