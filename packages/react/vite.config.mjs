import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const here = (path) => fileURLToPath(new URL(path, import.meta.url));

/** What `npm pack` ships: dist/index.js, its types (tsc) and dist/styles.css. Inside this repository
 *  the apps read the source instead, through the "nito-source" condition in package.json. */
export default defineConfig({
  plugins: [
    react(),
    {
      // One stylesheet to import: the tokens first, then the components that read them.
      name: "nito-tokens",
      writeBundle() {
        writeFileSync(here("dist/styles.css"), readFileSync(here("../../tokens/variables.css"), "utf8") + "\n" + readFileSync(here("dist/styles.css"), "utf8"));
      },
    },
  ],
  build: {
    lib: { entry: here("index.ts"), formats: ["es"], fileName: "index" },
    minify: false,
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/],
      // Every component may hold state, so server-rendering frameworks have to treat the package as client code.
      output: { banner: '"use client";', assetFileNames: "styles.css" },
    },
  },
});
