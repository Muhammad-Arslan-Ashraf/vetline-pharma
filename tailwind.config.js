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
          DEFAULT: '#17469e',
          50: '#eff4ff',
          100: '#dbe6fe',
          200: '#bfd3fe',
          300: '#93b4fd',
          400: '#6090fa',
          500: '#3b6ef5',
          600: '#2550ea',
          700: '#1d3fd7',
          800: '#1e34ae',
          900: '#17469e',
          950: '#132d6b',
        },
        accent: {
          DEFAULT: '#ef3940',
          50: '#fff1f1',
          100: '#ffe0e0',
          200: '#ffc7c7',
          300: '#ffa0a0',
          400: '#ff6a6a',
          500: '#f83b3b',
          600: '#ef3940',
          700: '#c81e24',
          800: '#a51c22',
          900: '#881e22',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #17469e 0%, #ef3940 100%)',
        'blue-gradient': 'linear-gradient(135deg, #17469e 0%, #1e5bc9 100%)',
        'hero-gradient': 'linear-gradient(135deg, #0a1f4e 0%, #17469e 50%, #2a0a0b 100%)',
      },
      boxShadow: {
        'premium': '0 4px 40px rgba(23, 70, 158, 0.12)',
        'premium-lg': '0 8px 60px rgba(23, 70, 158, 0.18)',
        'accent': '0 4px 30px rgba(239, 57, 64, 0.25)',
        'card': '0 2px 20px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 8px 40px rgba(23, 70, 158, 0.16)',
      },
    },
  },
  plugins: [],
}

