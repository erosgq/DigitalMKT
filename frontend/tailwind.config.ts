import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta Premium
        black: {
          DEFAULT: '#0B0B0F',
          soft: '#14141A', // grafite
          medium: '#1F2028', // cinza chumbo
        },
        graphite: '#14141A',
        'gray-lead': '#1F2028',
        gold: {
          DEFAULT: '#D4AF37', // dourado metálico
          soft: '#B8902E', // dourado suave
          light: '#E5C158', // variação mais clara para hover
        },
        'ice-white': '#F2F4F7',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(212, 175, 55, 0.3)',
        'gold-glow-sm': '0 0 10px rgba(212, 175, 55, 0.2)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)',
      },
      backgroundImage: {
        'gradient-black-graphite': 'linear-gradient(to bottom right, #0B0B0F, #14141A)',
        'gradient-graphite-black': 'linear-gradient(to bottom right, #14141A, #0B0B0F)',
      },
    },
  },
  plugins: [],
};

export default config;
