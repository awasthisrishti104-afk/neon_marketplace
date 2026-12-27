/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        neonOrange: "#FF6A00",
        neonDarkOrange: "#E55A00",
      },
    },
  },
  plugins: [],
};