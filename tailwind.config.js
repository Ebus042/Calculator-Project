/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      animation: {
        blink: "blink 1s infinite",
      },
      keyframes: {
        blink: {
          "0%, 100%": { backgroundColor: "#ff4d4d" },
          "50%": { backgroundColor: "#ffb3b3" },
        },
      },
      fontFamily: {
        poppins: ["Poppins", "sans serif"],
      },
    },
  },
  plugins: [],
};
