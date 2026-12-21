# Typography

- **Status:** Current
- **Owns:** scale, weight, typeface, case, line length, line height, pairing — with glass-aware adjustments
- **Contracts:** every contract that displays text + `tokens/primitives.json → font.*`

---

## Intent

Glass surfaces are visually busy — reflections, highlights, backdrop content. Typography in Nito must stay clearly legible against that complexity, which raises the bar for minimum weight, size, and contrast. The primary typeface (Outfit) was chosen for its strong geometric forms that survive glass blur while still feeling approachable.

Typography also carries hierarchy without relying on color — per [ADR 007](../ADR/007-no-brand-color-metallic-is-the-accent.md), Nito has no brand color, so weight, size, and position do the emphasis work alongside the metallic edge.

---

## Principles

- **DR1 — Primary typeface is Outfit.** Open-source variable sans (SIL OFL). Weights 400 / 500 / 600 / 700 ship. Loaded from Google Fonts or self-hosted (consumer choice).
- **DR2 — Minimum body weight over glass is 500.** Weight 400 (regular) is fine over solid surfaces; over glass it disappears. Any body text rendered on a `glass.*` surface uses weight 500 minimum. Audit-tokens skill checks this.
- **DR3 — Type over glass respects AA against the glass, not against what's behind it.** Per [accessibility DR2 — worst-ground-wins](./accessibility.md). A body line sitting on `glass.medium` is measured against `glass.medium`, not the page underneath.
- **DR4 — The scale is a 1.25 major third.** 11 named steps from `caption` to `display-xl`. Consumers pick steps by name, never by raw value.
- **DR5 — 3 or 4 distinct text sizes per screen.** More sizes produce visual noise. Fewer produce flat hierarchy. A screen with 7 sizes is a screen with 7 priorities — pick 3 or 4.
- **DR6 — 1 font family.** Nito uses only Outfit for text in v1. A monospace family is deferred to v2. Products needing `<code>` blocks bring their own mono (fine — Nito doesn't prevent it).
- **DR7 — 4 weights (400, 500, 600, 700).** More weights add fonts to load; fewer flatten hierarchy. 4 is the balance.
- **DR8 — Body line length: 45–75 characters.** Per weave. Enforced by `max-width` on typographic containers.
- **DR9 — Line height is per-step, not one value.** A single line-height value doesn't work across the 11-step scale — small text needs more leading for readability, large text needs less to avoid appearing stretched. Per Elisa Castro's typography-foundation principle (verify against `references/elisa-castro/Curso Design System-Design Tokens.pdf`), each scale step has its own line-height:

| Scale step | Font size | Line-height | Rationale |
|---|---|---|---|
| `caption` | 11.2px | 1.40 (15.7px) | small text needs more leading for scannability |
| `body-sm` | 12.3px | 1.50 (18.4px) | reading comfort for small body copy |
| `body` | 14px | 1.50 (21px) | the reading comfort target per weave + Elisa |
| `body-lg` | 17.5px | 1.50 (26.3px) | sustained reading |
| `heading-sm` | 21.9px | 1.30 (28.5px) | transitional — not tight, not loose |
| `heading` | 27.3px | 1.25 (34.1px) | headline balance |
| `heading-lg` | 34.2px | 1.20 (41.0px) | editorial headline |
| `display-sm` | 42.7px | 1.15 (49.1px) | display start |
| `display` | 53.4px | 1.10 (58.7px) | display tight |
| `display-lg` | 66.8px | 1.05 (70.1px) | tighter — big type reads crammed if loose |
| `display-xl` | 83.5px | 1.00 (83.5px) | tightest — the piece carries by form, not leading |

The pattern: body copy ≥ 14px holds at 1.5, heading sizes compress progressively toward 1.0 at display-xl. This mirrors Elisa's "interlineado proporcional al tamaño" principle — line-height is inversely proportional to size, bounded by 1.0 at the top and 1.5 at body.
- **DR10 — Sentence case is default; title case only for display.** Small UI labels, button text, body — all sentence case. Only display-sized headings may use title case for editorial contexts (opt-in).
- **DR11 — No letter-spacing adjustments on body.** Outfit is designed with correct metrics. Body copy uses `letter-spacing: 0`. Display headings may use `letter-spacing: -0.02em` for optical balance. Document any exceptions.

---

## Checks

| Principle | Target | How to check |
|---|---|---|
| DR1 | Outfit loaded in document | font-loading test |
| DR2 | weight ≥ 500 over glass | audit-tokens: `font-weight < 500` + `background: glass.*` fails |
| DR3 | contrast ≥ 7:1 body (AAA), 4.5:1 accent (AA) measured vs glass surface | `scripts/contrast-pairs.mjs` |
| DR4 | all font sizes from the 11-step scale | audit-tokens |
| DR5 | ≤ 4 distinct sizes per Storybook story | Storybook lint |
| DR6 | one `font-family` in `tokens/primitives.json → font.family` | schema check |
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
| DR1 | `tokens/primitives.json → font.family.primary` = `"Outfit", system-ui, sans-serif` |
| DR2 | `tokens/semantic.json → text.body.{solid\|glass}.weight` |
| DR3 | `scripts/contrast-pairs.mjs` + `$extensions.nito.a11y` on text tokens |
| DR4 | `tokens/primitives.json → font.size.{caption\|body-sm\|body\|body-lg\|heading-sm\|heading\|heading-lg\|display-sm\|display\|display-lg\|display-xl}` |
| DR7 | `tokens/primitives.json → font.weight.{regular\|medium\|semibold\|bold}` = 400/500/600/700 |
| DR8 | Storybook stories have `max-width: 65ch` containers for body examples |
| DR9 | `tokens/primitives.json → font.lineHeight.{caption\|body-sm\|body\|body-lg\|heading-sm\|heading\|heading-lg\|display-sm\|display\|display-lg\|display-xl}` — one line-height token per font-size token |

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

This record owns typographic principles and the typeface choice. Specific sizes, weights, and line-heights live in `tokens/primitives.json → font.*`. Font loading / implementation details live in `packages/react/CLAUDE.md` when it exists.
