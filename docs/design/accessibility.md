# Accessibility

- **Status:** Current
- **Owns:** the a11y floor + glass-aware contrast rules + keyboard patterns + focus treatment + hit area + zoom + text-spacing resilience
- **Contracts:** every component contract's `a11y` section + `conformance/` behaviors + `tokens/*.json → $extensions.nito.a11y`

---

## Intent

Nito commits to **AAA-minded AA**: AAA on body text and ink, AA on accent/interactive, with every contrast ratio **computed, dated, and recorded in the contracts** — not asserted, verified.

Glass surfaces are the hardest a11y problem Nito faces: translucent fills, busy backdrops, and cross-mode variation make contrast a per-pair decision. If a glass treatment cannot pass in a mode, that treatment is dropped or backed with a solid layer.

The rule above everything else: **worst-ground-wins**. Every text token passes on the worst surface its usage allows. If it can't pass, the surface is forbidden.

**Pattern source:** This record adopts BELLA's a11y bar verbatim where applicable, with glass-specific adaptations. See `references/bella/.microagents/accessibility.md` for the original.

---

## Principles

- **DR1 — AAA-minded AA.** Text people read → AAA (7:1, 4.5:1 when large). Text on controls, placeholders and status colors → AA (4.5:1, 3:1 when large). Icons and other non-text → 3:1. The accent never touches a ground it fails.
- **DR2 — Worst-ground-wins.** Every text token passes on the worst surface its usage metadata allows. If it can't, that surface is listed in `Forbidden pairs` below.
- **DR3 — Computed, dated, recorded.** The worst ratio per component and theme lives in its contract's `$extensions.nito.a11y` with a date. `scripts/contrast-pairs.mjs` recomputes on every gate run. Asserted ratios without a receipt are not valid.
- **DR4 — Glass passes in both modes, or glass is dropped.** Every glass treatment token has light-mode and dark-mode values, both verified against the worst backdrop the role allows. One-mode AA does not ship.
- **DR5 — Focus-visible, not focus.** Keyboard-only ring by default. See WCAG 2.4.13.
- **DR6 — Double focus ring over translucent surfaces.** Outer ring + inner box-shadow for ≥ 3:1 against glass. 2px default, 3px on busy surfaces, 2px offset, never `outline: none`.
- **DR7 — 44×44px minimum hit area.** WCAG 2.5.5 Target Size (Enhanced) AAA. Tokens encode: `space.touch-target` = 44px, `space.touch-target-comfortable` = 48px. Visual chrome can be smaller via transparent padding. This is for touch: with a mouse, 24px is the least. Calendar days are 44px from a 360px screen up; seven of them do not fit on 320px.
- **DR8 — Keyboard reaches everything active.** Tab order = DOM order = reading order (RTL reversed). `tabindex > 0` is a code smell.
- **DR9 — Reduced motion is honored.** Transitions become instant OR minimal (50ms crossfade). Information conveyed by motion must have a non-motion equivalent.
- **DR10 — Reduced transparency is honored.** `prefers-reduced-transparency: reduce` keeps the look and drops the see-through: no blur, nearly opaque plates (ADR 004). Contrast holds there too.
- **DR11 — No fixed widths.** Components never exceed their container. Input, TextArea, Select and DatePicker have a width of their own, capped at 100%, and fill a FormField. Grids, flex and content measures flex with the viewport. This makes zoom and reflow work for free.
- **DR12 — Reflow at 200% zoom.** No sideways scrolling at 1440, 1024, 768 and 320px. 1280px at 200% is 640px, so this covers zoom to 400%. WCAG 1.4.10. If reflow breaks, a layout used px widths where it should have used flex/grid/%.
- **DR13 — Text-spacing overrides don't break layout.** Layouts survive reader-forced: line-height ≥ 1.5×, paragraph ≥ 2×, letter-spacing ≥ 0.12em, word-spacing ≥ 0.16em. WCAG 1.4.12.
- **DR14 — Orientation-agnostic.** Portrait and landscape both work. No "please rotate your device."
- **DR15 — A11y notes live in the contract.** Every component contract has an `a11y` section (role, name, keyboard, focusIndicator, minTarget, contrastNote, wcag refs). `contracts/component.schema.json → a11y` makes it required.
- **DR16 — Consumers may tighten, never loosen.** A consumer microagent can require stricter contrast or larger hit areas. They can never relax Nito's minimums. On conflict, Nito wins — flag, don't silently resolve.

---

## Checks

| Principle | Target | How to check |
|---|---|---|
| DR1, DR2 | 7:1, 4.5:1, 3:1 on the worst rendered pixel | `check:contrast` |
| DR3 | ratio and date in every contract with text or icons | `check:contrast -- --write` |
| DR4 | both themes pass | `check:contrast` |
| DR5, DR6 | ring ≥ 3:1 on its grounds; always visible | `check:contrast` (ring tokens); visibility is Review |
| DR7 | 44×44 on a 360px touch screen | `check:layout` |
| DR8 | keys do what the contract says | `check:behavior` |
| DR9 | `prefers-reduced-motion` respected | Review |
| DR10 | same contrast with reduced transparency | `check:contrast:reduced` |
| DR11, DR12 | no sideways scroll at four widths | `check:layout`, `check:www`, `check:portal` |
| DR13 | forced text spacing clips nothing | `check:layout` |
| DR15 | `a11y` section present | `check:contracts` |

### Review targets

| Check | Target |
|---|---|
| Body text contrast | ≥ 7:1 (AAA) |
| Accent text on accent surface | ≥ 4.5:1 (AA) |
| Non-text (borders, icons, focus ring) | ≥ 3:1 (AA) |
| Minimum hit area | 44×44 px |
| Narrowest width | 320px (1280px at 400% zoom) |
| Focus ring width (default) | 2px |
| Focus ring width (busy surface) | 3px |
| Focus ring offset | 2px |

---

## In this system

- DR1, DR2, DR3 — `scripts/contrast-pairs.mjs`
- DR4 — light and dark glass values in `tokens/semantic.tokens.json`, measured by `scripts/contrast-pairs.mjs`
- DR5, DR6 — `tokens/semantic.tokens.json → focus.*` + each component's `--focus-ring-*` locals
- DR7 — `tokens/primitives.tokens.json → space.touch-target` = 44, `touch-target-comfortable` = 48
- DR8 — `contracts/components/*/<Name>.contract.json → a11y.keyboard`
- DR9 — `tokens/primitives.tokens.json → motion.*` + `@media (prefers-reduced-motion)` handling in components
- DR10 — `@media (prefers-reduced-transparency)` in each glass component
- DR7, DR11, DR12, DR13 — `scripts/layout-check.mjs`
- DR15 — `contracts/component.schema.json → a11y` is a required field
- DR16 — Documented in this record and in `AGENTS.md`

---

## Forbidden pairs

Tokens that must never combine.

None recorded. Components choose their own pairs and the gate measures every one. When a pair fails, change it; add it here only if someone could still combine the two tokens by hand.

---

## Don't

- Ship a glass surface that only hits AA in one mode
- Rely on color alone to convey state (every status needs text + icon + color)
- Use `focus` (mouse-triggered too) where `focus-visible` would do
- Remove `disabled` from the focus order without an alternative way to explain unavailability
- Use `tabindex > 0` — fix the DOM order instead
- Let a component grow past its container
- Assert a contrast ratio without the measured receipt in `$extensions.nito.a11y`
- Allow a consumer microagent to relax these rules

---

## Open questions

- **OQ1 — Reduced-transparency palette.** Answered by ADR 004.
- **OQ2 — High-contrast opt-in mode.** Open. `forced-colors` is styled; an own mode is not planned for v1.
- **OQ3 — Name of icon-only buttons.** Answered: `aria-label` is required in IconButton's types.
- **OQ4 — Status without color.** Answered: a word says it (Badge, Toast, FormField error). Icons are extra.

---

## Boundary

This record owns the a11y floor, the enforcement rules, and the glass-specific adaptations. Specific keyboard patterns per component live in each component's contract `a11y.keyboard`. Specific focus-ring recipe values live in `tokens/semantic.tokens.json → focus.*`. Specific glass contrast values live in `tokens/semantic.tokens.json → glass.* → $extensions.nito.a11y`.

**Source alignment:** This record is derived from BELLA's `.microagents/accessibility.md` + WCAG 2.2 AA/AAA + Elisa Castro's focus-ring rules + Ariakit's `data-focus-visible` approach. Full source attribution in `references/Patterns-of-DS-and-References.md § 6`.
