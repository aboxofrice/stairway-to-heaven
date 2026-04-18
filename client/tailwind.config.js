/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Source Sans Pro',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      colors: {
        indigo: {
          50: '#eef0fc',
          100: '#dde1f9',
          200: '#bec5f2',
          300: '#97a3ea',
          400: '#7281e5',
          500: '#5263e6',
          600: '#3f52e3',
          700: '#1e33d1',
          800: '#1a2bb0',
          900: '#172591',
          950: '#0d1559',
        },
        brand: {
          DEFAULT: '#3f52e3',
          orange: '#f75940',
        },
      },
      boxShadow: {
        card: '0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04)',
        'card-hover': '0 4px 12px rgba(16, 24, 40, 0.08), 0 2px 4px rgba(16, 24, 40, 0.06)',
      },
    },
  },
  plugins: [],
}
