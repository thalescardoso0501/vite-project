/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Azul-marinho profundo — reflexo d'água da represa (cor de marca do book)
        deep: {
          50: '#eef2f6',
          100: '#d3dee8',
          200: '#a7bdd1',
          300: '#7b9bba',
          400: '#4f79a3',
          500: '#2f5b85',
          600: '#1c3f61',
          700: '#152f49',
          800: '#0f2337',
          900: '#0a1a29',
          950: '#06111b',
        },
        // Verde-oliva — vegetação / parque
        moss: {
          50: '#f3f5ee',
          100: '#e2e8d3',
          200: '#c6d2a9',
          300: '#a6b87d',
          400: '#8aa15c',
          500: '#6f8a45',
          600: '#566d35',
          700: '#42542a',
          800: '#333f21',
          900: '#28311b',
        },
        // Terracota — playground / wayfinding do book
        clay: {
          50: '#fdf4ee',
          100: '#fbe3d3',
          200: '#f4c19e',
          300: '#eb9d68',
          400: '#dd7d3e',
          500: '#c2632a',
          600: '#a04d20',
          700: '#7c3b1a',
          800: '#5f2f18',
          900: '#4a2615',
        },
        sand: '#f6f3ec',
        ink: '#101c26',
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(10, 26, 41, 0.25)',
        card: '0 4px 24px -6px rgba(10, 26, 41, 0.12)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      backgroundImage: {
        'wave-pattern': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 40'%3E%3Cpath d='M0 20 Q 25 0 50 20 T 100 20 T 150 20 T 200 20' fill='none' stroke='%23ffffff' stroke-opacity='0.08' stroke-width='2'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.08)', opacity: '0.85' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        ripple: {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
      },
      animation: {
        pulseSoft: 'pulseSoft 2.4s ease-in-out infinite',
        fadeUp: 'fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both',
        ripple: 'ripple 1.8s ease-out infinite',
      },
    },
  },
  plugins: [],
}
