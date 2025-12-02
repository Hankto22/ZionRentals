/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#020617", // dark navy/black
          soft: "#020617",
        },
        accent: {
          teal: "#22D3EE",
          green: "#22C55E",
        },
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Text",
          "Segoe UI",
          "sans-serif",
        ],
      },
      boxShadow: {
        neon: "0 32px 80px rgba(15,23,42,0.9)",
      },
    },
  },
  plugins: [],
};