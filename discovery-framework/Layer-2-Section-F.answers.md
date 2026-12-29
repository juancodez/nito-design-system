# Layer 2 — Section F (Typography) — Answers

**Status:** Complete
**Date:** 2026-12-18

## Decisions

### F1 — Primary typeface: **Outfit**
- Variable font by Rodrigo Fuenzalida + Smart Dondo
- Open-source (SIL Open Font License)
- Hosted on Google Fonts
- Weights 100–900 available; Nito ships 400 / 500 / 600 / 700
- Geometric sans with friendly rounded terminals
- Legible at small sizes; strong forms survive glass blur
- Matches Nito's calm + slight-serious + strongly-approachable positioning

### F2 — Type scale ratio: **1.25 (major third)** — balanced
- Works for UI density AND editorial hierarchy
- 11 steps covers roughly 10–150px cleanly
- Scale steps (starting at 14px base):
  - caption (11.2px) → body-sm (12.3px) → body (14px) → body-lg (17.5px) → heading-sm (21.9px) → heading (27.3px) → heading-lg (34.2px) → display-sm (42.7px) → display (53.4px) → display-lg (66.8px) → display-xl (83.5px)
- Final step rounding tuned in `tokens/primitives.tokens.json → font.size.*`

### F3 — Weight set: **400 / 500 / 600 / 700** (4 weights)
- 400 (regular): body text on solid surfaces
- 500 (medium): body text OVER GLASS (the DR for glass-safe body weight)
- 600 (semibold): UI labels, button text, small headings
- 700 (bold): display headings, emphasis

### F4 — Monospace: **deferred**
- No mono family in v1
- Consumer can bring their own if they need `<code>` blocks
- Potential v2 add: Geist Mono (if Outfit's authors ship a mono companion, use it)

---

## Outputs
- `docs/design/typography.md` → full DRs
- `tokens/primitives.tokens.json → font.family.*` (Outfit)
- `tokens/primitives.tokens.json → font.weight.*` (400/500/600/700)
- `tokens/primitives.tokens.json → font.size.*` (11 steps, 1.25 ratio)
- `tokens/primitives.tokens.json → font.lineHeight.*` (1.5 body, 1.15 headings — per weave review targets)
- Google Fonts integration: `<link>` tag or local self-hosted — ADR TBD when implementation starts
