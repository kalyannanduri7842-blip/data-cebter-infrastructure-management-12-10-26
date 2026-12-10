/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        noc: { 900: '#0b1220', 950: '#060a12' },
        cyanops: { 500: '#06b6d4', 600: '#0891b2' },
      },
    },
  },
  plugins: [],
};
