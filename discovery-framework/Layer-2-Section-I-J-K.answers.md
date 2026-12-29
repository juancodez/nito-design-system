# Layer 2 — Sections I, J, K — Answers

**Status:** Complete
**Date:** 2026-12-18

---

## Section I — Motion

### I1 — Duration scale: **4 steps**
| Token | Value | Use |
|---|---|---|
| `motion.duration.instant` | 0ms | reduced-motion fallback; state changes that must not animate |
| `motion.duration.fast` | 100ms | microinteractions (hover, focus) |
| `motion.duration.default` | 200ms | standard UI transitions (surface shift, enter/exit) |
| `motion.duration.slow` | 400ms | glass panel reveals, significant state changes |

### I2 — Easing: **Spring-based (framer-motion style cubic-bezier)**
Named Nito curves tuned for glass surfaces (gentle, no overshoot):

| Token | Cubic-bezier | Character |
|---|---|---|
| `motion.ease.standard-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | gentle deceleration — default for entrances |
| `motion.ease.standard-in` | `cubic-bezier(0.64, 0, 0.78, 0)` | gentle acceleration — default for exits |
| `motion.ease.standard` | `cubic-bezier(0.37, 0, 0.63, 1)` | symmetric — hover / state toggle |
| `motion.ease.glass` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | signature — slight spring at the end, like glass settling |
| `motion.ease.linear` | `linear` | progress bars, steady motion |

### Reduced motion
- `prefers-reduced-motion: reduce` → all durations → `motion.duration.instant` (0ms)
- Information conveyed by motion (e.g. loading spinner) has a non-motion equivalent (text label)

---

## Section J — Iconography (library integration)

### J1 — Library choice: **No library endorsed; consumer brings their own via MCP or repo clone**

- Nito does NOT ship a specific library
- Consumer paths:
  1. **MCP** — the user's AI loads an icon library via MCP (Lucide MCP, Phosphor MCP, custom MCP)
  2. **Repo clone** — `gh repo clone <library-repo>` into the consumer project
- Nito's `Icon` wrapper accepts any valid SVG as a React child
- Nito applies the metallic paint treatment (per ADR 005 + metallic-treatments.md)
- Integration docs in `icons/` show example wiring for popular libraries

### Updates to iconography.md
- DR1 reaffirmed: Nito does not ship glyphs
- NEW DR added: integration path is MCP or `gh repo clone` (library-agnostic)
- Icon paint defaults to chrome; `paint="gold"` opt-in per ADR 009

---

## Section K — Visual hierarchy

### K1 — Default Button hierarchy: **Primary**

- `<Button>` with no props → `hierarchy="primary"`
- Breaks from weave's "secondary default" choice because Nito's identity is quieter overall (glass + no brand color) — a primary default gives the consumer a sensible starting point without immediately reaching for a stronger flag
- Consumers who want a quieter default can configure it via CSS (the hierarchy axis still exists as a prop, just the default flips)

### Rule carried in visual-hierarchy.md
- DR1: One primary action per view (strict — multiple primary Buttons in a view is a defect)
- DR3: Hierarchy maps to visual treatment via metallic edge:
  - primary → `glass.medium` + gold metallic edge
  - secondary → `glass.medium` + chrome metallic edge
  - tertiary → no glass + text-only (link-like)
- DR5: Glass compensation — tertiary over glass bumps up one step in metallic edge treatment to maintain 3:1 contrast

---

## ADRs
- No new ADR required for I/J/K — the decisions fit within existing ADRs (I inherits ADR 002 for motion-respects-a11y; J inherits ADR 005 for icons; K inherits ADR 009 for metallic hierarchy)
- One minor ADR candidate: **ADR 011 — No endorsed icon library** (if this is contentious; else document inline in iconography.md)

---

## Outputs
- `docs/design/motion.md` → full DRs
- `docs/design/iconography.md` → updated with MCP / repo-clone path
- `docs/design/visual-hierarchy.md` → full DRs with Primary default + hierarchy → metal mapping
- `tokens/primitives.tokens.json → motion.*` (4 duration + 5 easing tokens)
