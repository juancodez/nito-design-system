import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Social cards need absolute URLs; Vercel provides the production host at build time.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = host ? `https://${host}` : "http://localhost:4173";

export default defineConfig({
  plugins: [react(), { name: "site-url", transformIndexHtml: (html) => html.replaceAll("%SITE%", site) }],
});
