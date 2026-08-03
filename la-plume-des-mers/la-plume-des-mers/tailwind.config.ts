import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B2545",
          50: "#EBF0F7",
          100: "#D3DFEC",
          200: "#A8BFD9",
          300: "#7C9FC6",
          400: "#4E76A3",
          500: "#2C4F79",
          600: "#16324F",
          700: "#0B2545",
          800: "#081A31",
          900: "#050F1D",
          950: "#030A13",
        },
        sand: {
          DEFAULT: "#D8C7A6",
          50: "#FBF9F5",
          100: "#F7F4EE",
          200: "#EEE6D6",
          300: "#E4D8BE",
          400: "#D8C7A6",
          500: "#C6AE7F",
          600: "#B0955F",
          700: "#8C7449",
          800: "#635234",
          900: "#3A3020",
        },
        brass: {
          DEFAULT: "#B08D57",
          light: "#CBA876",
          dark: "#8C6D3F",
        },
        foam: "#9FB8AD",
        cream: "#F7F4EE",
        ink: "#16324F",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      boxShadow: {
        premium: "0 20px 60px -15px rgba(11, 37, 69, 0.25)",
        "premium-lg": "0 30px 80px -20px rgba(11, 37, 69, 0.35)",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(-2%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        drift: "drift 8s ease-in-out infinite",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
