# ADR 002 — Dual glass theming from day one (light + dark)

- **Status:** Accepted
- **Date:** 2026-12-17
- **Deciders:** Juan Gomez-Vara
- **Layer:** 1 (Brand)

---

## Context

Glass effects behave fundamentally differently in light vs dark modes:
- **Dark mode:** glass reads as a translucent sheet over a dark background, with luminous highlights that glow
- **Light mode:** glass reads as frosted panel over a light background, with soft specular highlights and more subtle reflection

A single "glass" treatment cannot serve both modes. We must decide whether v1 ships both or starts with one.

Shipping one mode first is faster but risks baking in assumptions that break the other mode when added later (e.g. the light mode might require different blur values, different highlight opacities, different border metallics).

## Decision

Nito ships **both light and dark modes from day one**, with two separate glass treatment recipes that both pass WCAG AA.

**Mode architecture:**
- Modes are classes / data-attrs: `:root` (light default) + `[data-theme="dark"]` override
- NOT keys inside each token — per weave's rule: "one file per axis, composed as classes"
- A single token has one name; its value changes by mode via CSS cascade

**Example:**
```css
:root {
  --nito-locked-glass-surface: rgba(255, 255, 255, 0.6);
  --nito-locked-glass-highlight: rgba(255, 255, 255, 0.9);
  --nito-locked-glass-blur: 20px;
}

[data-theme="dark"] {
  --nito-locked-glass-surface: rgba(16, 16, 20, 0.6);
  --nito-locked-glass-highlight: rgba(255, 255, 255, 0.12);
  --nito-locked-glass-blur: 24px;
}
```

**Accessibility rule (hard):**
Every glass treatment token has **two values** (light + dark), and **both must hit WCAG AA**:
- 4.5:1 text contrast against the glass surface
- 3:1 focus ring contrast against the glass surface

If a treatment cannot hit AA in one of the modes, that treatment is either:
- Dropped entirely (both modes), or
- Backed with a solid layer behind the glass to restore contrast

## Consequences

**Positive:**
- Nito is adoptable in any product from day one, no "dark coming soon" caveat
- Both treatments are designed together, no retrofitting
- Accessibility rule forces the glass to work, not just look pretty

**Negative:**
- Twice the design work upfront (every glass surface has two recipes)
- Some glass effects that look beautiful in dark mode may not survive in light mode, forcing creative constraints
- Two Figma theme variants required

**Neutral:**
- Mode is always controllable via `data-theme` attribute on `<html>`. Consumer apps can respect system preference via `prefers-color-scheme` or offer manual toggles.

## Alternatives considered

1. **Dark only, light in v2** — rejected. Light mode often reveals glass treatment weaknesses; deferring means we bake in dark-only assumptions.
2. **Light only, dark in v2** — rejected. Dark is the stronger glass mode, the one most of our visual references target.
3. **System-default with no theme opt-in** — rejected. Consumers need manual control for accessibility and brand reasons.
4. **Mode as a per-token key** (`{ light: X, dark: Y }`) — rejected per weave's rule; a new theme (e.g. "nito-high-contrast") would require editing every token file.

## Sources

- User explicit decision (2026-12-17 Layer 1 discovery)
- weave-ds-template: "one file per axis, composed as classes — not as a `light/dark` key inside every token"
- SD-Design-System: `[data-theme="dark"]` class pattern
- Elisa Castro: WCAG 2.4.13 focus ring rules

## Contract

- `tokens/semantic.json` — contains both light (default) and dark (via `[data-theme="dark"]` scope) token sets
- `docs/design/glass-treatments.md` — dual recipes (light + dark) per glass token
- `docs/design/metallic-treatments.md` — dual recipes (light + dark) per metallic token
- `docs/design/accessibility.md` — enforces the AA rule across glass treatments
- `.claude/skills/audit-tokens/` — verifies every glass token has both mode values with AA contrast
