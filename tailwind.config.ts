import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        columbia: {
          // Light lavender. (The scale keeps the name "columbia" so every existing color
          // class picks up the new palette without further edits.)
          50: '#f8f5ff',
          100: '#f0eaff',
          200: '#e2d8fb',
          300: '#cdbdf6',
          400: '#b29cef',
          500: '#9780e6',
          600: '#7c5fd3',
          700: '#6849b8',
          800: '#553b97',
          900: '#432f76',
        },
      },
    },
  },
  plugins: [],
};

export default config;
