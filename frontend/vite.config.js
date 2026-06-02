import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api/users": {
        target: "http://localhost:30001",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, "")
      },
      "/api/orders": {
        target: "http://localhost:30002",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, "")
      },
      "/api/returns": {
        target: "http://localhost:30003",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, "")
      },
      "/api/analysis": {
        target: "http://localhost:30004",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, "")
      },
      "/api/action": {
        target: "http://localhost:30005",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, "")
      },
      "/api/alert": {
        target: "http://localhost:30006",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, "")
      }
    }
  }
});
