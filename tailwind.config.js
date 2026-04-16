/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f5f3ff",
          500: "#5f3dc4",
          600: "#4c2e9e",
        },
        accent: {
          blue: "#3b82f6",
          amber: "#f59e0b",
          emerald: "#10b981",
        },
      },
      boxShadow: {
        card: "0 1px 3px 0 rgb(0 0 0 / 0.02), 0 2px 6px -1px rgb(0 0 0 / 0.05)",
        "card-hover":
          "0 4px 12px 0 rgb(0 0 0 / 0.06), 0 0 0 1px rgb(0 0 0 / 0.02)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
    },
  },
};
