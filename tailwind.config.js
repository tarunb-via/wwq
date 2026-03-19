/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef8ff',
          100: '#d8efff',
          200: '#b9e3ff',
          300: '#89d2ff',
          400: '#52b8ff',
          500: '#2497f5',
          600: '#0d78d6',
          700: '#0d60ad',
          800: '#114f8d',
          900: '#154374'
        },
        accent: {
          50: '#f4fbf6',
          100: '#e4f7e9',
          200: '#c9edd4',
          300: '#9fddb1',
          400: '#6fc487',
          500: '#46a95f',
          600: '#33864a',
          700: '#2b6a3d'
        },
        ink: {
          500: '#24324a',
          700: '#172033'
        },
        blush: {
          100: '#fff1f2',
          300: '#ffc9d2'
        }
      }
    },
  },
  plugins: [],
}
