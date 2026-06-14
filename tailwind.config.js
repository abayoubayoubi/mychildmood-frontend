/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          300: '#a4adb8',
          400: '#7f8a97',
          500: '#66717f',
          600: '#4f5a66',
          700: '#36424e',
          800: '#24303b',
          900: '#14212b',
        },
        mint: {
          50: '#eefaf3',
          100: '#d8f2e2',
          200: '#b7e5cb',
          300: '#8bd2af',
          400: '#5fbd92',
          500: '#3ca575',
          700: '#247553',
          900: '#174832',
        },
        coral: {
          50: '#fff1ef',
          100: '#ffdeda',
          200: '#ffc2ba',
          300: '#ffa094',
          400: '#ff8374',
          500: '#f26050',
          700: '#ba342a',
          800: '#942e28',
          900: '#722b27',
        },
        sky: {
          50: '#eef8ff',
          100: '#d7efff',
          200: '#b9e2ff',
          300: '#8ccfff',
          400: '#67bbed',
          500: '#3da1dc',
          700: '#2077ab',
          800: '#1e628a',
          900: '#1c506f',
        },
        sun: {
          50: '#fff9e8',
          100: '#fff0bf',
          200: '#ffe187',
          300: '#ffd05a',
          400: '#f7b733',
          900: '#70470d',
        },
        lavender: {
          50: '#f6f2ff',
          100: '#ebe2ff',
          400: '#9f86dc',
          500: '#876bd0',
          900: '#3f2f69',
        }
      },
      boxShadow: {
        soft: '0 12px 30px rgba(20, 33, 43, 0.08)',
        lift: '0 18px 45px rgba(20, 33, 43, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
