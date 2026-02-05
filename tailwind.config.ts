import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1e40af',
        success: '#10b981',
        danger: '#ef4444'
      }
    }
  },
  plugins: []
};

export default config;
