import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
import { copyFileSync } from "fs";

// GitHub Pages has no SPA fallback: serving index.html as 404.html lets
// deep links such as /sobre load the app instead of a GitHub 404 page.
const spaFallback = () => ({
  name: "spa-fallback-404",
  apply: "build",
  closeBundle() {
    copyFileSync(resolve(__dirname, "dist/index.html"), resolve(__dirname, "dist/404.html"));
  },
});

export default defineConfig({
  plugins: [vue(), spaFallback()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
  server: {
    port: 3000,
  },
  base: "/portfolio-vue-3/",
  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false,
    chunkSizeWarningLimit: 600, // three.js chunk is lazy-loaded behind the loading screen
  },
});
