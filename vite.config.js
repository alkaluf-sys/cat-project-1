import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
// base: "./" makes asset URLs relative so the build works whether it's served
// from the domain root or a GitHub Pages project subpath (/<repo>/).
export default defineConfig({
  base: "./",
  plugins: [react()],
});
