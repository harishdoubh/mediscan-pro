/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0f1e',
        surface: '#111827',
        card: '#1a2235',
        primary: '#3b82f6',
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444',
        textPrimary: '#f1f5f9',
        textSecondary: '#94a3b8',
        borderColor: '#1e293b' // `border` clashes with tailwind's `border` utility sometimes, named it borderColor
      }
    },
  },
  plugins: [],
}
