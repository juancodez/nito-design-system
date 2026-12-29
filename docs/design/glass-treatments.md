# Glass treatments

- **Status:** Current (architecture); recipes to be tuned visually
- **Owns:** 🔒 the signature liquid-glass surface recipes — 3 roles × 4 state variants × standard + over-image = 24 concrete recipes
- **Contracts:** every component contract that renders a surface (Button, Card, Dialog, Popover, Tooltip, Menu, Combobox, Toast, Accordion, Tabs, Badge, Tag) + `tokens/semantic.tokens.json → glass.*`

---

## Intent

Glass is Nito's signature. A glass surface in Nito is not a translucent rectangle — it is a **named recipe** composed of background (color + opacity), backdrop blur, inner highlight, and a metallic edge. Three roles cover every surface: `subtle` for small inline, `medium` for cards and controls, `strong` for dialogs and overlays. Each role ships four state variants (light-default, light-reduced, dark-default, dark-reduced) plus an over-image variant, so every consumer context has a verified-AA recipe to use.

🔒 **These treatments are locked.** Consumers cannot override them. See [ADR 001](../ADR/001-identity-locked-ergonomics-open.md).

---

## Principles

- **DR1 — A glass surface is a named recipe, not a token.** A component asks for `glass.medium`, not for `blur: 16px; background: hsl(...)`. Hardcoding in the component is a defect.
- **DR2 — Three roles cover every surface.** `subtle` (badges/tags/tooltips), `medium` (cards/buttons/menus/popovers), `strong` (dialogs/sheets/overlays). A component that doesn't fit one of these three raises a question — don't invent a fourth role.
- **DR3 — Every role ships dual-mode AND dual-state.** Light + dark × default + reduced-transparency = 4 variants per role. Every variant must pass WCAG AA. The reduced-transparency variants exist per [ADR 004](../ADR/004-reduced-transparency-keeps-identity.md).
- **DR4 — Over-image glass is a separate variant.** Backdrops matter. When glass sits over a photo, video, or complex gradient, use the `.over-image` variant of the same role. The over-image variant has higher opacity to compensate for the busy backdrop.
- **DR5 — Highlights are specular, not decorative.** The inner highlight simulates light hitting glass from above. It is not a brand mark. Always placed at the top edge of the surface.
- **DR6 — Blur has a role, not a value.** A component asks for `glass.medium` (which carries the right blur for a medium surface), not for `backdrop-filter: blur(16px)`. If a component needs a blur value a role doesn't carry, the component is likely using the wrong role — reconsider before adding a new role.
- **DR7 — Max stack depth is 3 levels.** Base → glass (1) → glass on glass (2) → glass on glass on glass (3). Beyond 3 is forbidden. Each deeper level must use either a stronger edge treatment OR a brighter highlight to remain distinguishable.
- **DR8 — Performance budget: 10 glass surfaces per screen (soft cap).** Documented guideline. Storybook test rule fails a story with >10 glass surfaces. No runtime enforcement.
- **DR9 — Reduced transparency keeps the glass language.** Per ADR 004: blur → 0, opacity → ~0.95, same color + highlight + edge. Users with `prefers-reduced-transparency: reduce` see the same Nito, more opaque.

---

## Checks

| Principle | Target | How to check |
|---|---|---|
| DR1 | component CSS uses `var(--nito-locked-glass-*)` only — no raw `blur()` | `check:contracts` (no raw values, no locked overrides) |
| DR2 | every glass usage picks a role by name | contract linter |
| DR3 | every glass role has all 4 state variants defined | schema check in `tokens/semantic.tokens.json` |
| DR3 | every variant passes WCAG AA for text and non-text | `scripts/contrast-pairs.mjs` |
| DR4 | over-image variants exist per role | schema check |
| DR7 | no glass stack >3 levels | Storybook test rule |
| DR8 | ≤10 glass surfaces per story | Storybook test rule |
| DR9 | reduced-transparency variants render correctly | Playwright + `prefers-reduced-transparency: reduce` emulation |

### Review targets (starter — tune visually before locking)

| Check | Subtle | Medium | Strong |
|---|---|---|---|
| Light default opacity | 0.60 | 0.55 | 0.50 |
| Light reduced opacity | 0.95 | 0.95 | 0.95 |
| Dark default opacity | 0.50 | 0.45 | 0.40 |
| Dark reduced opacity | 0.95 | 0.95 | 0.95 |
| Blur (default state), shipped ([ADR 014](../ADR/014-every-documented-value-is-a-token.md)) | 8px | 10px | 16px |
| Blur (reduced state) | 0 | 0 | 0 |
| Inner highlight opacity | 0.10 | 0.15 | 0.20 (light); 0.15 (dark) |
| Metallic edge thickness | 1px chrome | 1.5px chrome | 2px chrome |
| Over-image opacity delta | +0.20 | +0.20 | +0.20 |

**These are proposals.** Final values set after visual tuning in Storybook + contrast verification in `scripts/contrast-pairs.mjs`. Record the tuning rationale in `$extensions.nito.tuning` on each token.

---

## In this system

- Glass recipes → `tokens/semantic.tokens.json → glass.*` (locked subtree)
- Blur scale → `tokens/primitives.tokens.json → blur.*` (hsl-native `blur()` values)
- Light/dark modes → via `[data-theme]` cascade (per ADR 002)
- Reduced-transparency → via `@media (prefers-reduced-transparency: reduce)` (per ADR 004)
- Over-image variants → consumed via `data-backdrop="image"` attribute on the glass container (components self-report their backdrop context)
- Metallic edges → `metallic-treatments.md` (chrome is the default edge; gold is the signature)

---

## Don't

- Hardcode a blur or opacity value in a component — use `var(--nito-locked-glass-*)` by role
- Invent a fourth role — if you need one, raise a question first
- Use the standard recipe over a photo backdrop — use the `.over-image` variant
- Stack 4+ glass surfaces — forbidden by DR7
- Skip the reduced-transparency variant on a new glass token — contrast must hold
- Override `--nito-locked-glass-*` as a consumer (see ADR 001)

---

## Open questions

- **OQ1 — Metallic edge: chrome on all 3 roles, or gold for Strong?** _[Section D' to decide — Strong is the identity's highest emphasis. Does gold earn its own edge there?]_
- **OQ2 — Reflection / specular shimmer.** _[Later decision — do glass surfaces get a subtle light-moving shimmer? Performance cost high.]_
- **OQ3 — Which components default to which role.** _[Section F onward — Button = medium, Dialog = strong, Badge = subtle, etc. Lock in component contracts.]_
- **OQ4 — Over-image detection.** _[Implementation decision — component self-reports via prop, or Nito observes the backdrop at runtime?]_

---

## Boundary

This record owns the glass surface recipes. Metallic edges live in `metallic-treatments.md`. The decision to have glass at all lives in `../contracts/brand.md`. The actual CSS variable names live in `tokens/semantic.tokens.json → glass.*`. Mode cascade mechanics live in ADR 002. Reduced-transparency mechanics live in ADR 004.

**Source alignment:** This record draws from `references/bella/` (worst-ground-wins contrast rule), iOS/macOS Big Sur / Vision Pro glass aesthetics (recipe shape), and the user's `button-exemples.mp4` reference (visual direction). Full provenance in `references/Patterns-of-DS-and-References.md`.
