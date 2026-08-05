// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // <--- YE LINE HONI HI CHAHIYE
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Aap premium white & purple combinations define kar sakte hain
        premium: {
          white: '#FFFFFF',
          bg: '#F8F9FA',
          purple: '#7C3AED', // Primary Purple (White theme me useful)
          darkpurple: '#1E1B4B', // Dark Purple (Default dark theme me useful)
        }
      }
    },
  },
  plugins: [],
}