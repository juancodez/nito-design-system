# Set Nito up in another project

For a React 18 or 19 app built with Vite. `@nito/react` is not on npm yet, so the app uses it from source.

1. Clone the repository next to the app: `git clone https://github.com/juancodez/nito-design-system.git`
2. Point the package name at it in `vite.config.ts`:

```ts
import { fileURLToPath } from "node:url";

const nito = fileURLToPath(new URL("../nito-design-system", import.meta.url));
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@nito/react": `${nito}/packages/react/index.ts` }, dedupe: ["react", "react-dom"] },
  server: { fs: { allow: [".", nito] } },
});
```

3. The same in `tsconfig.json`, so types work: `"paths": { "@nito/react": ["../nito-design-system/packages/react/index.ts"] }`
4. Load the tokens once, where the app starts: `import "../../nito-design-system/tokens/variables.css";`
5. Give the page its ground: `body { margin: 0; background: var(--nito-bg-canvas); color: var(--nito-text-interactive); font-family: var(--nito-type-family-sans); }`
6. Load the Outfit font, for example with `@fontsource/outfit`.

Dark is the default. `<html data-theme="light">` turns it light, and `--nito-density` on any element changes the spacing inside it.

Copy the folder `.claude/skills/nito-ui` into the app, so agents there find the component list.
