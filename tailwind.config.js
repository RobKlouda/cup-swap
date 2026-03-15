/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    screens: {
      'xs': '400px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        'cup-red': '#EF4444',
        'cup-blue': '#3B82F6',
        'cup-green': '#22C55E',
        'cup-orange': '#F97316',
        'cup-pink': '#EC4899',
        'cup-yellow': '#EAB308',
      },
      animation: {
        'shake': 'shake 0.5s ease-in-out',
        'pulse-red': 'pulse-red 1s ease-in-out infinite',
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
        'pulse-red': {
          '0%, 100%': { color: '#EF4444' },
          '50%': { color: '#FFFFFF' },
        },
      },
    },
  },
  plugins: [],
};
