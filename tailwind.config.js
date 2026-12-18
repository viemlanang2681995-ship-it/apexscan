/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        terminal: {
          bg: "#0b0e14",
          panel: "#111622",
          surface: "#161c2c",
          border: "#222b3e",
          hover: "#1d2538",
          text: "#e2e8f0",
          muted: "#8492a6",
          bull: "#10b981",
          bear: "#f43f5e",
          accent: "#3b82f6",
          gold: "#f59e0b",
        },
      },
      fontFamily: {
        mono: [
          "JetBrains Mono",
          "Cascadia Code",
          "Consolas",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
    },
  },
  plugins: [],
};
