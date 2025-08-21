/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['var(--font-poppins)'],
        'roboto-mono': ['var(--font-roboto-mono)'],
        'mona-sans': ['var(--font-mona-sans)'],
      },
    },
  },
  plugins: [],
}
