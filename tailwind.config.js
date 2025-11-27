 /** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Public Sans"', '"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Lexend"', 'sans-serif'],
      },
      colors: {
        primary: "#07bc0c",
        "primary-dark": "#06960a",
        "primary-light": "rgba(7, 188, 12, 0.1)",
        secondary: "#2D3748",
        accent: "#F2C94C",
        // Backgrounds
        "background-light": "#f5f8f6",
        "background-dark": "#102210",
        // Dark mode specifics
        "dark-card": "#1a2530", // Merged panel color
        "dark-text": "#E2E8F0",
        "dark-subtext": "#A0AEC0",
        // Status colors
        success: "#07bc0c",
        error: "#ef4444",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}
