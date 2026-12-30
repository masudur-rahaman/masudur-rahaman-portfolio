/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",

  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./sections/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        secondary: "#8b5cf6",
      },

      fontFamily: {
        sans: ["Inter", "Hind Siliguri", "sans-serif"],
      },

      backdropBlur: {
        xs: "2px",
      },
    },
  },

  plugins: [],
};
