/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#0A0A0A',
        darkCard: '#141414',
        darkBorder: '#222222',
        primaryRed: '#FF3B30', 
        secondaryRed: '#BF1E15',
        goldAccent: '#FFD700',
        glowRed: 'rgba(255, 59, 48, 0.25)',
      },
      boxShadow: {
        neonRed: '0 0 15px rgba(255, 59, 48, 0.4)',
        neonRedStrong: '0 0 25px rgba(255, 59, 48, 0.65)',
        neonGold: '0 0 15px rgba(255, 215, 0, 0.4)',
      }
    },
  },
  plugins: [],
}
