/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    'bg-primary-light',
    'bg-primary-dark',
    'bg-secondary-light',
    'bg-secondary-dark',
    'bg-accent',
    'bg-neutral-dark',
    'bg-neutral-light',
    'text-primary-light',
    'text-primary-dark',
    'text-secondary-light',
    'text-secondary-dark',
    'text-accent',
    'text-neutral-dark',
    'text-neutral-light'
  ],
  theme: {
    extend: {
      colors: {
        'primary-light': '#87A96B', // Sage green
        'primary-dark': '#2D5016', // Forest green
        'secondary-light': '#F5F1EB', // Warm beige
        'secondary-dark': '#FEFCF8', // Cream
        'accent': '#E07A5F', // Sunset orange
        'neutral-dark': '#36454F', // Charcoal
        'neutral-light': '#9CA3AF', // Soft gray
      },
      fontFamily: {
        'sans': ['Inter', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        'smooth': '0 4px 20px rgba(0, 0, 0, 0.05)',
        'hover': '0 10px 40px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
}
