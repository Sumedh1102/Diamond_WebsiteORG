/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
      },
      keyframes: {
        // Rests for most of the cycle, then gives a small pop
        'cta-pop': {
          '0%, 70%, 100%': { transform: 'scale(1)' },
          '80%': { transform: 'scale(1.07)' },
          '88%': { transform: 'scale(0.98)' },
          '94%': { transform: 'scale(1.02)' },
        },
      },
      animation: {
        'cta-pop': 'cta-pop 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}