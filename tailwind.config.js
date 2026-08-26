/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#1a1a2e',
        panel: '#16213e',
        panelLight: '#1f2b47',
        border: '#2a3655',
        buy: '#16c784',
        sell: '#ea3943',
        text: '#e4e6eb',
        muted: '#8a94a7',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};