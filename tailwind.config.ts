import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#d9e6ff',
          600: '#1d3f72',
          700: '#17345f',
          800: '#122b4e'
        },
        accent: '#1f6b5c'
      }
    }
  },
  plugins: []
};

export default config;
