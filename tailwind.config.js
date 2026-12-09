/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { navy: '#07294b', ink: '#102b47', brand: '#ed2638', mist: '#f4f8fc', skybrand: '#0f6eac' },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      boxShadow: { soft: '0 18px 50px rgba(12,49,80,.09)', lift: '0 24px 60px rgba(6,38,73,.17)' }
    }
  },
  plugins: []
};
