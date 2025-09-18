/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-noto-sans)', 'Noto Sans JP', 'system-ui', 'sans-serif']
      },
      animation: {
        'spin-slow': 'spin 6s linear infinite'
      }
    }
  },
  plugins: []
};
