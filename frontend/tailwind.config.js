/** @type {import('tailwindcss').Config} */
// TourFlow green theme (approved sample): #E4EEEA / #A9CDB8 / #3E8E7E / #123B36
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#E4EEEA",
          100: "#D3E6DC",
          200: "#A9CDB8",
          300: "#7FB8A6",
          500: "#3E8E7E",
          600: "#2F7566",
          700: "#276355",
          900: "#123B36",
        },
        ink: { 900: "#123B36", 700: "#2C554D", 500: "#47665C" },
        slate: {
          50: "#E4EEEA",
          100: "#DCE9E2",
          200: "#B9D2C4",
          300: "#A9CDB8",
          400: "#7FA392",
          500: "#5C7F70",
          700: "#2C554D",
          800: "#1D4A42",
          900: "#123B36",
        },
      },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
      boxShadow: {
        card: "0 1px 2px rgba(18,59,54,.05), 0 8px 24px -12px rgba(18,59,54,.14)",
      },
    },
  },
  plugins: [],
};
