export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        polar: {
          DEFAULT: '#0B1423',
          card: '#111C2E',
          border: '#1E293B',
        },
        frost: {
          DEFAULT: '#EEF2F6',
          card: '#FFFFFF',
          border: '#E2E8F0',
        },
        aurora: '#3DF5A6',
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
