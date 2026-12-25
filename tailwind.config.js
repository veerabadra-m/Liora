/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFBF8',
          100: '#F8F4EF',
          200: '#F1EAE1',
        },
        champagne: {
          100: '#F3ECE1',
          200: '#E8DCCB',
          300: '#DBCBB4',
        },
        espresso: {
          500: '#4A3E38',
          700: '#3A302B',
          900: '#29211E',
        },
        taupe: {
          300: '#C4B7AA',
          400: '#A99A8C',
          500: '#94867A',
        },
        rose: {
          300: '#DDB8B5',
          400: '#C99D9A',
          500: '#B88580',
        },
        error: '#B0453C',
        success: '#5E7A5A',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
