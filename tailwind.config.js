/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#080B10',
        surface: '#0E131B',
        elevated: '#141B26',
      },
    },
  },
  plugins: [],
};
