/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FDFBF4',
          100: '#FAF4E1',
          200: '#F3E5BF',
          300: '#EAD397',
          400: '#E0BD6A',
          500: '#D4AF37', // Primary Luxury Gold
          600: '#B89228',
          700: '#91701E',
          800: '#73581C',
          900: '#5F481B',
          950: '#35270D',
        },
        dark: {
          bg: '#0B0C10',
          surface: '#12141C',
          card: '#1A1D29',
          border: '#282C3E',
        },
        light: {
          bg: '#F8F9FA',
          surface: '#FFFFFF',
          card: '#F1F3F6',
          border: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Noto Sans Georgian', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Noto Sans Georgian', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px -5px rgba(212, 175, 55, 0.3)',
        'gold-glow-lg': '0 0 40px -10px rgba(212, 175, 55, 0.4)',
        'luxury': '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F3E5BF 0%, #D4AF37 50%, #91701E 100%)',
        'gold-gradient-subtle': 'linear-gradient(135deg, rgba(212, 175, 55, 0.15) 0%, rgba(145, 112, 30, 0.05) 100%)',
      }
    },
  },
  plugins: [],
}
