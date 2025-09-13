/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f8fafc",
          100: "#eef2f7",
          200: "#e2e8f0",
          900: "#0b1b2b"
        },
        trika: {
          navy: "#0b2b4b",
          orange: "#f59e0b"
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "Avenir", "Helvetica", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 10px 30px rgba(245, 158, 11, 0.25)"
      }
    },
  },
  plugins: [],
}
