/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1f2937',
        paper: '#f7f8fb',
        ringline: '#d8dde8',
        subway: {
          red: '#c23b3b',
          blue: '#2563eb',
          teal: '#0f9f8f',
          gold: '#c88911',
          green: '#2f8f57'
        }
      },
      boxShadow: {
        soft: '0 10px 30px rgba(31, 41, 55, 0.08)'
      }
    }
  },
  plugins: []
};
