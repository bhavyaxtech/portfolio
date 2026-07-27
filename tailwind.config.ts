import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#05060B",
          elevated: "#0B0D18",
          panel: "#10121F",
        },
        ink: {
          100: "#F4F5F9",
          300: "#C4C7D6",
          500: "#9297AC",
          700: "#5C6178",
          900: "#2A2D3A",
        },
        accent: {
          blue: "#5B7CFA",
          "blue-dim": "#3D4FA8",
          purple: "#9B6BFF",
          "purple-dim": "#6B4AAE",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "accent-gradient": "linear-gradient(135deg, #5B7CFA 0%, #9B6BFF 100%)",
        "accent-gradient-soft":
          "linear-gradient(135deg, rgba(91,124,250,0.15) 0%, rgba(155,107,255,0.15) 100%)",
        "radial-fade":
          "radial-gradient(circle at center, rgba(91,124,250,0.12) 0%, rgba(5,6,11,0) 70%)",
      },
      boxShadow: {
        glass: "0 1px 0 0 rgba(255,255,255,0.06) inset",
        "glow-blue": "0 0 40px -10px rgba(91,124,250,0.45)",
        "glow-purple": "0 0 40px -10px rgba(155,107,255,0.45)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(12px, -14px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        drift: "drift 9s ease-in-out infinite",
        "pulse-soft": "pulse-soft 3.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
