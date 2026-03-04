/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        arabic: ["Cairo", "IBM Plex Sans Arabic", "sans-serif"],
        english: ["Inter", "Poppins", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 20px rgba(58, 134, 255, 0.45)",
        glass: "0 8px 32px rgba(0,0,0,0.25)"
      }
    }
  },
  plugins: []
};
