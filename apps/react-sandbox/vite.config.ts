import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Published under /portal/ on the Nito site.
export default defineConfig({ base: "/portal/", plugins: [react()] });
