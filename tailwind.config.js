/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./resources/**/*.blade.php",
    "./resources/**/*.jsx",
    "./resources/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#fdf4f0",
          100: "#fbe4d8",
          200: "#f6c9b1",
          300: "#f0a882",
          400: "#e87d4c",
          500: "#e25c26",
          600: "#d3461b",
          700: "#af3318",
          800: "#8c2b1a",
          900: "#72261a",
        },
      },
      fontFamily: {
        sans:    ["'Plus Jakarta Sans'", "sans-serif"],
        display: ["'Playfair Display'", "serif"],
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
  ],
}