# @nito/storybook

Workbench for Nito components. BELLA-pattern: Storybook 8 + Vite + a11y addon + themes addon.

## Run

```bash
# from the repository root
npm install          # first time
npm run storybook    # opens http://localhost:6006
```

## What loads

- **Stories**: every `*.stories.tsx` under `packages/react/`.
- **Foundations**: the raw and semantic colors, and the prop names from other libraries that Nito accepts. They live in `packages/react/foundations/`.
- **Tokens**: the generated `tokens/variables.css` is loaded globally via `.storybook/preview.ts`. Change the JSON and run `npm run tokens`.
- **Themes**: `data-theme="dark"` (default) and `data-theme="light"` toggle via the Themes addon.
- **Backgrounds**: the canvas follows the theme; `image-backdrop` tests glass over images.
- **a11y**: axe-core via `@storybook/addon-a11y`.

## Build

```bash
npm run build-storybook   # outputs storybook-static/; the site build puts it at /storybook/
```

The built output can also serve as the public docs site (BELLA does this).

## When to replace this with something heavier

- When Storybook stops being the right workbench (e.g. need live token editing → add a custom addon)
- When the marketing site needs MDX pages + live components → consider Astro or Next.js at `apps/site/`
