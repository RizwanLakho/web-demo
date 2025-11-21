/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        urdu: ['Urdu', 'Noto Nastaliq Urdu', 'serif'],
        quran: ['QuranFont', 'Amiri Quran', 'serif'],
      },
    },
  },
  plugins: [],
}
