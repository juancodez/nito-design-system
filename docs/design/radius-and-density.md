# Radius and density

- **Status:** Current
- **Owns:** 🔓 the user-customizable ergonomic knobs — radius scale, density presets, spacing multiplier
- **Contracts:** every component that reads radius or spacing + `tokens/semantic.json → radius.* + density.*`

---

## Intent

Radius and density are the two axes consumers can tune without leaving Nito. A consumer who prefers sharper corners (4px radius) and compact density (32px row height) can set two CSS variables and get the product look they want — while Nito's 🔒 locked identity (glass + chrome/gold) stays intact.

🔓 **These are the open tokens.** Consumers may override.

---

## Principles

- **DR1 — Radius scale has 6 steps + full.** `radius.0` = 0px (sharp) through `radius.5` = 24px (hero), plus `radius.full` = 9999px (pills, circles). The default most components inherit is `radius.3` = 12px.
- **DR2 — Density presets scale spacing, not identity.** `compact` = 0.8×, `default` = 1.0×, `spacious` = 1.25×. The multiplier applies to all `space.*` tokens via `calc()`. Glass blur, metallic edge, type scale, and line-height are NOT scaled — those are identity.
- **DR3 — Overrides work via CSS custom properties, not props.** `--nito-radius-md: 4px` on `:root`, not `<Button radius="sharp">`. No component API knobs for radius or density.
- **DR4 — The radius scale is independent of the density preset.** A consumer can pick `density: compact` AND `radius-md: 16px` — one does not force the other.
- **DR5 — Minimum hit area wins.** A density preset that would push a target below 44×44 is clamped at 44. Even in compact mode, touch targets stay accessible (per [accessibility DR7](./accessibility.md) + [spatial-hierarchy DR8](./spatial-hierarchy.md)).
- **DR6 — Glass and metallic identity is NOT affected by density or radius overrides.** Blur values, opacity, metallic gradient stops, inner highlight — all stay locked. A consumer who sets `radius.full` on everything still gets Nito's glass language, just rounder.
- **DR7 — Default density is "default."** `--nito-density: 1`. Shipping without explicit configuration gives the standard Nito feel. Products opt into compact or spacious.

---

## Checks

| Principle | Target | How to check |
|---|---|---|
| DR1 | 7 radius tokens ship (0–5 + full) | schema check |
| DR2 | density multipliers only affect `space.*` tokens | audit-tokens: no density ref on glass/metallic/font tokens |
| DR3 | no React prop for radius or density on any component | contract linter |
| DR5 | compact density math keeps touch-target ≥ 44 | CSS test |
| DR6 | overriding density does not mutate `--nito-locked-*` variables | audit-tokens skill |

### Review targets

| Check | Target |
|---|---|
| Radius steps | 7 (0, 4, 8, 12, 16, 24 + full) |
| Default radius | 12px (`radius.3`) |
| Density presets | 3 (compact/default/spacious) |
| Density multipliers | 0.8× / 1.0× / 1.25× |
| Default row height | 40px (default density) |
| Compact row height | 32px |
| Spacious row height | 48px |
| Touch target floor | 44px (never density-scaled) |

---

## In this system

| Principle | Carried by |
|---|---|
| DR1 | `tokens/primitives.json → radius.{0..5\|full}` |
| DR2 | `tokens/semantic.json → density.{compact\|default\|spacious}` multiplier |
| DR3 | component contracts have no `radius` or `size` axis for density — only semantic axes |
| DR5 | CSS: `min-height: max(var(--nito-touch-target), calc(var(--nito-row-height) * var(--nito-density)))` |
| DR6 | `--nito-locked-*` tokens are physically separate from `--nito-radius-*` and `--nito-space-*` |

---

## Override API (public — document for consumers)

```css
/* Override individual tokens */
:root {
  --nito-radius-3: 4px;  /* sharpen the default radius */
  --nito-space-3: 10px;  /* tighten default gap */
}

/* Override the whole density preset */
:root {
  --nito-density: 0.8;  /* equivalent to compact */
}

/* Apply a preset via data-attribute */
:root[data-density="compact"] {
  --nito-density: 0.8;
}
:root[data-density="spacious"] {
  --nito-density: 1.25;
}
```

**What consumers CANNOT override** (and the audit will flag):
- `--nito-locked-glass-*` (per ADR 001)
- `--nito-locked-metallic-*` (per ADR 001)
- Typography scale and line-height
- Touch-target tokens (a11y floor)

---

## Don't

- Add a `radius` or `size` prop to a component — the token system owns this
- Let a density override push hit area below 44×44 — accessibility wins (DR5)
- Change glass or metallic tokens when density or radius changes (DR6)
- Scale type sizes with density — typography is not an ergonomic knob (it's a legibility floor)
- Expose a `padding` prop on components that already compose with density

---

## Open questions

- **OQ1 — Pill-shape token.** _[Is `radius.full` exposed as a token, or inlined as `9999px` in a component? Current: token. Easier to find and audit.]_
- **OQ2 — Density on marketing vs app routes.** _[Can a consumer apply `data-density="spacious"` on the marketing section and `data-density="default"` on the app section of the same site? Yes — data-attribute scoping works. Document this.]_
- **OQ3 — Density affecting font-size.** _[Current decision: NO. Font sizes stay as specified. A consumer who wants smaller text uses a different type-scale step, not a density tweak.]_

---

## Boundary

This record owns the customizable ergonomic knobs. The 🔒 identity (glass + metallic) is NOT part of ergonomics — see `glass-treatments.md` and `metallic-treatments.md`. Typography scale and line-height live in `typography.md`. The a11y floor lives in `accessibility.md`.
