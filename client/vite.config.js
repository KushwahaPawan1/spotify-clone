import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// /api requests are forwarded to the backend, so the cookie is same-origin and no CORS setup is needed
export default defineConfig({
  plugins: [react()],
  server: { proxy: { "/api": "http://localhost:3000" } },
});
