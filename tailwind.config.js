/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          50: '#EFF4FF',
          100: '#DBE7FE',
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#1E40AF'
        },
        secondary: {
          DEFAULT: '#22C55E',
          50: '#EEFCF3',
          500: '#22C55E',
          600: '#16A34A'
        },
        accent: {
          DEFAULT: '#F97316',
          50: '#FFF4EB',
          500: '#F97316',
          600: '#EA580C'
        }
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif']
      },
      borderRadius: {
        xl2: '1.25rem'
      },
      backgroundImage: {
        'route-dash':
          "repeating-linear-gradient(90deg, currentColor 0 10px, transparent 10px 18px)"
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(15, 23, 42, 0.12)'
      }
    }
  },
  plugins: []
};
