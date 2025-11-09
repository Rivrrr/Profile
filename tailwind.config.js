/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Dark / gradient theme
        primary: '#60A5FA',    // sky-400 (accent for buttons/highlights)
        secondary: '#CBD5E1',  // light slate for headings/text accents
        accent: '#A78BFA',     // soft purple accent
        light: '#0B1220',      // panel / card background (dark)
        dark: '#020617'        // page background (very dark)
      },
      transitionDuration: {
        '1500': '1500ms',
      }
    },
  },
  plugins: [],
}