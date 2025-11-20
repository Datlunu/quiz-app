/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#e0f2ff',
          DEFAULT: '#2563eb',
          dark: '#1d4ed8',
        },
      },
      boxShadow: {
        card: '0 10px 25px rgba(37, 99, 235, 0.08)',
      },
    },
  },
  plugins: [],
}

