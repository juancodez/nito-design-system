# Layer 2 — Section E (Form and layering) — Answers

**Status:** Complete
**Date:** 2026-12-18

## Decisions

### E1 — Elevation levels: **5** (base / card / popover / dialog / toast)
| Level | z-index | Default glass role | Use |
|---|---|---|---|
| base | 0 | none (solid app background) | page / canvas |
| card | 10 | `glass.medium` | cards, buttons, inline panels |
| popover | 100 | `glass.medium` | menus, dropdowns, tooltips, comboboxes |
| dialog | 1000 | `glass.strong` | modal dialogs, sheets, drawers |
| toast | 10000 | `glass.strong` | notifications, floating alerts (above dialog) |

### E2 — Shadow policy: **No shadow under glass — blur IS the shadow**
- Glass surfaces never carry `box-shadow`
- Depth comes from backdrop-filter blur + inner highlight + metallic edge
- Only non-glass surfaces (which Nito avoids anyway) could carry shadows
- Enforcement: audit-tokens skill flags any `box-shadow` on a token with a glass background

### E3 (bonus) — Target size: **44×44 locked** (already from BELLA, DR7 in accessibility.md)

---

## Outputs
- `docs/design/form-and-layering.md` → full DRs
- `tokens/semantic.tokens.json → z-index.*` tokens for the 5 levels
