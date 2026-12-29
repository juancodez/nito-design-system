# Form and layering

- **Status:** Current
- **Owns:** depth and layering through glass, figure/ground relationships, closure, target size
- **Contracts:** every component with a surface + `tokens/semantic.tokens.json → z-index.* + glass.*`

---

## Intent

Depth in Nito is carried by glass first. A card lifts off the page because it blurs the pixels below it and catches a highlight at its top edge. A soft shadow from the token set helps it settle. Five elevation levels organize every stacking context, from the page itself to a toast floating above a dialog. Each level knows which glass role it uses and which z-index range it occupies.

Target size is a floor, not a review target. Per [accessibility DR7](./accessibility.md), every interactive element hits 44×44 px minimum.

---

## Principles

- **DR1 — Depth is layered glass; shadow only supports it.** Blur, inner highlight and metallic edge do the lifting. The only shadows are the `--nito-shadow-*` tokens, one per role. A shadow of your own is a defect. (This rule used to forbid all shadows; the shipped identity has them. ADR 016.)
- **DR2 — Five elevation levels cover every stacking context.** `base` (page, z=0) → `card` (z=10, glass.medium) → `popover` (z=100, glass.medium) → `dialog` (z=1000, glass.strong) → `toast` (z=10000, glass.strong). A component that doesn't fit one of these raises a question — don't invent a sixth level.
- **DR3 — Closure wins over decoration.** A glass surface already reads as "a thing." Adding a border on top of a glass surface is almost always wrong — the metallic edge is the border. Explicit borders are allowed only when the metallic edge alone can't carry the separation (rare).
- **DR4 — Figure and ground must distinguish at every stack level.** Per glass-treatments DR7, glass can stack up to 3 levels. Each deeper level MUST use either a stronger edge treatment OR a brighter highlight — otherwise the layers blend.
- **DR5 — Target size minimum 44×44.** Per accessibility/DR7. Visual chrome may be smaller, but hit area is 44 minimum. Use transparent padding or invisible pseudo-elements to grow hit area around a small visible control.
- **DR6 — Prägnanz: a shape that reads doesn't need decoration.** A circular avatar doesn't need a border. A pill-shaped tag doesn't need a frame. The shape carries the meaning.
- **DR7 — z-index steps by order of magnitude.** z = 0, 10, 100, 1000, 10000. Big gaps let a consumer insert their own layers between Nito's (e.g. a sticky header at z=5 sits below card but above base).

---

## Checks

| Principle | Target | How to check |
|---|---|---|
| DR1 | shadows only from `--nito-shadow-*` | Review; raw colors fail `check:contracts` |
| DR2 | every component uses one of 5 named levels | contract linter |
| DR4 | nested glass has incrementing edge or highlight | Storybook stack test |
| DR5 | every interactive component ≥ 44×44 on touch | `check:layout` |
| DR7 | z-index values are from the token set | `check:contracts` |

### Review targets

| Check | Target |
|---|---|
| Target size minimum | 44×44 px |
| Max glass stack depth | 3 levels |
| z-index steps | 0, 10, 100, 1000, 10000 |

---

## In this system

| Principle | Carried by |
|---|---|
| DR1 (shadow supports) | `--nito-shadow-*` in `tokens/semantic.tokens.json` |
| DR2 (5 levels) | `tokens/semantic.tokens.json → z-index.{base\|card\|popover\|dialog\|toast}` |
| DR4 (stack depth) | `glass-treatments.md` DR7 + Storybook stack test |
| DR5 (target size) | `accessibility.md` DR7 + `space.touch-target` token |
| DR7 (z-index steps) | `tokens/semantic.tokens.json → z-index.*` |

---

## Don't

- Write your own `box-shadow` — use `--nito-shadow-*` or none
- Stack 4+ glass surfaces — forbidden by glass-treatments/DR7
- Draw a visible border on top of a metallic edge — the edge IS the border
- Use a custom z-index value — pick from the 5 named levels
- Shrink a hit area below 44×44 even if the visual chrome looks dense

---

## Open questions

- **OQ1 — Sticky elements between base and card.** _[Likely OK with inline z-index=5, but no token for it yet. If sticky patterns become common, add `z-index.inline` in a future ADR.]_
- **OQ2 — Nested popovers.** _[A popover inside a popover (e.g. a submenu) — does it get `z-index.popover + 1` or stay at the same level? Resolve when Menu component is designed.]_

---

## Boundary

This record owns depth, elevation levels, and target size minimums. The glass recipes themselves live in `glass-treatments.md`. The metallic edge recipes live in `metallic-treatments.md`. The accessibility floor lives in `accessibility.md`.
