/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./about-us.html",
    "./contact.html",
    "./guestbook.html",
    "./maidhen.html",
    "./pies-frescos.html",
    "./retro-reviews.html",
    "./ut99.html",
    "./emulators/vircon32web/Vircon32Web.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#213885',
        secondary: '#ecdfd2',
        accent: '#5f3475',
        dark: '#081849',
        light: '#cccacc',
        magenta: '#893172',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    }
  },
  plugins: [],
}
