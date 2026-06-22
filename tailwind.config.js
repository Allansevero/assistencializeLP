/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          brand: '#066dfe',
          hover: '#0e74e7',
        },
        canvas: {
          bg: '#FAF9F6',
          secondary: '#f7f9fb',
        },
        neutral: {
          dark: '#151719',
          body: '#272a2e',
          muted: '#898d91',
          border: '#e4e7e9',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        headings: ['CircularXX TT Bold', 'CircularXX TT Medium', 'sans-serif'],
        marker: ['Permanent Marker', 'sans-serif'],
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        }
      },
      animation: {
        wiggle: 'wiggle 0.3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
