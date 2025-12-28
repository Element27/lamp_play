/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        "kugile": ["Kugile", "system-ui", "serif"],
        "montserrat": ["Montserrat", "system-ui", "serif"],
      },

    },
  },
  plugins: [],
}
