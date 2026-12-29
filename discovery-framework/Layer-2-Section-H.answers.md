# Layer 2 — Section H (Radius and density) — Answers

**Status:** Complete
**Date:** 2026-12-18

## Decisions

### H1 — Radius scale: **6 steps + full**
| Token | Value | Use |
|---|---|---|
| `radius.0` | 0px | sharp corners |
| `radius.1` | 4px | small UI (chips, badges, small inputs) |
| `radius.2` | 8px | buttons, tags |
| `radius.3` | 12px | default — cards, inputs, menus |
| `radius.4` | 16px | large cards, dialogs |
| `radius.5` | 24px | hero elements, marketing |
| `radius.full` | 9999px | pills, avatars, circular icon buttons |

**Default radius** (most components inherit when they don't specify): `radius.3` = 12px

### H2 — Density presets: **3 presets** (compact / default / spacious)

| Preset | Spacing multiplier | Default row height | Target use |
|---|---|---|---|
| compact | 0.8× | 32px | dashboards, data-dense products |
| default | 1.0× | 40px | most apps, standard adoption |
| spacious | 1.25× | 48px | marketing, consumer-leisure products |

**Mechanism:** CSS custom property `--nito-density: 1` on `:root`. Components read spacing as `calc(var(--nito-space-N) * var(--nito-density))`.

**Override pattern (consumer-facing):**
```css
:root {
  --nito-density: 0.8;  /* compact */
}

:root[data-density="spacious"] {
  --nito-density: 1.25;
}
```

Or set individual spacing tokens for finer control:
```css
:root {
  --nito-space-3: 10px;  /* tighten default radius' spacing peer */
}
```

**Constraint:** The touch-target floor is NOT density-scaled. Even in compact mode, every interactive element hits 44×44 (via `min-height: var(--nito-space-touch-target)`).

### H3 — Override API documented
- CSS custom property override is the official mechanism
- No React prop for radius or density — those stay out of component APIs
- Consumer microagents (per accessibility/DR16) may override but not below the a11y floor

---

## ADR required
- **ADR 010 — Radius and density override mechanism** (CSS variables as the public API)

---

## Outputs
- `docs/design/radius-and-density.md` → full DRs
- `tokens/primitives.tokens.json → radius.*` (7 tokens)
- `tokens/semantic.tokens.json → density.*` (3 presets with multipliers)
