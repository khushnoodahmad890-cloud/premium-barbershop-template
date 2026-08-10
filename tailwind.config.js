/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fbf8f3',
          100: '#f5edd9',
          200: '#ebdcb3',
          300: '#ddc282',
          400: '#cca353',
          500: '#b8860b', // Dark goldenrod / Amber-gold
          600: '#a37107',
          700: '#825408',
          800: '#66400c',
          900: '#52320d',
          950: '#301b05',
        },
        luxury: {
          bg: '#0a0a0c',
          card: '#121216',
          border: '#1f2026',
          text: '#f1f5f9',
          muted: '#94a3b8',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
