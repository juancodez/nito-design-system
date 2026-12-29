# Layer 2 — Section B (Accessibility) — Answers

**Status:** Complete
**Date:** 2026-12-18

---

## Pre-locked (adopted from BELLA in Layer 1 upgrade)

- WCAG target: **AAA-minded AA** (AAA body text/ink; AA accent/interactive)
- Hit area minimum: **44×44 px** (WCAG 2.5.5 Target Size Enhanced AAA)
- Focus ring: **2px default, 3px on busy surfaces, 2px offset, double-ring over glass**
- Keyboard: **Ariakit's `data-focus-visible` approach**
- Worst-ground-wins rule enforced across all text tokens
- Computed + dated ratios in `$extensions.nito.a11y` on every pairable token
- No fixed widths — `max-width` only, for 200% zoom reflow
- Text-spacing overrides don't break layout (WCAG 1.4.12)

---

## Open questions — now decided

### B-OQ1 — Reduced-transparency fallback
**Answer:** **Keep glass + lower opacity.**

When `prefers-reduced-transparency: reduce` is active:
- Keep the glass recipe (color + highlight + metallic edge)
- `backdrop-filter: blur()` → `blur(0)` (no blur)
- Surface opacity → raised to ~0.95 (nearly opaque)

**Constraint this creates:** Every glass token must pass AA contrast in the reduced state (not only the normal state). This means designing glass surfaces whose opaque variant is still a valid Nito surface.

**Where locked:** `tokens/semantic.tokens.json → glass.*` ships two value sets per role — `default` and `reduced-transparency`. Both verified via `scripts/contrast-pairs.mjs`.

### B-OQ2 — High-contrast opt-in mode
**Answer:** **Defer to v2.**

v1 ships AAA-minded AA + reduced-transparency fallback. A full `data-contrast="high"` mode (dropping glass entirely for solid safe-pair surfaces) becomes ADR for v2.

**Rationale:** Scope control. High-contrast mode is a product in itself — requires glass-free recipes that still read as Nito. Doing it half-way is worse than not doing it. Ship the AA floor first, then add high-contrast as a dedicated feature.

### B-OQ3 — Icon-only Button `aria-label`
**Answer:** **Consumer's responsibility.**

Nito documents the requirement in `contracts/components/IconButton/IconButton.contract.json → a11y.notes`. We do not throw, do not console-warn. The consumer is on the hook.

**Rationale:** Aligns with Nito's broader stance that we ship components, not policy enforcement. Consumer microagents (per DR16) can tighten this to a build-time error if their product needs it.

### B-OQ4 — Status without color
**Answer:** **All three optional — consumer composes.**

Nito provides:
- Status color tokens (`--nito-status-danger`, `-warning`, `-success`, `-info`) in both modes
- A `status` axis on components that accept one
- Documentation of the recommended pairing (color + icon + label)

Nito does NOT enforce:
- Icon presence when a status is set
- Text label presence when a status is set

**Rationale:** Flexibility for consumers. A dense dashboard may use color + icon only; a marketing page may use color + label only. Enforcing one pairing breaks valid use cases.

---

## New clarification — icons are NOT Nito components

**User direction:** _"for the Icons we can load a library and give that style metallic like painting with the style of nito. Nito brings components not Icons."_

**Implication:**
- Nito does not ship icon glyphs. Consumers bring their own icon library (Lucide, Phosphor, or custom).
- Nito provides an `Icon` component that is a **styled wrapper** — it applies Nito's metallic paint treatment to whatever glyph is passed in.
- `IconButton` and components with `iconStart` / `iconEnd` slots accept any valid React node (typically a glyph from the consumer's library).

**This rewrites:** `docs/design/iconography.md` (updated below).

---

## Outputs
- `docs/design/accessibility.md` → `Status: Current` (already was, with BELLA's patterns — the 4 open questions above are now resolved in this file's Open questions section)
- `docs/design/iconography.md` → rewritten with the library-agnostic + metallic-paint approach
- Candidate ADRs:
  - **ADR 004 — Reduced-transparency keeps the glass identity** (dual recipe pattern)
  - **ADR 005 — Icons are consumer-supplied; Nito paints them**
- `tokens/semantic.tokens.json → glass.*` gets dual value sets per glass role (default + reduced-transparency)
