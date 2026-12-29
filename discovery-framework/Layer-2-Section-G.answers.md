# Layer 2 — Section G (Spatial hierarchy / Spacing) — Answers

**Status:** Complete
**Date:** 2026-12-18

## Decisions

### G1 — Base unit: **4px**
- Granular enough for micro-adjustments
- Matches Tailwind + Material + most modern DS
- Scale: 0 / 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64

### G2 — Scale naming: **Numeric steps**
- `space.0` (0px) through `space.10` (64px)
- Transparent ordering, easy to extend (add `space.11 = 80px` later)
- Not t-shirt (less memorable at this scale; harder to extend beyond "xl")
- Not role-based (overkill for v1)

### Scale map

| Token | Value |
|---|---|
| `space.0` | 0px |
| `space.1` | 4px |
| `space.2` | 8px |
| `space.3` | 12px |
| `space.4` | 16px |
| `space.5` | 20px |
| `space.6` | 24px |
| `space.7` | 32px |
| `space.8` | 40px |
| `space.9` | 48px |
| `space.10` | 64px |

Plus accessibility-dedicated tokens (from BELLA):
- `space.touch-target` = 44px
- `space.touch-target-comfortable` = 48px

### Density interaction (feeds H2)
- The spacing scale is 🔓 OPEN (per ADR 001)
- Density presets scale the whole spacing scale by a multiplier:
  - compact: 0.8× (so space.1 = 3.2px, space.4 = 12.8px)
  - default: 1.0×
  - spacious: 1.25× (so space.1 = 5px, space.4 = 20px)
- Touch target tokens (`space.touch-target` and `-comfortable`) do NOT scale — accessibility floor wins

---

## Outputs
- `docs/design/spatial-hierarchy.md` → full DRs
- `tokens/primitives.tokens.json → space.*` (11 tokens + 2 a11y tokens)
- `tokens/semantic.tokens.json → density.compact|default|spacious` (3 presets)
