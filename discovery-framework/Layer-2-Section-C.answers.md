# Layer 2 — Section C (Color primitives) — Answers

**Status:** Complete
**Date:** 2026-12-18

---

## Decisions

### C1 — Color space: **HSL**
- Authoring format for every color token
- **Perceptual non-uniformity caveat:** manually tune L steps per hue when building ramps
- Works in every browser without fallback (agnosticism bonus)
- **ADR 006** locks this in with the mitigation plan

### C2 — Brand accent: **Metallic accents only (no brand color)**
- Reading "like the video" as: Nito's accent IS the glass + metallic combo
- No `--nito-brand-primary` token. No purple/blue/etc.
- The system identity carries its own emphasis via glass surface + metallic highlight
- **ADR 007** locks this in — a load-bearing identity decision

### C3 — Metallic palette: **Chrome + Gold**
- Two metals ship in v1
- Chrome: cool, neutral, used for most edges and focus rings
- Gold: warm, special, used for signature moments (primary action? featured content? TBD in Section D')
- Dropped silver (too close to chrome visually) and copper (opens too many metal decisions)

### C4 — Semantic colors: **Danger + Warning + Success + Info + Neutral** (5-set)
- `--nito-status-danger` (red)
- `--nito-status-warning` (yellow/amber)
- `--nito-status-success` (green)
- `--nito-status-info` (blue)
- `--nito-status-neutral` (muted gray)
- Each has light + dark mode values
- Each has `$extensions.nito.a11y.ratio` computed and dated

### C5 — Neutral ramp depth: **12 steps (Radix-style 1–12)**
- `--nito-neutral-1` through `--nito-neutral-12`
- 1 = app background, 12 = highest-contrast text
- Steps roughly follow Radix's semantic mapping:
  - 1 = app background
  - 2 = subtle background
  - 3–5 = component backgrounds (default, hover, active)
  - 6–8 = borders (subtle, default, strong)
  - 9–10 = solid interactive (default, hover)
  - 11 = low-contrast text
  - 12 = high-contrast text

### C6 — Metallic mode behavior: **Different gradient stops per mode**
- In light mode: chrome and gold lean shadow-end (darker) to read on light surfaces
- In dark mode: chrome and gold lean highlight-end (brighter) to read on dark surfaces
- Each metal has 3+ gradient stops per mode (so 6+ stops per metal total)
- Captured in `metallic-treatments.md` DR3 (updated)

---

## New ADRs required

- **ADR 006** — HSL color space with perceptual-uniformity compensation
- **ADR 007** — Nito has no brand color — metallic edges are the accent

(ADRs 004 and 005 from Section B are also pending write.)

---

## Outputs
- `docs/design/metallic-treatments.md` — chrome + gold recipes with per-mode gradient stops
- `tokens/primitives.tokens.json → color.*` (shell for Layer 2 Section D to fill)
- `tokens/primitives.tokens.json → neutral.1` through `neutral.12` × light + dark
- `tokens/primitives.tokens.json → semantic.danger/warning/success/info/neutral` × light + dark
- `tokens/primitives.tokens.json → metallic.chrome.*` + `metallic.gold.*` × light + dark
