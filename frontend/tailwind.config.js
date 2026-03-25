/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0b10',
        card: '#12141d',
        muted: '#8f94a8',
        brand: '#6e7bff',
        accent: '#22d3ee'
      },
      boxShadow: {
        glow: '0 10px 30px rgba(110, 123, 255, 0.25)'
      },
      animation: {
        'float-soft': 'floatSoft 6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease-out'
      },
      keyframes: {
        floatSoft: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: []
};
