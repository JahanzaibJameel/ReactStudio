import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// ✅ Clean Vite + React config (no tailwind import needed)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
