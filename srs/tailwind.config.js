/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        foreground: "#ffffff",
        card: "#1a1a1a",
        "card-foreground": "#ffffff",
        primary: "#ffffff",
        "primary-foreground": "#000000",
        muted: "#404040",
        "muted-foreground": "#a0a0a0",
        input: "#404040",
        border: "#404040",
        accent: "#ffffff",
        "accent-foreground": "#000000",
      },
    },
  },
  plugins: [],
}

