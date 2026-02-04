/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#e6ebf0',
          100: '#ccd6e0',
          200: '#99adc1',
          300: '#6685a3',
          400: '#335c84',
          500: '#003366',
          600: '#002952',
          700: '#001f3d',
          800: '#001429',
          900: '#000a14',
        },
        ivory: {
          50: '#ffffff',
          100: '#fffef8',
          200: '#fffdf1',
          300: '#fffcea',
          400: '#fffbe3',
          500: '#fffadc',
          600: '#ccc8b0',
          700: '#999684',
          800: '#666458',
          900: '#33322c',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
