# Metallic treatments

- **Status:** Current (architecture); gradient stops to be tuned visually
- **Owns:** 🔒 the metallic accent recipes — chrome + gold × light + dark × 3 gradient stops = 12 primitive color tokens, plus edge + icon semantic tokens
- **Contracts:** every component with a glass edge or icon slot + `tokens/semantic.tokens.json → metallic.*`

---

## Intent

Metallic treatments are the companion to glass. Where glass is the fill, metal is the frame — the catch-light along an edge, the subtle gradient of a chrome border, the warm hint of a gold accent that marks a signature moment. Nito ships two metals: **chrome** as the default voice and **gold** as the signature. Metals never carry data — a status is not conveyed by swapping a metal.

🔒 **These treatments are locked.** Consumers cannot override them.

---

## Principles

- **DR1 — Metals are gradients, not solid colors.** A chrome edge is a 3-stop gradient (highlight → mid → shadow), never `hsl(0 0% 75%)` as a flat fill. Gradient direction is top-left → bottom-right by default (simulates overhead light).
- **DR2 — Two metals ship in v1: chrome and gold.** Chrome is the default edge color on every glass role (per [`glass-treatments`](./glass-treatments.md) and [ADR 009](../ADR/009-metallic-architecture.md)). Gold is reserved for exceptional moments (focus on primary actions, signature badges).
- **DR3 — Each metal has 3 gradient stops × 2 modes.** 12 primitive color tokens per metal. Light-mode stops lean shadow-end (darker, to read on light surfaces). Dark-mode stops lean highlight-end (brighter, to read on dark surfaces).
- **DR4 — Edge thickness scales with glass role.** Subtle = 1px, Medium = 1.5px, Strong = 2px. Edge weight matches surface weight.
- **DR5 — Focus rings are chrome (default) or gold (primary actions).** Default: chrome-thicker edge. Primary-action focus: gold edge. Per ADR 002, over glass the focus ring uses the double-ring technique (outer + inner) for 3:1 contrast.
- **DR6 — Metals never carry data.** No `metal="warning"`. Status is color + icon + text (see [`accessibility`](./accessibility.md) and Section B-OQ4).
- **DR7 — One metal per surface.** No chrome + gold mixed on the same edge. One voice at a time.
- **DR8 — Icon paint follows metal rules.** When the `Icon` wrapper (per [ADR 005](../ADR/005-icons-are-consumer-supplied.md)) applies metallic paint, it defaults to chrome; gold is opt-in via a prop.

---

## Checks

| Principle | Target | How to check |
|---|---|---|
| DR1 | every metal token has ≥ 3 gradient stops | schema check in `tokens/primitives.tokens.json` |
| DR3 | each metal has light + dark versions × 3 stops each | Review |
| DR4 | edge thickness is 1px Subtle, 1.5px Medium, 2px Strong | contract check against component size axis |
| DR5 | focus ring contrast ≥ 3:1 vs adjacent | `scripts/contrast-pairs.mjs` |
| DR6 | no component has a prop like `metal="danger"` | contract linter |
| DR8 | Icon wrapper defaults to chrome; gold is opt-in | component contract |

### Review targets

| Check | Target |
|---|---|
| Chrome gradient (light) | 3 stops from `hsl(0 0% 95%)` → `hsl(0 0% 55%)` |
| Chrome gradient (dark) | 3 stops from `hsl(0 0% 80%)` → `hsl(0 0% 40%)` |
| Gold gradient (light) | 3 stops from `hsl(45 85% 85%)` → `hsl(38 55% 40%)` |
| Gold gradient (dark) | 3 stops from `hsl(45 75% 65%)` → `hsl(38 50% 35%)` |
| Edge thickness | 1px / 1.5px / 2px (matches glass role) |
| Chrome edge contrast | ≥ 3:1 vs adjacent glass surface |
| Gold edge contrast | ≥ 3:1 vs adjacent glass surface |

**Final gradient stop values set after visual tuning.** Record justifications in `$extensions.nito.tuning`.

---

## In this system

- Chrome primitives → `tokens/primitives.tokens.json → color.metallic.chrome.{light|dark}.{highlight|mid|shadow}`
- Gold primitives → `tokens/primitives.tokens.json → color.metallic.gold.{light|dark}.{highlight|mid|shadow}`
- Edge semantics → `tokens/semantic.tokens.json → metallic.chrome.edge.*` + `metallic.gold.edge.*`
- Icon paint → `tokens/semantic.tokens.json → metallic.chrome.icon.*` + `metallic.gold.icon.*`
- Mode cascade → via `[data-theme]`
- Edge thickness per glass role → carried in each glass role's recipe (per [`glass-treatments`](./glass-treatments.md) DR3)

---

## Don't

- Use a solid color where a gradient belongs (metals are gradients, always)
- Add a metal role for semantic status (danger/warning/success)
- Mix chrome and gold on one surface
- Let consumers override `--nito-locked-metallic-*`
- Use gold on more than ~10% of visible edges per screen (soft rule — gold's power is its rarity)

---

## Open questions

- **OQ1 — Hover and pressed states for metal edges.** _[Next discovery — does chrome brighten on hover, or does the glass surface shift while the chrome stays put?]_
- **OQ2 — Gold on focus for primary actions only, or for all focus states?** _[Section K Visual Hierarchy decides]_
- **OQ3 — Gradient animation on interaction.** _[Later — does the gradient shift when the surface is pressed? Expensive but signature.]_

---

## Boundary

This record owns the metallic recipes and usage rules. The decision to have metals at all lives in `../contracts/brand.md`. The CSS variable names live in `tokens/semantic.tokens.json`. The icon paint integration lives in `iconography.md` + ADR 005. The focus ring double-ring mechanics live in ADR 002.
