import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#031427",
        graphite: "#0a1a2a",
        cyanGlow: "#19d9ff",
        electric: "#1f8cff",
        techGreen: "#3cffb0",
      },
      boxShadow: {
        glow: "0 0 40px rgba(25, 217, 255, 0.22)",
        card: "0 24px 80px rgba(0, 0, 0, 0.35)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
