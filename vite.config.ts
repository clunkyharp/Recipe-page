import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: '/recipe-page/',
  plugins: [tailwindcss()],
});
