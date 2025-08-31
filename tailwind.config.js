/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'serif': ['Georgia', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        'medium-green': '#1a8917',
        'medium-gray': '#6b6b6b',
        'medium-light-gray': '#f2f2f2',
      }
    },
  },
  plugins: [],
}
