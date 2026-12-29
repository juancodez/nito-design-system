# Visual hierarchy

- **Status:** Current
- **Owns:** emphasis rules — what a person sees first, second and last; contrast, proportion, hierarchy-to-metal mapping
- **Contracts:** every interactive component with a `hierarchy` axis + `tokens/semantic.tokens.json → action.*`

---

## Intent

Nito has no brand color (per [ADR 007](../ADR/007-no-brand-color-metallic-is-the-accent.md)). Emphasis is carried by **the metallic edge + the glass role + the position in the layout**, not by swapping a color. Primary actions wear a gold edge; secondary wear chrome; tertiary wear none. This is the single hierarchy signal, applied consistently across every interactive component.

---

## Principles

- **DR1 — One primary action per view.** A view (screen, route, modal) has at most one `hierarchy="primary"` component. More than one is a defect — pick one and demote the others. If two actions feel equally important, neither is primary.
- **DR2 — Default Button hierarchy is primary.** `<Button>` with no props renders as primary. Explicit `hierarchy="secondary"` / `"tertiary"` quiets it. (Breaks weave's secondary-default to give Nito consumers a sensible starting flag.)
- **DR3 — Hierarchy maps to metallic treatment, not to color.**
  - `hierarchy="primary"` → `glass.medium` + **gold** metallic edge
  - `hierarchy="secondary"` → `glass.medium` + **chrome** metallic edge
  - `hierarchy="tertiary"` → no glass + text/link-only
- **DR4 — Variant selects semantic intent (color), hierarchy selects emphasis.** Never collapse. A destructive secondary action is `variant="danger"` + `hierarchy="secondary"` — never `variant="danger-quiet"`.
- **DR5 — Glass compensation for tertiary.** A tertiary action on a glass surface still needs 3:1 contrast against the glass. If plain text fails, bump to a chrome underline — tertiary still carries no fill.
- **DR6 — Position reinforces hierarchy.** Primary action at the end of the reading order (right side for LTR). Secondary before primary. Tertiary (if any) first — the "back out" action.
- **DR7 — Size is a weak emphasis signal.** Prefer hierarchy + metallic treatment over size. A bigger secondary button rarely beats a smaller primary one, because metal carries the eye.
- **DR8 — Contrast carries the focal point.** The highest-contrast element on a view is the focal point. Everything else recedes. Use glass roles + metallic edges to control the contrast ladder.

---

## Checks

| Principle | Target | How to check |
|---|---|---|
| DR1 | ≤ 1 `hierarchy="primary"` per Storybook story | Storybook lint |
| DR2 | `<Button>` default renders with gold metallic edge | snapshot test |
| DR3 | hierarchy prop maps to metal treatment correctly | component contract test |
| DR4 | `variant` and `hierarchy` are separate props on all interactive components | contract linter |
| DR5 | tertiary on glass meets 3:1 contrast | `scripts/contrast-pairs.mjs` |
| DR8 | focal point has highest contrast on the view | craft-check |

### Review targets

| Check | Target |
|---|---|
| Primary actions per view | 1 |
| Default Button hierarchy | primary |
| Primary edge metal | gold |
| Secondary edge metal | chrome |
| Tertiary edge | none |
| Position of primary action | last in reading order |

---

## In this system

| Principle | Carried by |
|---|---|
| DR2 | Button contract sets `hierarchy.default = "primary"` |
| DR3 | Button contract's `whenAxis.hierarchy=primary/secondary/tertiary` binds to metallic + glass tokens |
| DR4 | `contracts/prop-canon.json` keeps `variant` and `hierarchy` as separate axes |
| DR5 | `tokens/semantic.tokens.json → action.tertiary.*` has `-over-glass` variants with chrome underline |

---

## Don't

- Ship two primary buttons in the same view
- Use `variant="primary"` to mean emphasis (variant is intent, not emphasis)
- Collapse hierarchy and variant into one prop
- Use size as the primary emphasis signal
- Put the primary action at the beginning of a button row (it goes at the end for LTR)

---

## Open questions

- **OQ1 — Can a Dialog have both a primary and destructive-secondary button?** _[Likely yes — "Confirm" (primary gold) + "Delete" (danger secondary chrome). The hierarchy and variant axes are separate; both are valid.]_
- **OQ2 — "Link-style" primary actions.** _[A primary action styled as a link (text-only) — does this make sense, or does primary always require the gold edge? Current rule: no, primary gets the gold edge. Links are tertiary by nature.]_

---

## Boundary

This record owns emphasis + hierarchy mapping. The metal recipes live in `metallic-treatments.md`. The glass recipes live in `glass-treatments.md`. The spatial side of hierarchy (whitespace grouping) lives in `spatial-hierarchy.md`. Variant axis values (neutral/brand/danger) live in `contracts/prop-canon.json`.
