/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: "#0f172a", // Slate-900 base
          primary: "#3b82f6", // Blue-500
          accent: "#8b5cf6", // Violet-500
          glow: "#60a5fa",   // Blue-400
          danger: "#ef4444", // Red-500
          success: "#10b981", // Emerald-500
          card: "rgba(30, 41, 59, 0.7)", // Semi-transparent slate
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'cyber-grid': "url('/grid-bg.svg')", // We'll need to create or mock this if not available, or use CSS radial gradient
        'hero-glow': "radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.15), transparent 70%)",
      }
    },
  },
  plugins: [],
}

