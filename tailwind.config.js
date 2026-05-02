/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
      colors: {
        sand: {
          50: '#FBF7F1',
          100: '#F5EEE2',
          200: '#EADBC0',
          300: '#DCC298',
          400: '#C9A572',
          500: '#B0884F',
        },
        moss: {
          50: '#F1F6EE',
          100: '#DCE8D2',
          200: '#B4CFA0',
          300: '#84B16A',
          400: '#5A8E45',
          500: '#3F6E2F',
          600: '#2F5524',
          700: '#1F3A18',
          900: '#0E1C0B',
        },
        hydro: {
          100: '#DCEFEF',
          200: '#A7D8D8',
          300: '#6FB9BC',
          400: '#3E939A',
          500: '#1E6B74',
        },
        earth: {
          900: '#13110E',
          800: '#1C1A15',
          700: '#272320',
        },
      },
      animation: {
        'slow-spin': 'spin 24s linear infinite',
        'pulse-slow': 'pulse 6s ease-in-out infinite',
        'float': 'float 8s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
