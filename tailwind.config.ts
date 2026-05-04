import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        paper: "#fafaf7",
        "paper-2": "#f3f1ec",
        muted: "#7a7a76",
        "muted-2": "#9a9a95",
        accent: "#e9d5cc",
        "accent-blue": "#cfe1f1",
      },
      fontFamily: {
        // next/font CSS değişkenlerini Tailwind'e bağlıyoruz
        display: ["var(--font-display)"],
        script: ["var(--font-script)"],
        "script-alt": ["var(--font-script-alt)"],
        mono: ["var(--font-mono)"],
        serif: ["var(--font-serif)"],
        sans: ["var(--font-sans)"],
      },
      letterSpacing: {
        wider2: "0.14em",
        wider3: "0.18em",
        wider4: "0.22em",
      },
    },
  },
  plugins: [],
};

export default config;
