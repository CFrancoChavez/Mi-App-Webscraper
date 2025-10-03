import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 3001, // Puedes cambiar el puerto si es necesario
    proxy: {
      "/api": {
        target: "http://localhost:3000", // Servidor backend
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
