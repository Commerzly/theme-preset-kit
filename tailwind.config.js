/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./preview/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        // Primary — RANGEEN magenta
        primary: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#ff5aa8',
          500: '#d6006e',
          600: '#b8005f',
          700: '#99004f',
          800: '#7a003f',
          900: '#5c0030',
          DEFAULT: '#d6006e',
        },
        // Secondary — ink (near-black)
        secondary: {
          50: '#f6f5f5',
          100: '#e7e4e5',
          200: '#c9c3c5',
          300: '#a49a9d',
          400: '#6f6259',
          500: '#3b3237',
          600: '#2a2226',
          700: '#191016',
          800: '#120b10',
          900: '#0a060a',
          DEFAULT: '#191016',
        },
        // Accent — deep green (category cards / eid-ready)
        accent: {
          50: '#f0f6f3',
          100: '#d7e8e0',
          200: '#aecfc1',
          300: '#7fb1a0',
          400: '#4f8f7b',
          500: '#1e3d34',
          600: '#183129',
          700: '#12251f',
          800: '#0c1915',
          900: '#060d0b',
          DEFAULT: '#1e3d34',
        },
        // Named brand tokens
        ink: '#191016',
        cream: '#faf6f1',
        magenta: '#d6006e',
        'magenta-light': '#ff5aa8',
      },
      fontFamily: {
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        heading: ['"Archivo Black"', 'Archivo', 'system-ui', 'sans-serif'],
        display: ['"Archivo Black"', 'Archivo', 'sans-serif'],
        mono: ['ui-monospace', 'Menlo', 'Monaco', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.75rem' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        '2xs': '0.125rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 2px 15px 0 rgba(0, 0, 0, 0.08)',
        'medium': '0 4px 25px 0 rgba(0, 0, 0, 0.1)',
        'hard': '0 10px 40px 0 rgba(0, 0, 0, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale': 'scale 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scale: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
  darkMode: 'class',
};