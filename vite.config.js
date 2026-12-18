import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base:
    process.env.WORKERS_CI || process.env.CF_PAGES
      ? "/"
      : "/space-webErnesto/",
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          firebase: ["firebase/app", "firebase/firestore"],
          sweetalert: ["sweetalert2"],
        },
      },
    },
  },
});
