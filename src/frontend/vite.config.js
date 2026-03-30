/**
 * File: vite.config.js
 * Purpose: Vite configuration with React plugin, Tailwind CSS, and API proxy.
 */

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/generate": "http://localhost:8000",
      "/health": "http://localhost:8000",
    },
  },
});
