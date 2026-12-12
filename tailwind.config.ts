import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Teal – taken from the "DR AVINASH NALLURI" wordmark
        brand: {
          50: "#eefafa",
          100: "#d3f0f0",
          200: "#a8e1e2",
          300: "#6fcbcd",
          400: "#2fb0b3",
          500: "#0f9598",
          600: "#0b7f83",
          700: "#09676b",
          800: "#07525a",
          900: "#053c42",
        },
        // Orange – taken from the tagline / ear panel of the logo
        accent: {
          50: "#fff4ec",
          100: "#ffe3d0",
          200: "#ffc7a1",
          300: "#ffa56a",
          400: "#fa8b47",
          500: "#f47b36",
          600: "#e2621c",
          700: "#bc4c14",
        },
        // Magenta – taken from the throat panel of the logo
        plum: {
          50: "#fdf0f8",
          100: "#fadcef",
          400: "#d04ba0",
          500: "#b0287f",
          600: "#8f1f67",
          700: "#6f184f",
        },
        ink: "#12262b",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        floatSlow: {
          "0%,100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-22px) rotate(2deg)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        marqueeRev: {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" },
        },
        pulseRing: {
          "0%": { transform: "scale(.9)", opacity: ".7" },
          "100%": { transform: "scale(1.9)", opacity: "0" },
        },
        blob: {
          "0%,100%": { borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%", transform: "translate(0,0) rotate(0)" },
          "50%": { borderRadius: "30% 60% 70% 40% / 50% 60% 30% 60%", transform: "translate(18px,-18px) rotate(12deg)" },
        },
        shine: {
          "0%": { transform: "translateX(-120%) skewX(-20deg)" },
          "100%": { transform: "translateX(320%) skewX(-20deg)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "none" },
        },
        popIn: {
          from: { opacity: "0", transform: "translateY(8px) scale(.97)" },
          to: { opacity: "1", transform: "none" },
        },
        drawLine: {
          from: { transform: "scaleY(0)" },
          to: { transform: "scaleY(1)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "floatSlow 9s ease-in-out infinite",
        marquee: "marquee 45s linear infinite",
        "marquee-rev": "marqueeRev 50s linear infinite",
        "pulse-ring": "pulseRing 2.2s ease-out infinite",
        blob: "blob 14s ease-in-out infinite",
        shine: "shine 3.2s ease-in-out infinite",
        "fade-up": "fadeUp .6s cubic-bezier(.2,.7,.2,1) both",
        "pop-in": "popIn .18s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
