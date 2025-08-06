import { defineConfig } from "vite";

export default defineConfig({
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        white: "#FFFFFF",
        stone: {
          100: "#F3E5D8",
          150: "#E4DED8",
          600: "#5C5249",
          900: "#2B2725",
        },
        brown: {
          800: "#673b28",
        },
        rose: {
          50: "#FFF0F5",
          100: "#FFF0FA",
          800: "#7A284E",
          900: "#501A34",
        },
      },
    },
  },
  plugins: [],
});
