/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // This safelist ensures your dynamic colors (teal, indigo, pink) are not stripped out by Tailwind
  safelist: [
    'bg-teal-500/10', 'text-teal-400', 
    'bg-indigo-500/10', 'text-indigo-400', 
    'bg-pink-500/10', 'text-pink-400', 
    'bg-green-500/10', 'text-green-400', 
    'bg-orange-500/10', 'text-orange-400'
  ],
  theme: {
    extend: {
      colors: {
        background: '#030712',
        surface: '#111827',
        primary: '#2dd4bf', // Teal accent
        secondary: '#818cf8', // Indigo accent
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}