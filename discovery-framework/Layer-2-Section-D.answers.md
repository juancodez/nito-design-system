# Layer 2 — Section D (Glass treatments) — Answers

**Status:** Architecture complete; exact recipe values to be tuned in Figma/Storybook
**Date:** 2026-12-18

---

## Decisions

### D1 — Glass roles: **3 (subtle / medium / strong)**
- **Subtle** — small inline surfaces: badges, tags, tooltips, small overlays. Lightest blur, most transparent.
- **Medium** — cards, buttons, menus, popovers. Workhorse recipe.
- **Strong** — dialogs, sheets, fullscreen overlays. Heaviest blur, most opaque.

Each role has 4 state variants:
- `light-default` — normal light-mode glass
- `dark-default` — normal dark-mode glass
- `light-reduced` — light-mode with `prefers-reduced-transparency: reduce`
- `dark-reduced` — dark-mode with `prefers-reduced-transparency: reduce`

Plus 4 over-image variants (see D3).
Total: **8 variants per role × 3 roles = 24 concrete recipes** to tune and verify.

### D2 — Max stack depth: **3 levels**
- Base → glass (1) → glass on glass (2) → glass on glass on glass (3) allowed
- Each deeper level must use a stronger edge treatment OR brighter highlight
- Beyond 3 is forbidden — document in `glass-treatments.md` DR7

### D3 — Over-image glass: **separate recipe variant per role**
- Every role ships a `-over-image` variant with:
  - Higher opacity (less see-through)
  - Slightly more saturated / darker bg to compensate for colored backdrops
  - Same blur value as the standard variant
- Use when the backdrop is a photo, video, or complex gradient
- Rule: if the backdrop is a solid or simple gradient, use the standard recipe

### D4 — Performance cap: **10 glass surfaces soft cap + Storybook lint rule**
- Document the guideline in `glass-treatments.md`
- Storybook test rule: a story with >10 glass surfaces fails the story-check
- No runtime enforcement — the lint rule catches contributors, not consumers

---

## Starter recipes (proposals — to be tuned visually)

These are reasonable starting values based on iOS/macOS Big Sur / Vision Pro glass aesthetics. All need real visual verification + contrast testing.

### Subtle
| State | Background | Blur | Inner highlight | Edge |
|---|---|---|---|---|
| Light default | `hsl(0 0% 100% / 0.60)` | 8px | `hsl(0 0% 100% / 0.10)` top | chrome 1px |
| Light reduced | `hsl(0 0% 100% / 0.95)` | 0 | `hsl(0 0% 100% / 0.10)` top | chrome 1px |
| Dark default | `hsl(240 10% 10% / 0.50)` | 8px | `hsl(0 0% 100% / 0.08)` top | chrome 1px |
| Dark reduced | `hsl(240 10% 10% / 0.95)` | 0 | `hsl(0 0% 100% / 0.08)` top | chrome 1px |

### Medium
| State | Background | Blur | Inner highlight | Edge |
|---|---|---|---|---|
| Light default | `hsl(0 0% 100% / 0.55)` | 16px | `hsl(0 0% 100% / 0.15)` top | chrome 1.5px |
| Light reduced | `hsl(0 0% 100% / 0.95)` | 0 | `hsl(0 0% 100% / 0.15)` top | chrome 1.5px |
| Dark default | `hsl(240 10% 8% / 0.45)` | 16px | `hsl(0 0% 100% / 0.12)` top | chrome 1.5px |
| Dark reduced | `hsl(240 10% 8% / 0.95)` | 0 | `hsl(0 0% 100% / 0.12)` top | chrome 1.5px |

### Strong
| State | Background | Blur | Inner highlight | Edge |
|---|---|---|---|---|
| Light default | `hsl(0 0% 100% / 0.50)` | 32px | `hsl(0 0% 100% / 0.20)` top | chrome 2px |
| Light reduced | `hsl(0 0% 100% / 0.95)` | 0 | `hsl(0 0% 100% / 0.20)` top | chrome 2px |
| Dark default | `hsl(240 10% 5% / 0.40)` | 32px | `hsl(0 0% 100% / 0.15)` top | chrome 2px |
| Dark reduced | `hsl(240 10% 5% / 0.95)` | 0 | `hsl(0 0% 100% / 0.15)` top | chrome 2px |

### Over-image variants
Same recipes, but background opacity raised by ~0.20:
- Subtle-over-image: 0.60 → 0.80
- Medium-over-image: 0.55 → 0.75
- Strong-over-image: 0.50 → 0.70

---

## ADR required

- **ADR 008 — Glass role architecture (3 roles + state variants + over-image)**

---

## Outputs
- `docs/design/glass-treatments.md` → updated with full DR set
- `docs/ADR/008-glass-role-architecture.md` → new
- `tokens/primitives.tokens.json → blur.*` + `color.glass.*` (scaffold with proposed values)
- `tokens/semantic.tokens.json → glass.subtle|medium|strong.*` (dual + reduced + over-image variants)
- Visual tuning session needed in Storybook/Figma before locking the exact values
