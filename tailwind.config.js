/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          950: '#050507',
          900: '#0B0B0E',
          800: '#121217',
          700: '#1A1A22',
        },
        silver: {
          100: '#FFFFFF',
          300: '#D4D4D8',
          400: '#A1A1AA',
          600: '#52525B',
        }
      },
      fontFamily: {
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        cosmic: '0.22em',
        wideDisplay: '0.08em',
      },
    },
  },
  plugins: [],
}

