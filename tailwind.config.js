import plugin from 'tailwindcss/plugin';

/** @type {import('tailwindcss').Config} */
const config = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['var(--font-inter)', 'serif']
      },
      colors: {
        accent: '#dc2f02', //B8C0FF - light blue  // dc2f02 - bright orange
        light: '#f8f8ff',
        dark: '#0a0908'
      },
      fontSize: {
        sm: '1rem',
        md: '1.3rem',
        lg: '2.5rem',
        xl: '5rem',
        '2xl': '15rem',
        '3xl': '28rem',
        '4xl': '40rem'
      }
    }
  },
  plugins: [
    // Same rule as useIsMobile, but in CSS, so server-rendered pages get the right layout on first paint.
    plugin(({ addVariant }) => {
      addVariant('mob', 'html:not([data-device=desktop]) &');
      addVariant('desk', 'html[data-device=desktop] &');
    })
  ]
};

export default config;
