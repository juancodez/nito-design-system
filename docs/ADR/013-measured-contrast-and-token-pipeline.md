# ADR 013 — Contrast is measured on rendered pixels; tokens are generated

**Status:** Accepted. The 7:1 gap for body text is closed by ADR 016.
**Date:** 2026-12-23

## Context

Nito paints text on translucent glass over a moving metallic gradient. axe-core cannot compute contrast there, so it answers "needs review" instead of failing. The project read that as passing. The first pixel measurement found 255 failing text/theme/state combinations, most of them dim text and placeholders in both themes. (Some came from the first version of the measuring script; the real ones are what the decisions below fix.)

Token values lived in a hand-written `tokens/nito.preview.css`, and components carried fallback literals (`var(--nito-space-5, 24px)`) that had drifted from it.

## Decisions

1. **Measure what is on screen.** `scripts/contrast-pairs.mjs` hides the ink, screenshots the ground behind each text and icon at three points of the metal's drift, and takes the worst pixel. Thresholds: 4.5:1 text, 3:1 large text and icons. Results are written to each contract's `$extensions.nito.a11y` with the date.
2. **Dim text is stronger.** `--nito-text-dim` moves to `#bcbcc6` (dark) and `#46464e` (light). It has to survive the brightest stop of the chrome gradient, not just the page.
3. **Floating and data-dense surfaces use the strong plate.** Select and DatePicker panels, Dialog, Toast and Table sit on `--nito-glass-plate-strong`. The identity stays in the rim; the ground gets calm enough to read on.
4. **Metal used as a fill needs its own gradient.** The 9-stop gold rim gradient runs to near-black, so no single ink color works on it. Selected tab and selected day use `--nito-locked-metal-gold-fill` with `--nito-text-on-gold`.
5. **`variant` picks the metal, `hierarchy` picks how much of it.** `variant="danger"` had no visual effect before: a destructive primary button rendered gold.
6. **Tokens are generated.** `tokens/primitives.tokens.json` + `tokens/semantic.tokens.json` → `npm run tokens` → `tokens/variables.css`. A 100-line script does it; Style Dictionary earns its place when a second output platform exists. Components use bare `var(--nito-*)` with no fallback, and `npm run check:contracts` fails on undefined tokens and raw values.

## Consequences

- AA is verified for every story at rest and with popups open. Hover states are not measured.
- `accessibility.md` DR1 aims for 7:1 body text. The worst rendered case is lower (see the contracts), so that target is **not** met everywhere; AA is.
- axe's `color-contrast` "needs review" count is expected and covered by the pixel measurement.
