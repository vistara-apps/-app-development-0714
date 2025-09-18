/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(0 0% 95%)',
        text: 'hsl(220 10% 15%)',
        muted: 'hsl(220 10% 40%)',
        accent: 'hsl(250 60% 50%)',
        primary: 'hsl(220 20% 10%)',
        surface: 'hsl(0 0% 100%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 10%, 10%, 0.12), 0 2px 0 hsla(220, 10%, 10%, 0.04)',
      },
      spacing: {
        'lg': '16px',
        'md': '8px',
        'sm': '4px',
        'xl': '24px',
      },
    },
  },
  plugins: [],
}