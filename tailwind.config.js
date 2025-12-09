/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      spacing: {
        // Твои кастомные числовые значения
        '11': '2.75rem',      // mt-11
        '13.5': '3.375rem',   // mt-13.5
        '57': '14.25rem',     // w-57
        '123px': '123px',     // top-123px
      },
      fontSize: {
        '17px': '17px',       // text-17px
      }
    },
  },
  plugins: [],
}
