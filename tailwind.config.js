/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
      colors: {
        bg: '#0f0f13',
        surface: '#1a1a24',
        surface2: '#23232f',
        border: '#2e2e3e',
        accent: '#f97316',
        accent2: '#facc15',
        muted: '#8888a8',
      },
      keyframes: {
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        flipIn: {
          from: { transform: 'rotateY(-90deg)', opacity: '0' },
          to: { transform: 'rotateY(0deg)', opacity: '1' },
        },
      },
      animation: {
        slideUp: 'slideUp 0.4s cubic-bezier(0.23,1,0.32,1) forwards',
        fadeIn: 'fadeIn 0.3s ease forwards',
        flipIn: 'flipIn 0.4s ease forwards',
      },
    },
  },
  plugins: [],
}
