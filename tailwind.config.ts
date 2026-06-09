import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: "#f2fbf5",
          100: "#dff5e8",
          500: "#3d9b63",
          600: "#2f855a",
          700: "#247247"
        },
        peach: {
          100: "#ffe7db",
          300: "#ffb58f",
          500: "#f47c45"
        }
      },
      boxShadow: {
        soft: "0 18px 50px rgba(30, 58, 42, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
