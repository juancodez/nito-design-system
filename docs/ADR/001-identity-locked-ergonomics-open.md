# ADR 001 — Identity is locked, ergonomics are open

- **Status:** Accepted
- **Date:** 2026-12-17
- **Deciders:** Juan Gomez-Vara
- **Layer:** 1 (Brand)

---

## Context

Nito's reason to exist is a **signature visual identity** (liquid glass + metallic accents). If a consumer can override that identity through tokens, Nito is indistinguishable from Tailwind + shadcn and has no reason to be adopted.

At the same time, forcing a specific edge radius or spacing density on every consumer makes Nito un-adoptable — every product has slightly different ergonomic preferences, and the glass identity doesn't require a specific radius to work.

We need a rule for which tokens consumers can override and which they cannot.

## Decision

The semantic token layer is split into two subtrees:

**🔒 LOCKED (identity)** — not overridable by consumers:
- Glass treatments (backdrop-filter blur values, surface opacity, highlight recipes)
- Metallic palettes (chrome, gold, silver accent colors + gradients)
- Luminous effects (specular highlights, reflection recipes)
- Core color roles tied to the identity (background-glass, border-metallic, etc.)

**🔓 OPEN (ergonomics)** — consumers can override via CSS variables:
- Radius scale (e.g. `--nito-radius-sm`, `--nito-radius-md`)
- Spacing scale (e.g. `--nito-space-1` through `--nito-space-9`)
- Density preset (compact / comfortable / spacious)
- Font family (typeface swap allowed; type scale is open)

**How consumers override:**
```css
:root {
  --nito-radius-md: 4px;  /* consumer sharpens Nito's default 12px */
  --nito-space-3: 10px;   /* consumer tightens Nito's default 12px */
}
```

**How Nito enforces the lock:**
- LOCKED tokens use a `--nito-locked-*` prefix to signal immutability (social contract — not a runtime guard)
- `docs/quality.md` includes a rule: "A glass or metallic treatment token must never be overridden by a consumer. If you need a different glass, don't use Nito."
- Audit skill flags any CSS override of a `--nito-locked-*` variable as a severity-high finding

## Consequences

**Positive:**
- Nito has a defensible reason to exist — the identity is guaranteed
- Consumers can still adapt the ergonomics without forking
- Agents can enforce the lock mechanically via the audit skill

**Negative:**
- Consumers who want a different glass must rebuild from scratch
- The locked/open split adds a learning curve ("which tokens can I touch?")
- Requires discipline when adding new tokens — every new token must be classified

**Neutral:**
- The split lives at the semantic layer, not primitives. Primitive tokens are always ingredients, never consumer-facing.

## Alternatives considered

1. **Everything open** — rejected. Nito becomes shadcn with glass.
2. **Everything locked** — rejected. Adoption would collapse — no consumer wants to inherit all ergonomics from an outside system.
3. **Component-level opt-in overrides** (via props) — rejected for v1 because it creates API complexity before we know the real override patterns.

## Sources

- User explicit decision (2026-12-17 Layer 1 discovery session)
- Radix Themes precedent (radius customizable, color system opinionated)
- Cristian Morales — "Tokens are decisions. Some decisions are brand, some are ergonomic."

## Contract

- `tokens/semantic.tokens.json` — split into `locked/` and `open/` subtrees
- `docs/design/radius-and-density.md` — specifies the open ergonomic knobs
- `docs/design/glass-treatments.md` — specifies the locked glass identity
- `docs/design/metallic-treatments.md` — specifies the locked metallic identity
- `docs/quality.md` — enforces the lock through AI constraints
- `check:contracts` and `check:system` — mechanical enforcement (ADR 016)
