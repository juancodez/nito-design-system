# Spatial hierarchy

- **Status:** Current
- **Owns:** grouping through space — whitespace, proximity, rhythm, common region, spacing scale (🔓 OPEN)
- **Contracts:** every layout-bearing contract + `tokens/primitives.tokens.json → space.*`

---

## Intent

Space is how Nito groups content. A tight group of items on a glass surface reads as "one thing"; a generous gap between groups reads as "two things." The spacing scale (🔓 OPEN per [ADR 001](../ADR/001-identity-locked-ergonomics-open.md)) is consumer-tunable via CSS variables, but the principles of what space signals stay constant.

---

## Principles

- **DR1 — Proximity carries grouping.** Items closer together read as related. Items farther apart read as separate. The gap between groups must be visibly larger than the gaps within groups — otherwise the groups blur.
- **DR2 — The spacing scale is a rhythm, not a menu.** Pick from the 11 named steps (`space.0` through `space.10`). Inventing a one-off value (e.g. `margin: 7px`) breaks the rhythm and is a defect.
- **DR3 — Base unit is 4px.** Every step is a multiple of 4 (0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64). This matches Tailwind + Material + most modern DS and keeps math simple.
- **DR4 — Naming is numeric, not t-shirt.** `space.1` = 4px, `space.10` = 64px. Numeric steps extend cleanly (if `space.11 = 80px` is needed, add it). T-shirt sizes (`xs`/`s`/`m`/`l`/`xl`) stop reading beyond `xl`.
- **DR5 — White space is content.** A generous gap around a focal point focuses the eye on it. Shaving space to "fit more" usually hurts the focal point.
- **DR6 — Related items share common region.** On a glass surface, grouped items are the glass surface's content. A separate glass surface signals "these belong to a different thing." Use nested glass sparingly (max 3 per glass-treatments DR7).
- **DR7 — Density presets scale the whole spacing scale.** `compact` = 0.8×, `default` = 1.0×, `spacious` = 1.25× (see `radius-and-density.md`). Scaling applies to all `space.N` tokens uniformly.
- **DR8 — Touch-target spacing is NOT density-scaled.** `space.touch-target` (44px) and `space.touch-target-comfortable` (48px) are accessibility floors. They stay fixed across density presets.
- **DR9 — Inside a group, gap < between groups.** A gap of `space.1` between title and subtitle (within a card header) is smaller than the `space.6` between header and body (between groups). This is the audit-able expression of DR1.

---

## Checks

| Principle | Target | How to check |
|---|---|---|
| DR2 | every margin/gap/padding uses a `space.*` token | `check:contracts` |
| DR3 | every `space.*` token value is a multiple of 4 | schema check |
| DR4 | 11 numeric tokens + 2 a11y tokens exist in `tokens/primitives.tokens.json` | schema check |
| DR7 | `--nito-density` multiplier applies to all space tokens via `calc()` | CSS audit |
| DR8 | touch-target tokens ignore `--nito-density` | CSS audit |
| DR9 | in-group gaps < between-group gaps | Storybook craft-check per card/layout |

### Review targets

| Check | Target |
|---|---|
| Base unit | 4px |
| Scale steps | 11 (space.0 through space.10) |
| Max step value | 64px (space.10) |
| Touch-target floor | 44px |
| Touch-target comfortable | 48px |
| Density presets | compact 0.8×, default 1.0×, spacious 1.25× |

---

## In this system

| Principle | Carried by |
|---|---|
| DR2 | `tokens/primitives.tokens.json → space.{0..10}` — the only valid spacing values |
| DR3 | all `space.*` values = `N * 4px` |
| DR7 | `tokens/semantic.tokens.json → density.{compact\|default\|spacious}` multipliers |
| DR8 | `tokens/primitives.tokens.json → space.touch-target` stays at 44, uncomputed |
| DR9 | Storybook craft-check per card |

---

## Don't

- Use a one-off spacing value (`margin: 7px` — pick from the scale)
- Shave space to fit more content on screen — group proximity suffers
- Let touch-target spacing shrink below 44px in compact density
- Mix a one-off margin with density scaling — the whole scale must be consistent
- Add a `space.N` not a multiple of 4

---

## Open questions

- **OQ1 — Negative space (pulling things closer).** _[Likely not needed. If a case emerges, add via explicit prop, not via a `space.-1` token.]_
- **OQ2 — Fluid spacing (`clamp()` for responsive).** _[A future ADR — does Nito ship fluid spacing tokens that scale with viewport, or stay step-based?]_

---

## Boundary

This record owns space as grouping. The pixel values live in `tokens/primitives.tokens.json`. Density scaling mechanics live in `radius-and-density.md`. The touch-target floor lives in `accessibility.md` DR7.
