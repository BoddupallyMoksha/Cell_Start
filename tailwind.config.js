export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Source Sans Pro', 'sans-serif'],
        'cabin': ['Cabin', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],
      },
      colors: {
        'cellstart-blue': '#002f5c',
        'cellstart-text': '#0057a6',
      },
    },
  },
}