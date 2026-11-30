import { defineConfig } from "vite";

export default defineConfig({
  base: "/team-store/",
  build: {
    rollupOptions: {
      input: {
        about: "./index.html",
        catalog: "./catalog.html",
        cart: "./cart.html",
      },
    },
  },
});
