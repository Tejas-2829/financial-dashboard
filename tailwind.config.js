/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#EF4444"
        }
      },
      boxShadow: {
        card: "0 4px 14px rgba(0,0,0,0.08)"
      }
    },
  },
  plugins: [],
}
