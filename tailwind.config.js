/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#07090F',
        surface: '#0E1422',
        elevated: '#141D30',
      },
    },
  },
  plugins: [],
};
