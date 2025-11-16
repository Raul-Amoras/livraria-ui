/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,css,ts}"
  ],
  theme: {
    fontSize: {
      'xs': '0.625rem',
      'sm': '0.75rem',
      'md': '0.8125rem',
      'base': '0.875rem',
      'lg': '1rem',
      'xl': '1.125rem',
      '2xl': '1.25rem',
      '3xl': '1.5rem',
      '4xl': '2rem',
      '5xl': '2.25rem',
      '6xl': '2.5rem',
      '6.5xl': '2.75rem',
      '7xl': '3rem',
      '8xl': '4rem',
      '9xl': '6rem',
      '10xl': '8rem'
    },
    screens: {
      sm: '600px',
      md: '960px',
      lg: '1200px',
      lgg: '1370px',
      xl: '1823px',
      '2xl': '2000px'
    },
    extend: {
      boxShadow: {
        'cust': '0.063rem 0 1.25rem 0 rgba(134,144,163)',
      }
    },
  },
  plugins: [],
}

