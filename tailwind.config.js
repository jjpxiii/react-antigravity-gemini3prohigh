/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "simpsons-yellow": "#FFD90F",
        "simpsons-blue": "#009DDC",
        "simpsons-red": "#E3001B", // Example red
      },
      fontFamily: {
        sans: ['"Komika Axis"', "sans-serif"], // Assuming we might add a custom font later, or just use user system fonts
      },
    },
  },
  plugins: [],
};
