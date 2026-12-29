# ADR 008 — Glass role architecture (3 roles × 4 states × over-image variant)

- **Status:** Accepted
- **Date:** 2026-12-18
- **Deciders:** Juan Gomez-Vara
- **Layer:** 2 (Tokens) — Section D

---

## Context

Nito's glass identity (per Layer 1 brand contract + ADR 001) requires a concrete token structure. The decisions that shape it:

- **How many named glass recipes?** Too few and components collapse into uniformity; too many and the identity drifts component-by-component.
- **How do modes interact with glass?** Per ADR 002 (dual light + dark from day one), every glass token needs both. Per ADR 004 (reduced-transparency keeps identity), every glass token needs normal + reduced states.
- **How does glass behave over complex backdrops?** Photos, videos, and saturated gradients break the standard recipe. A separate variant or a solid backing — pick one.
- **What caps glass usage?** Glass is expensive (backdrop-filter is GPU-intensive). A clear budget prevents consumers from stacking 50 glass panels and tanking performance.

## Decision

Nito ships **three named glass roles**, each with **four state variants** plus an **over-image variant** of each state:

```
glass.subtle          subtle-default-light   subtle-default-dark
                      subtle-reduced-light   subtle-reduced-dark
                      subtle-over-image-light  subtle-over-image-dark

glass.medium          medium-default-light   medium-default-dark
                      medium-reduced-light   medium-reduced-dark
                      medium-over-image-light  medium-over-image-dark

glass.strong          strong-default-light   strong-default-dark
                      strong-reduced-light   strong-reduced-dark
                      strong-over-image-light  strong-over-image-dark
```

**Role mapping to components:**
- `subtle` — Badge, Tag, Tooltip, Kbd, inline overlays
- `medium` — Button, Card, Popover, Menu, Toast, Combobox, Accordion, Tabs panel
- `strong` — Dialog, Sheet, fullscreen overlays, modal glass

**Each recipe carries five ingredients:**
1. Background color (HSL with alpha)
2. Backdrop blur (px)
3. Inner highlight (color, opacity, placement at top)
4. Metallic edge (color + thickness — chrome by default)
5. (Optional, via ADR 008a — future) Specular shimmer

**Stack depth:** Max 3 levels. Each deeper level uses a stronger edge treatment or brighter highlight.

**Performance:** Soft cap 10 glass surfaces per screen. Storybook story-check enforces for contributors.

**Over-image rule:** When a glass surface sits on a photo/video/complex gradient backdrop, the component signals this (via `data-backdrop="image"` attribute or a prop), and Nito applies the `.over-image` variant automatically. The `.over-image` variant has +0.20 base opacity compared to the standard variant.

## Consequences

**Positive:**
- Three roles cover every surface Nito ships. Decision cost per component is near-zero (just pick a role).
- Dual-mode + dual-state from day one means no "we'll add dark later" debt.
- Over-image variant means glass works over photos without consumer gymnastics.
- Stack depth cap + performance cap keep Nito's expensive effects honest.

**Negative:**
- 24 recipes to tune visually (3 roles × 4 states × 2 context variants). This is real design work.
- Over-image detection requires either a prop or runtime observation — a nontrivial API decision for v1.
- Reduced-transparency variants may force some beautiful default-state glass recipes to be re-tuned so both states pass AA.

**Neutral:**
- A 4th role (`ultra` for hero / splash) was considered and deferred. Can be added as ADR 008a without breaking the architecture.

## Alternatives considered

1. **Per-component glass** (Button glass, Card glass, Dialog glass as separate recipes) — rejected. Opens 30+ recipes, drifts the identity, violates "one system."
2. **Two roles** (`light`, `heavy`) — rejected. Not enough distinction between a badge and a dialog.
3. **No over-image variant; forbid glass over images** — rejected. Nito would be unusable over photographic backdrops, which is a common consumer context.
4. **Runtime backdrop sampling** (Nito observes the DOM behind the glass and picks the variant) — rejected for v1. Complexity high, incompatible with SSR.

## Sources

- User explicit decisions (2026-12-18 Section D)
- BELLA — worst-ground-wins contrast methodology (adapted to glass)
- iOS / macOS Big Sur / Vision Pro — glass aesthetic reference (role-based blur recipes)
- User's `docs/design/reference/button-exemples.mp4` — the canonical liquid-glass reference
- ADR 002 (dual theming) and ADR 004 (reduced-transparency) are preconditions

## Contract

- `docs/design/glass-treatments.md` — DR1 through DR9
- `tokens/semantic.tokens.json → glass.subtle | glass.medium | glass.strong` — the locked recipe tokens
- `tokens/primitives.tokens.json → blur.*` — the blur scale
- `scripts/contrast-pairs.mjs` — verifies every variant passes AA
- `apps/storybook/` test rules — stack depth check + performance cap check
- Component contracts — each references a glass role in `anatomy.root.paints`
