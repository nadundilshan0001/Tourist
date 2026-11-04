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
        // Tourist brand blue palette
        primary: {
          DEFAULT: '#0B4F8A',
          50: '#E8F3FC',
          100: '#DCEBF8',
          200: '#BFE3F7',
          300: '#90CAEF',
          400: '#5AAFE5',
          500: '#2E91D6',
          600: '#1A73B8',
          700: '#0B4F8A',
          800: '#0A3D6E',
          900: '#0F1E2E',
        },
        accent: {
          DEFAULT: '#BFE3F7',
          dark: '#0F1E2E',
        },
        background: '#F5F8FC',
        surface: '#FFFFFF',
        'text-primary': '#0F1E2E',
        'text-muted': '#6B7E9B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
