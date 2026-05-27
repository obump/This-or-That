/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        ash: '#111317',
        cyanShock: '#00f5d4',
        redShock: '#ff3157',
        bone: '#f8f4df',
        warning: '#ffd166',
      },
      boxShadow: {
        brutal: '7px 7px 0 #000',
        cyan: '0 0 28px rgba(0,245,212,.35)',
        red: '0 0 28px rgba(255,49,87,.35)',
      },
      fontFamily: {
        display: ['Impact', 'Haettenschweiler', 'Arial Black', 'sans-serif'],
        sans: ['Pretendard', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-1deg) translateX(0)' },
          '25%': { transform: 'rotate(1deg) translateX(-2px)' },
          '50%': { transform: 'rotate(-2deg) translateX(2px)' },
          '75%': { transform: 'rotate(2deg) translateX(-1px)' },
        },
        shock: {
          '0%': { transform: 'scale(1) rotate(0)' },
          '35%': { transform: 'scale(.96) rotate(-1deg)' },
          '65%': { transform: 'scale(1.04) rotate(1deg)' },
          '100%': { transform: 'scale(1) rotate(0)' },
        },
        rise: {
          from: { opacity: 0, transform: 'translateY(14px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        wiggle: 'wiggle .26s linear infinite',
        shock: 'shock .32s ease-out',
        rise: 'rise .36s ease-out both',
      },
    },
  },
  plugins: [],
};
