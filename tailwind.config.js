/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './data/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#06152B',
          900: '#0B2347',
          800: '#123261',
          700: '#1B457E',
        },
        burnt: {
          500: '#F27D42',
          600: '#DC652B',
          400: '#F69868',
        },
        mountain: {
          500: '#58BDCA',
          600: '#3D9EAB',
          400: '#78CED9',
        },
        cyanlight: '#96FFFF',
        skycyan: '#C8EFF9',
        offwhite: '#F7FAFC',
        ink: '#0B2347',
        slateInk: '#3D516B',
      },
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
