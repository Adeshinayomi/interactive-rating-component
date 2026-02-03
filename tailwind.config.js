/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*html'],
  theme: {
    extend: {
      colors:{
        Orange500: "hsl(25, 97%, 53%)",
        White: "hsl(0, 100%, 100%)",
        Grey500: "hsl(217, 12%, 63%)",
        Grey900: "hsl(213, 19%, 18%)",
        Grey950: "hsl(216, 12%, 8%)"
      },
      fontFamily:{
        overpass:['Overpass','san-serif']
      }

    },
  },
  plugins: [],
}

