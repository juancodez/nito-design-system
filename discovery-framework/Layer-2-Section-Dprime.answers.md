# Layer 2 — Section D' (Metallic treatments) — Answers

**Status:** Architecture complete; gradient stops to be tuned visually
**Date:** 2026-12-18

---

## Decisions

### D'-1 — Metal usage: **Edges + icon paint**
Interpreted from the `button-exemples.mp4` video reference:
- Metals on glass edges (borders, focus rings) — per D'-4
- Metals on icon paint (per ADR 005)
- Metals are NOT applied to solid featured surfaces (would overload the identity)

### D'-2 — Edge thickness: **Scales with glass role**
- Subtle role → 1px chrome edge
- Medium role → 1.5px chrome edge
- Strong role → 2px chrome edge
- Edge weight matches surface weight — subtle surfaces get subtle edges

### D'-3 — Focus ring: **Chrome metallic** (matches default edges)
- The focus ring IS a thicker chrome edge (2px default, 3px on busy surfaces)
- Uses the same metal as the default edge, so focus is continuous with the identity
- Per ADR 002, focus rings on glass use the double-ring technique (outer + inner) for 3:1 contrast against the glass
- The double-ring inner color is `--nito-locked-metallic-chrome-light-highlight` (or matching for dark mode)

### D'-4 — Glass role edges: **Chrome on all 3 roles**
- Resolves `glass-treatments.md` OQ1
- Uniform chrome frame across Subtle / Medium / Strong
- Gold is reserved for exceptional moments:
  - Focus states on primary-hierarchy actions
  - "Signature" badges (featured content, achievements) — rare
  - Hover/pressed states where the surface signals interactivity (future decision)

---

## Chrome + Gold gradient stops (starter proposals — tune visually)

Each metal has 3 stops per mode. 6 stops total per metal.

### Chrome

| Mode | Stop 1 (highlight) | Stop 2 (mid) | Stop 3 (shadow) |
|---|---|---|---|
| Light | `hsl(0 0% 95%)` | `hsl(0 0% 75%)` | `hsl(0 0% 55%)` |
| Dark | `hsl(0 0% 80%)` | `hsl(0 0% 60%)` | `hsl(0 0% 40%)` |

Chrome gradient direction: top-left highlight → bottom-right shadow (simulates overhead light hitting a convex edge).

### Gold

| Mode | Stop 1 (highlight) | Stop 2 (mid) | Stop 3 (shadow) |
|---|---|---|---|
| Light | `hsl(45 85% 85%)` | `hsl(42 70% 60%)` | `hsl(38 55% 40%)` |
| Dark | `hsl(45 75% 65%)` | `hsl(42 60% 50%)` | `hsl(38 50% 35%)` |

Gold gradient direction: same as chrome.

**These are starters.** Final values tuned visually against glass surfaces + contrast-verified by `scripts/contrast-pairs.mjs`.

---

## Where chrome vs gold is used

| Surface / state | Metal | Notes |
|---|---|---|
| Default edge on any glass role | Chrome | Uniform, calm |
| Focus ring (normal) | Chrome (thicker) | Continuous with default edge |
| Focus ring (primary action) | Gold | Signature moment |
| Icon paint (default) | Chrome | Matches most edges |
| Icon paint (featured) | Gold | Opt-in via prop |
| Signature badge / featured content | Gold | Rare, deliberate |
| Status accent | Status color | Metals never carry data (per ADR 007) |

---

## ADR required

- **ADR 009 — Metallic treatment architecture** (Chrome + Gold, per-role edge thickness, usage scope)

---

## Outputs
- `docs/design/metallic-treatments.md` → updated with full DR set
- `docs/ADR/009-metallic-architecture.md` → new
- `tokens/primitives.tokens.json → color.metallic.chrome.*` + `color.metallic.gold.*` (light + dark × 3 stops = 12 primitive color tokens)
- `tokens/semantic.tokens.json → metallic.chrome.edge.*` + `metallic.gold.edge.*` + `metallic.chrome.icon.*` + `metallic.gold.icon.*`
