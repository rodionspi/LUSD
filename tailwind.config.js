const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,ts,tsx}',
  ],
  theme: {
    screens: {
      xs: '360px',
      small: '480px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      large: '1440px',
      '2xl': '1536px',
      '3xl': '1861px',
    },
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        lg: '2rem',
        '2xl': '3rem',
      },
      screens: {
        '2xl': '1440px',
      },
    },
    extend: {
      colors: {
        charcoal: '#050505',
        ash: '#141214',
        brand: {
          base: '#A40808',
          accent: '#FB5D5F',
          muted: '#403A42',
        },
      },
      fontFamily: {
        'inter-tight': ['"Inter Tight"', ...defaultTheme.fontFamily.sans],
      },
      spacing: {
        11: '2.75rem',
        13.5: '3.375rem',
        57: '14.25rem',
        '123px': '123px',
      },
      fontSize: {
        '17px': '17px',
      },
      borderRadius: {
        hero: '36px',
        card: '20px',
      },
      boxShadow: {
        hero: '0 40px 120px rgba(5, 5, 5, 0.45)',
        card: '0 20px 60px rgba(6, 5, 14, 0.08)',
      },
      keyframes: {
        'partners-marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        'partners-marquee': 'partners-marquee 24s linear infinite',
      },
      backgroundImage: {
        'radial-brand': 'radial-gradient(circle at top left, rgba(164,8,8,0.45), transparent 55%)',
        'radial-charcoal': 'radial-gradient(circle at bottom right, rgba(20,20,20,0.85), #050505)',
      },
      screens: {
        'mobile-only': { max: '639px' },
      },
    },
  },
  plugins: [],
};