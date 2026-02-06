/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": {
          DEFAULT: "#0066ff",
          "blue": "#136aec",
          "green": "#13ec5b",
          "bright-blue": "#0667f9",
          "deep-blue": "#0d69f2",
          "vibrant-green": "#19e66b",
          "sky": "#06a8f9",
        },
        "background": {
          "light": "#f5f7f8",
          "dark": "#0f1723",
          "gray-light": "#f2f4f6",
          "green-light": "#f6f8f6",
        },
        "surface": {
          "light": "#ffffff",
          "dark": "#1a2432",
          "slate": "#1e293b",
          "navy": "#1a2634",
          "green": "#162e1e",
          "forest": "#1c2e22",
          "dark-gray": "#1a2636",
          "deep-green": "#1a3322",
          "charcoal": "#1a202c",
          "dark-green": "#182c20",
          "rich-green": "#1a3324",
          "deep-forest": "#1c3326",
        },
        "text-main": {
          "light": "#101418",
          "dark": "#e2e8f0",
        },
        "text-sub": {
          "light": "#5e718d",
          "dark": "#94a3b8",
        },
        "divider": {
          "light": "#e2e8f0",
          "dark": "#2d3748",
        },
        "success": "#22c55e",
        "warning": "#f59e0b",
        "danger": "#ef4444",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"],
        "jakarta": ["Plus Jakarta Sans", "sans-serif"],
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
        "full": "9999px",
      },
      boxShadow: {
        "soft": "0 2px 8px -2px rgba(0, 0, 0, 0.05)",
        "glow": "0 4px 20px -2px rgba(0, 102, 255, 0.3)",
        "card": "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
