/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent:       '#FF3B30',
        'accent-dark':'#CC2E25',
        canvas:       '#FCFAF8',
        ink:          '#1C1C1C',
      },
      fontFamily: {
        sans:  ['Inter', 'system-ui', 'sans-serif'],
        mono:  ['"Space Mono"', '"Courier New"', 'monospace'],
        stamp: ['"Space Mono"', '"Courier New"', 'monospace'],
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.92)' },
          to:   { opacity: '1', transform: 'scale(1)' },
        },
        'dot-pulse': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%':       { transform: 'scale(1.4)' },
        },
      },
      animation: {
        'fade-in':   'fade-in 0.5s ease forwards',
        'scale-in':  'scale-in 0.4s ease forwards',
        'dot-pulse': 'dot-pulse 0.3s ease',
      },
    },
  },
  plugins: [],
}
