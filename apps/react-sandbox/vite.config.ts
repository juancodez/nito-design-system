import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Published under /portal/ on the Nito site.
export default defineConfig({
  base: "/portal/",
  resolve: { conditions: ["nito-source"] }, // the components as written, not their build
  plugins: [react()],
});
