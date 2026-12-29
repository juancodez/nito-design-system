# Typography

- **Status:** Current
- **Owns:** scale, weight, typeface, case, line length, line height, pairing — with glass-aware adjustments
- **Contracts:** every contract that displays text + `tokens/primitives.tokens.json → font.*`

---

## Intent

Glass surfaces are visually busy — reflections, highlights, backdrop content. Typography in Nito must stay clearly legible against that complexity, which raises the bar for minimum weight, size, and contrast. The primary typeface (Outfit) was chosen for its strong geometric forms that survive glass blur while still feeling approachable.

Typography also carries hierarchy without relying on color — per [ADR 007](../ADR/007-no-brand-color-metallic-is-the-accent.md), Nito has no brand color, so weight, size, and position do the emphasis work alongside the metallic edge.

---

## Principles

- **DR1 — Primary typeface is Outfit.** Open-source variable sans (SIL OFL). Weights 400 / 500 / 600 / 700 ship. Loaded from Google Fonts or self-hosted (consumer choice).
- **DR2 — Minimum body weight over glass is 500.** Weight 400 (regular) is fine over solid surfaces; over glass it disappears. Any body text rendered on a `glass.*` surface uses weight 500 minimum. The `audit-tokens` skill reviews this; no script measures it.
- **DR3 — Type over glass respects AA against the glass, not against what's behind it.** Per [accessibility DR2 — worst-ground-wins](./accessibility.md). A body line sitting on `glass.medium` is measured against `glass.medium`, not the page underneath.
- **DR4 — The scale is a 1.25 major third from a 16px body** ([ADR 014](../ADR/014-every-documented-value-is-a-token.md)). `body-lg` (18px) and `label` (13px) sit between its steps for interface text. 11 named steps from `caption` to `display-xl`. Consumers pick steps by name, never by raw value.
- **DR5 — 3 or 4 distinct text sizes per screen.** More sizes produce visual noise. Fewer produce flat hierarchy. A screen with 7 sizes is a screen with 7 priorities — pick 3 or 4.
- **DR6 — 1 font family to load.** Nito uses only Outfit for text. Code and keys use `--nito-type-family-mono`, the monospace font already on the reader's device, so nothing more is downloaded ([ADR 017](../ADR/017-third-component-wave.md)).
- **DR7 — 4 weights (400, 500, 600, 700).** More weights add fonts to load; fewer flatten hierarchy. 4 is the balance.
- **DR8 — Body line length: 45–75 characters.** Per weave. Text and page sections use `--nito-layout-measure`.
- **DR9 — Line height is per-step, not one value.** A single line-height value doesn't work across the 11-step scale — small text needs more leading for readability, large text needs less to avoid appearing stretched. Per Elisa Castro's typography-foundation principle (verify against `references/elisa-castro/Curso Design System-Design Tokens.pdf`), each scale step has its own line-height:

| Scale step | Font size | Line-height | Rationale |
|---|---|---|---|
| `caption` | 12px | 1.40 (16.8px) | small text needs more leading for scannability |
| `body-sm` | 14px | 1.50 (21px) | reading comfort for small body copy |
| `body` | 16px | 1.50 (24px) | the reading comfort target per weave + Elisa |
| `body-lg` | 18px | 1.50 (27px) | sustained reading |
| `heading-sm` | 20px | 1.30 (26px) | transitional — not tight, not loose |
| `heading` | 25px | 1.25 (31.3px) | headline balance |
| `heading-lg` | 31.2px | 1.20 (37.5px) | editorial headline |
| `display-sm` | 39.1px | 1.15 (44.9px) | display start |
| `display` | 48.8px | 1.10 (53.7px) | display tight |
| `display-lg` | 61px | 1.05 (64.1px) | tighter — big type reads crammed if loose |
| `display-xl` | 76.3px | 1.00 (76.3px) | tightest — the piece carries by form, not leading |

The pattern: body copy holds at 1.5, heading sizes compress progressively toward 1.0 at display-xl. This mirrors Elisa's "interlineado proporcional al tamaño" principle — line-height is inversely proportional to size, bounded by 1.0 at the top and 1.5 at body.
- **DR10 — Sentence case is default; title case only for display.** Small UI labels, button text, body — all sentence case. Only display-sized headings may use title case for editorial contexts (opt-in).
- **DR11 — No letter-spacing adjustments on body.** Outfit is designed with correct metrics. Body copy uses `letter-spacing: 0`. Display headings may use `letter-spacing: -0.02em` for optical balance. Document any exceptions.

---

## Checks

| Principle | Target | How to check |
|---|---|---|
| DR1 | Outfit loaded in document | font-loading test |
| DR2 | weight ≥ 500 over glass | Review |
| DR3 | contrast ≥ 7:1 body (AAA), 4.5:1 accent (AA) measured vs glass surface | `scripts/contrast-pairs.mjs` |
| DR4 | all font sizes from the 11-step scale | `check:contracts` |
| DR5 | ≤ 4 distinct sizes per Storybook story | Storybook lint |
| DR6 | one `font-family` in `tokens/primitives.tokens.json → font.family` | schema check |
| DR7 | 4 weight tokens ship, no more | schema check |
| DR8 | typographic containers have `max-width` set to 65ch or similar | layout audit |
| DR9 | each font-size token has a paired line-height token per the per-step table | token check + schema |

### Review targets

| Check | Target |
|---|---|
| Primary typeface | Outfit (variable) |
| Weights | 400, 500, 600, 700 |
| Scale ratio | 1.25 (major third) |
| Number of scale steps | 11 |
| Minimum weight over glass | 500 |
| Body line length | 45–75 characters |
| Body line height (body-sm, body, body-lg) | 1.50 |
| Heading line height (heading-sm) | 1.30 |
| Heading line height (heading) | 1.25 |
| Heading line height (heading-lg) | 1.20 |
| Display line height (display-sm) | 1.15 |
| Display line height (display) | 1.10 |
| Display line height (display-lg) | 1.05 |
| Display line height (display-xl) | 1.00 |
| Caption line height | 1.40 |
| Distinct sizes per screen | 3 or 4 |
| Case for body + UI | sentence |

---

## In this system

| Principle | Carried by |
|---|---|
| DR1 | `tokens/primitives.tokens.json → font.family.primary` = `"Outfit", system-ui, sans-serif` |
| DR2 | `tokens/semantic.tokens.json → text.body.{solid\|glass}.weight` |
| DR3 | `scripts/contrast-pairs.mjs` + `$extensions.nito.a11y` on text tokens |
| DR4 | `tokens/primitives.tokens.json → type.{caption\|body-sm\|body\|body-lg\|heading-sm\|heading\|heading-lg\|display-sm\|display\|display-lg\|display-xl}` |
| DR7 | `tokens/primitives.tokens.json → type.weight-{400\|500\|600\|700}` = 400/500/600/700 |
| DR8 | `--nito-layout-measure`, used by Text and the apps |
| DR9 | `tokens/primitives.tokens.json → type.leading-{caption\|body-sm\|body\|body-lg\|heading-sm\|heading\|heading-lg\|display-sm\|display\|display-lg\|display-xl}` — one line-height token per font-size token |

---

## Don't

- Use weight 400 over glass — invisible. Use 500 minimum.
- Mix a second font family in v1 — Outfit only
- Set a font-size in px outside the 11-step scale
- Use title case for body or UI copy
- Apply letter-spacing to body text
- Load the full 100–900 weight range — ship only 400/500/600/700 to keep payload light

---

## Open questions

- **OQ1 — Self-hosted or Google Fonts CDN.** _[Implementation decision — self-hosting avoids the third-party CDN dependency, Google Fonts gives free caching. ADR when `packages/react/` ships.]_
- **OQ2 — Variable font axes.** _[Outfit is variable; use the wght axis directly (`font-weight: 500`) or map to named weights? Variable is cleaner but less-supported. ADR when implementation starts.]_
- **OQ3 — Monospace for v2.** _[Does v2 add Geist Mono, JetBrains Mono, or stay mono-less?]_
- **OQ4 — Verify per-step line-height values against Elisa Castro's PDF.** _[The per-step line-height table in DR9 was derived from Elisa's principle "interlineado proporcional al tamaño" + weave + BELLA cross-checked with industry standards. The exact numeric targets need verification against `references/elisa-castro/Curso Design System-Design Tokens.pdf` which could not be opened programmatically in this session. If Elisa's PDF specifies different exact values, update DR9 and record the change in a changelog note.]_

---

## Boundary

This record owns typographic principles and the typeface choice. Specific sizes, weights, and line-heights live in `tokens/primitives.tokens.json → font.*`. Font loading / implementation details live in `packages/react/CLAUDE.md` when it exists.
