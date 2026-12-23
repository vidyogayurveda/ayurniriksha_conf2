/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1976d2',
        secondary: '#26c6da',
        success: '#4caf50',
        warning: '#ff9800',
        error: '#f44336',
        info: '#00bcd4',
        light: '#f5f5f5',
        white: '#ffffff',
        dark: '#212121',
      },
      fontFamily: {
        sans: ['Segoe UI', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif'],
      },
    },
  },
  plugins: [],
}