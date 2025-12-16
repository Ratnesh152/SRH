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
          DEFAULT: 'var(--primary-color)',
          50: 'var(--primary-color)',
          100: 'var(--primary-color)',
          200: 'var(--primary-color)',
          300: 'var(--primary-color)',
          400: 'var(--primary-color)',
          500: 'var(--primary-color)',
          600: 'var(--primary-color)',
          700: 'var(--primary-color)',
          800: 'var(--primary-color)',
          900: 'var(--primary-color)',
        },
        secondary: {
          DEFAULT: 'var(--secondary-color)',
          50: 'var(--secondary-color)',
          100: 'var(--secondary-color)',
          200: 'var(--secondary-color)',
          300: 'var(--secondary-color)',
          400: 'var(--secondary-color)',
          500: 'var(--secondary-color)',
          600: 'var(--secondary-color)',
          700: 'var(--secondary-color)',
          800: 'var(--secondary-color)',
          900: 'var(--secondary-color)',
        },
        accent: {
          DEFAULT: 'var(--accent-color)',
          50: 'var(--accent-color)',
          100: 'var(--accent-color)',
          200: 'var(--accent-color)',
          300: 'var(--accent-color)',
          400: 'var(--accent-color)',
          500: 'var(--accent-color)',
          600: 'var(--accent-color)',
          700: 'var(--accent-color)',
          800: 'var(--accent-color)',
          900: 'var(--accent-color)',
        }
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif']
      }
    },
  },
  plugins: [],
}
