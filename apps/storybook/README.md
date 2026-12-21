# @nito/storybook

Workbench for Nito components. BELLA-pattern: Storybook 8 + Vite + a11y addon + themes addon.

## Run

```bash
cd apps/storybook
npm install          # first time, ~45s
npm run storybook    # opens http://localhost:6006
```

## What loads

- **Stories**: every `*.stories.tsx` under `packages/react/` (currently just `Button`).
- **Tokens**: `tokens/nito.preview.css` is loaded globally via `.storybook/preview.ts`. Starter values; replace with the generated `tokens/variables.css` when Style Dictionary emits it.
- **Themes**: `data-theme="dark"` (default) and `data-theme="light"` toggle via the Themes addon.
- **Backgrounds**: `nito-dark` / `nito-light` / `image-backdrop` (to test glass over images).
- **a11y**: axe-core via `@storybook/addon-a11y`.

## Build

```bash
npm run build-storybook   # outputs storybook-static/
```

The built output can also serve as the public docs site (BELLA does this).

## When to replace this with something heavier

- When Storybook stops being the right workbench (e.g. need live token editing → add a custom addon)
- When the marketing site needs MDX pages + live components → consider Astro or Next.js at `apps/site/`
