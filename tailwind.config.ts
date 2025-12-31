/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#4CAF50',    // vert doux
        secondary: '#FF9800',  // orange chaleureux
        accent: '#795548',     // marron clair
        background: '#F5F5F5', // fond clair
        text: '#212121',       // texte gris foncé/noir
      },
    },
  },
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
}
