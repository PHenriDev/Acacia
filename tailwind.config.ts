import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ouro: {
          50:  "#FAF6EE", 100: "#F7F0E0", 200: "#EDE0C4",
          300: "#E8C97A", 400: "#D4AF5A", 500: "#C49A3C",
          600: "#A67C28",
        },
        marrom: {
          100: "#EDE8E0", 200: "#C4A882", 300: "#7A5C47",
          400: "#5C3D2E", 500: "#3D2B1F", 600: "#2A1F15",
        },
        creme: "#FAF6EE",
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans:  ["'Jost'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        premium: "0 8px 32px rgba(61,43,31,0.12), 0 2px 8px rgba(61,43,31,0.06)",
        card:    "0 2px 12px rgba(61,43,31,0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
