module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#f8f4f0',
          dark: '#f0ebe4',
        },
        peach: {
          light: '#fde8d8',
          DEFAULT: '#f4956a',
          dark: '#e07a4f',
        },
        sage: {
          light: '#d6ede6',
          DEFAULT: '#7bc4a8',
          dark: '#5aaa8c',
        },
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        dm: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    }
  },
  plugins: []
}
