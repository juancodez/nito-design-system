# Accessibility

- **Status:** Draft
- **Owns:** the a11y floor + glass-aware contrast rules + keyboard patterns + focus treatment + hit area + zoom + text-spacing resilience
- **Contracts:** every component contract's `a11y` section + `conformance/` behaviors + `tokens/*.json → $extensions.nito.a11y`

---

## Intent

_[Layer 2 Section B — to be filled during Token Discovery]_

Nito commits to **AAA-minded AA**: AAA on body text and ink, AA on accent/interactive, with every contrast ratio **computed, dated, and recorded in token metadata** — not asserted, verified.

Glass surfaces are the hardest a11y problem Nito faces: translucent fills, busy backdrops, and cross-mode variation make contrast a per-pair decision. If a glass treatment cannot pass in a mode, that treatment is dropped or backed with a solid layer.

The rule above everything else: **worst-ground-wins**. Every text token passes on the worst surface its usage allows. If it can't pass, the surface is forbidden.

**Pattern source:** This record adopts BELLA's a11y bar verbatim where applicable, with glass-specific adaptations. See `references/bella/.microagents/accessibility.md` for the original.

---

## Principles

- **DR1 — AAA-minded AA.** Body text and ink → AAA (7:1). Accent/interactive → AA (4.5:1 text, 3:1 non-text). The accent never touches a ground it fails.
- **DR2 — Worst-ground-wins.** Every text token passes on the worst surface its usage metadata allows. If it can't, that surface is listed in `Forbidden pairs` below.
- **DR3 — Computed, dated, recorded.** Every contrast ratio lives in the token's `$extensions.nito.a11y` with a date. `scripts/contrast-pairs.mjs` recomputes on every gate run. Asserted ratios without a receipt are not valid.
- **DR4 — Glass passes in both modes, or glass is dropped.** Every glass treatment token has light-mode and dark-mode values, both verified against the worst backdrop the role allows. One-mode AA does not ship.
- **DR5 — Focus-visible, not focus.** Keyboard-only ring by default. See WCAG 2.4.13.
- **DR6 — Double focus ring over translucent surfaces.** Outer ring + inner box-shadow for ≥ 3:1 against glass. 2px default, 3px on busy surfaces, 2px offset, never `outline: none`.
- **DR7 — 44×44px minimum hit area.** WCAG 2.5.5 Target Size (Enhanced) AAA. Tokens encode: `space.touch-target` = 44px, `space.touch-target-comfortable` = 48px. Visual chrome can be smaller via transparent padding.
- **DR8 — Keyboard reaches everything active.** Tab order = DOM order = reading order (RTL reversed). `tabindex > 0` is a code smell.
- **DR9 — Reduced motion is honored.** Transitions become instant OR minimal (50ms crossfade). Information conveyed by motion must have a non-motion equivalent.
- **DR10 — Reduced transparency is honored.** `prefers-reduced-transparency: reduce` falls glass back to solid surfaces defined in `tokens/semantic.json → solid-fallback.*`.
- **DR11 — No fixed widths.** Components use `max-width`, never `width`. Grids, flex and content measures flex with the viewport. This makes zoom and reflow work for free.
- **DR12 — Reflow at 200% zoom.** No horizontal scrolling at 200% zoom on 1280×1024. WCAG 1.4.10. If reflow breaks, a layout used px widths where it should have used flex/grid/%.
- **DR13 — Text-spacing overrides don't break layout.** Layouts survive reader-forced: line-height ≥ 1.5×, paragraph ≥ 2×, letter-spacing ≥ 0.12em, word-spacing ≥ 0.16em. WCAG 1.4.12.
- **DR14 — Orientation-agnostic.** Portrait and landscape both work. No "please rotate your device."
- **DR15 — A11y notes live in the contract.** Every component contract has an `a11y` section (role, name, keyboard, focusIndicator, minTarget, contrastNote, wcag refs). `contracts/component.schema.json → a11y` makes it required.
- **DR16 — Consumers may tighten, never loosen.** A consumer microagent can require stricter contrast or larger hit areas. They can never relax Nito's minimums. On conflict, Nito wins — flag, don't silently resolve.

---

## Checks

| Principle | Target | How to check |
|---|---|---|
| DR1 | body text AAA (7:1), accent AA (4.5:1), non-text AA (3:1) | `scripts/contrast-pairs.mjs` + axe-core |
| DR2 | every text token's worst-ground passes | `scripts/contrast-pairs.mjs` (exhaustive pairing) |
| DR3 | `$extensions.nito.a11y.ratio` present + dated on every pairable token | `.claude/skills/audit-tokens/` |
| DR4 | glass tokens have light+dark values both ≥ AA | audit-tokens skill |
| DR6 | focus ring ≥ 3:1 vs adjacent | axe-core custom rule + manual |
| DR7 | every interactive component min 44×44 hit area | layout test in Storybook |
| DR9 | `prefers-reduced-motion` respected | manual + `matchMedia` test |
| DR10 | `prefers-reduced-transparency` falls back | manual + Storybook story |
| DR11 | no `width` in px on components | ESLint rule + CSS audit |
| DR12 | 200% zoom has no horizontal scroll | Playwright test at 1280×1024 + zoom |
| DR13 | text-spacing overrides don't clip | Playwright test with forced overrides |

### Review targets

| Check | Target |
|---|---|
| Body text contrast | ≥ 7:1 (AAA) |
| Accent text on accent surface | ≥ 4.5:1 (AA) |
| Non-text (borders, icons, focus ring) | ≥ 3:1 (AA) |
| Minimum hit area | 44×44 px |
| Max page zoom supported | 200% at 1280×1024 |
| Focus ring width (default) | 2px |
| Focus ring width (busy surface) | 3px |
| Focus ring offset | 2px |

---

## In this system

- DR1, DR2, DR3 — enforced by `.claude/skills/audit-tokens/` + `scripts/contrast-pairs.mjs`
- DR4 — `tokens/semantic.json → glass.*` has light + dark values, verified by audit-tokens skill
- DR5, DR6 — `tokens/semantic.json → focus.*` + each component's `--focus-ring-*` locals
- DR7 — `tokens/primitives.json → space.touch-target` = 44, `touch-target-comfortable` = 48
- DR8 — `contracts/components/*/<Name>.contract.json → a11y.keyboard`
- DR9 — `tokens/primitives.json → motion.*` + `@media (prefers-reduced-motion)` handling in components
- DR10 — `tokens/semantic.json → solid-fallback.*` + `@media (prefers-reduced-transparency)`
- DR11, DR12 — Storybook accessibility addon + Playwright tests
- DR13 — Playwright text-spacing override test suite
- DR15 — `contracts/component.schema.json → a11y` is a required field
- DR16 — Documented in this record and in `AGENTS.md`

---

## Forbidden pairs

Tokens that must never combine. Listed with their failing ratios (recomputed on every gate run). Adding to this list is how you say "this combination is broken" without removing the individual tokens.

| Pair | Ratio | Meaning |
|---|---|---|
| _[Layer 2 to populate]_ | | Example: "subtle glass text-primary over photo backdrop" → 2.1:1 → fails AA |

---

## Don't

- Ship a glass surface that only hits AA in one mode
- Rely on color alone to convey state (every status needs text + icon + color)
- Use `focus` (mouse-triggered too) where `focus-visible` would do
- Remove `disabled` from the focus order without an alternative way to explain unavailability
- Use `tabindex > 0` — fix the DOM order instead
- Use `width: Xpx` on a component container — use `max-width` and flex/grid
- Assert a contrast ratio without the computed receipt in `$extensions.nito.a11y`
- Allow a consumer microagent to relax these rules

---

## Open questions

- **OQ1 — Reduced-transparency fallback palette.** _[Layer 2 to decide — what solid surfaces replace glass when `prefers-reduced-transparency: reduce`? Likely a flat version of each glass role]_
- **OQ2 — High-contrast opt-in mode.** _[Layer 2 to decide — a `data-contrast="high"` attribute that drops glass entirely and uses forbidden-safe solid pairs? Ship in v1 or defer?]_
- **OQ3 — Icon-only button accessible name enforcement.** _[Layer 2 — do we lint for missing `aria-label` on icon-only Button, or is that the consumer's responsibility?]_
- **OQ4 — Status without color.** _[Layer 2 — what's the universal icon/text pairing for danger/warning/success/info?]_

---

## Boundary

This record owns the a11y floor, the enforcement rules, and the glass-specific adaptations. Specific keyboard patterns per component live in each component's contract `a11y.keyboard`. Specific focus-ring recipe values live in `tokens/semantic.json → focus.*`. Specific glass contrast values live in `tokens/semantic.json → glass.* → $extensions.nito.a11y`.

**Source alignment:** This record is derived from BELLA's `.microagents/accessibility.md` + WCAG 2.2 AA/AAA + Elisa Castro's focus-ring rules + Ariakit's `data-focus-visible` approach. Full source attribution in `references/Patterns-of-DS-and-References.md § 6`.
