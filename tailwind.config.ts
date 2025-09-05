import type { Config } from 'tailwindcss';
import scrollbar from 'tailwind-scrollbar';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        scroll: {
          thumb: '#A8E6A3',  // light green
          track: '#F0FDF4',  // very light green
        },
      },
    },
  },
  plugins: [scrollbar],
};

export default config;
