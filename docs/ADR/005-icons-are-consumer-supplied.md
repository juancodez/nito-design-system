# ADR 005 — Icons are consumer-supplied; Nito paints them

- **Status:** Accepted
- **Date:** 2026-12-18
- **Deciders:** Juan Gomez-Vara
- **Layer:** 2 (Tokens) — Section B

---

## Context

A design system traditionally ships an icon library (Material Icons, Carbon icons, Lucide bundled, Phosphor bundled, etc.). This has three costs:

1. **Payload** — every consumer pays for 2000 glyphs they don't use
2. **Choice lock-in** — if a consumer already uses Lucide, Nito-shipped icons duplicate the work
3. **Maintenance** — Nito takes on an icon library update cadence that is not its core expertise

Nito's identity is the glass + metallic treatment. An icon rendered without that treatment doesn't look like Nito — it looks like whatever library it came from. The style, not the glyph, is what makes an icon "Nito".

## Decision

**Nito ships components, not icons.**

- Consumers bring their own icon library (Lucide, Phosphor, or custom SVGs).
- Nito provides an `Icon` component — a **styled wrapper** that applies Nito's metallic paint treatment to whatever glyph is passed in.
- Components with `iconStart` / `iconEnd` slots accept any valid React node (typically a glyph from the consumer's library).
- The `icons/` folder in Nito contains **integration docs**, not glyphs — example wiring patterns for Lucide, Phosphor, and inline SVG.

**API shape (illustrative):**
```tsx
import { Icon } from '@nito/react'
import { Plus } from 'lucide-react'

<Icon size="m" paint="metallic">
  <Plus />
</Icon>
```

## Metallic paint behavior

The `Icon` wrapper applies theme-aware metallic styling:
- In light mode, icons lean shadow-end of the metal gradient (dark enough to read on light surfaces)
- In dark mode, icons lean highlight-end (bright enough on dark surfaces)
- Stroke-weight may be slightly thickened if the source library ships at 1px

## Consequences

**Positive:**
- Nito payload stays small (no glyph bundle)
- Consumers keep their icon library of choice
- Nito's visual signature applies uniformly across libraries
- Lower Nito maintenance burden

**Negative:**
- Consumers must set up an icon library themselves
- Nito can't guarantee a specific icon exists (e.g. "the Nito close icon") — they use their library's close icon
- The metallic paint must work on diverse glyph styles (line, solid, duotone) — tunable but not automatic

**Neutral:**
- The `Icon` component is still part of the 30-component inventory, but as a wrapper/styler not a glyph library

## Alternatives considered

1. **Ship a curated Nito icon set** — rejected. Duplicates existing libraries; maintenance burden; payload cost.
2. **Bundle Lucide as a required dependency** — rejected. Removes consumer choice; still has payload cost; locks Nito's fate to Lucide's roadmap.
3. **No `Icon` component at all** — rejected. Consumers would apply ad-hoc metallic treatments; identity drifts.

## Sources

- User explicit direction (2026-12-18 Section B — "Nito brings components not Icons")
- SD-Design-System precedent (supports multiple icon libraries via contract)
- Shadcn/ui precedent (icons via `lucide-react`, consumer-chosen)

## Contract

- `contracts/components/Icon/Icon.contract.json` — the wrapper's prop shape
- `docs/design/iconography.md` — the integration policy and painting rules
- `icons/` folder — integration docs (Lucide example, Phosphor example, inline-SVG example)
- `tokens/semantic.tokens.json → metallic.icon.*` — the paint recipes for icon treatment
