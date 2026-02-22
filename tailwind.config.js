/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        kalameh: ["Kalameh", "Tahoma", "sans-serif"],
        ayandeh: ["Kalameh", "Tahoma", "sans-serif"], // Ayandeh unavailable, fallback to Kalameh
        sahel: ["Sahel", "Tahoma", "sans-serif"],
        satoshi: ["Inter", "sans-serif"], // Satoshi unavailable, fallback to Inter
        opensans: ["Kalameh", "Tahoma", "sans-serif"], // OpenSans used in design, fallback
      },
      colors: {
        primary: "#3B82F6",
        "primary-light": "#60A5FA",
        dark: "#E5E7EB",
        "text-body": "#B6C2DA",
        "text-muted": "#94A3B8",
        "card-bg": "#121A2B",
        page: "#05070D",
        section: "#0B1220",
        surface: "#121A2B",
        "surface-2": "#1B263B",
        line: "#24324A",
        orange: "#F08019",
        purple: "#C452FF",
        green: "#00BD48",
        blue: "#528FFF",
      },
      borderRadius: {
        '99': '99px',
      },
    },
  },
  plugins: [],
};
