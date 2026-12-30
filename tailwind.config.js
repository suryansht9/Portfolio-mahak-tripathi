/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#142B49',
          secondary: '#203F63',
          deep: '#0E2038',
          soft: '#EEF3F9',
        },
        accent: {
          DEFAULT: '#4779A8',
          light: '#6D9BC4',
          muted: '#D8E5F2',
        },
        surface: {
          bg: '#F7F9FC',
          white: '#FFFFFF',
          border: '#E3E9F2',
        },
        ink: {
          DEFAULT: '#202A35',
          secondary: '#697586',
          muted: '#8B96A5',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Manrope', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px -6px rgba(20, 43, 73, 0.06), 0 1px 3px rgba(20, 43, 73, 0.04)',
        'card-hover': '0 18px 40px -12px rgba(20, 43, 73, 0.12), 0 4px 12px rgba(20, 43, 73, 0.05)',
        nav: '0 1px 0 rgba(20, 43, 73, 0.07), 0 8px 30px -12px rgba(20, 43, 73, 0.08)',
      },
    },
  },
  plugins: [],
};
