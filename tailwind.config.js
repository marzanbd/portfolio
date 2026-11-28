/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: 'var(--color-paper)',
          2: 'var(--color-paper-2)',
          3: 'var(--color-paper-3)',
        },
        ink: {
          DEFAULT: 'var(--color-ink)',
          2: 'var(--color-ink-2)',
        },
        muted: 'var(--color-muted)',
        rule: {
          DEFAULT: 'var(--color-rule)',
          2: 'var(--color-rule-2)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          hi: 'var(--color-accent-hi)',
          ink: 'var(--color-accent-ink)',
        },
        focus: 'var(--color-focus)',
        error: 'var(--color-error)',
        success: 'var(--color-success)',
        slot: 'var(--color-slot)',
      },
      borderColor: ({ theme }) => ({
        ...theme('colors'),
        DEFAULT: 'var(--color-rule)',
      }),
      divideColor: ({ theme }) => ({
        ...theme('colors'),
        DEFAULT: 'var(--color-rule)',
      }),
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        sans: ['var(--font-body)'],
        mono: ['var(--font-outlier)'],
      },
      borderRadius: {
        card: 'var(--radius-card)',
        pill: 'var(--radius-pill)',
      },
      zIndex: {
        base: 'var(--z-base)',
        raised: 'var(--z-raised)',
        dropdown: 'var(--z-dropdown)',
        sticky: 'var(--z-sticky)',
        'sticky-nav': 'var(--z-sticky-nav)',
        modal: 'var(--z-modal)',
        toast: 'var(--z-toast)',
        tooltip: 'var(--z-tooltip)',
      },
      transitionDuration: {
        micro: 'var(--dur-micro)',
        short: 'var(--dur-short)',
        long: 'var(--dur-long)',
      },
      transitionTimingFunction: {
        'v-out': 'var(--ease-out)',
        'v-in': 'var(--ease-in)',
        'v-in-out': 'var(--ease-in-out)',
      },
    },
  },
  plugins: [],
};
