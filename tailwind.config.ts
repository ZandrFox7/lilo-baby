import type { Config } from "tailwindcss";

// Medidas y tipografía calcadas de la portada de referencia (Canela → Cormorant, Suisse → Inter)
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#353331",
        "ink-soft": "#696663",
        sand: "#f1eee9",
        card: "#ebe6df",
        cocoa: "#8d5e3f",
        rosa: "#e3a6b0",
        // Verde WhatsApp más profundo: el texto blanco se lee bien (contraste 5:1, AA)
        wa: "#15803d",
        "wa-dark": "#116b33",
        // Café del logo un tono más oscuro para textos pequeños sobre fondos claros
        "cocoa-deep": "#7a4f33",
      },
    },
  },
  plugins: [],
} satisfies Config;
