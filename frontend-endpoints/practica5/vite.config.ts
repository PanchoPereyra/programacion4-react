import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Tiene que coincidir con allow_origins en el main.py del backend
    port: 5174,
    strictPort: true,
  },
});
