/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--canvas-base)",
        foreground: "var(--text-primary)",
        muted: "var(--text-muted)",
        accent: "#27272a"
      }
    }
  },
  plugins: []
};
