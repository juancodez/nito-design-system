# ADR 012 — Metallic rim via gradient-under-inset technique

- **Status:** Accepted
- **Date:** 2026-12-20
- **Deciders:** Juan Gomez-Vara
- **Layer:** 4 (Code implementation of the identity locked by ADR 009)
- **Refines:** ADR 009 (Metallic architecture) — this ADR says *how* the metallic is painted in CSS, ADR 009 says *what* it is

---

## Context

ADR 009 locked the metallic identity: Chrome + Gold, each with gradient stops × modes, edge thickness scales with glass role. It did NOT specify how to render it in CSS.

The naïve implementation (what Button v0.1.0 shipped) was:

```css
.root {
  border: 1.5px solid #c9a65a;  /* gold */
}
```

A flat border, single color. When rendered against the glass plate, the first visual audit revealed three failures:

1. **Reads as "warm brown"** not gold. A single hex cannot carry metallic character — real metals catch light differently along their length.
2. **Chrome nearly invisible** against dark glass. A single silver hex has nothing to differentiate from the plate it sits on.
3. **No "material" feel.** The eye reads a flat colored line, not a surface with its own light behavior.

The reference that solved it: 21st.dev / beui.dev's `MetallicButton` (shared by Juan 2026-12-20). The technique:

- Metallic gradient fills the WHOLE element background.
- A child element at `inset: 2px` covers the gradient everywhere except the outer ring.
- What's left visible of the gradient IS the "border" — only it's not a border at all, it's a sliver of a 9-stop gradient.

This works because a 9-stop gradient alternating black → mid-tone → white reads as metallic to the eye. One hex cannot. Nine can.

## Decision

**The metallic rim on every Nito surface is painted as a 9-stop linear gradient on the element's background, covered by an inset plate that leaves `--nito-locked-edge-*` of the gradient visible as the rim.**

### Anatomy (CSS layering, z-index ascending)

```
┌─ root bg (z=auto) ────────────────────────────┐
│ background: 9-stop gradient                   │
│ animated: background-position drift, 8s loop  │
│                                               │
│  ┌─ ::before (z=0) ──────────────────────┐    │
│  │ position: absolute                    │    │
│  │ inset: var(--nito-locked-edge-medium) │    │
│  │ background: glass plate (semi-trans)  │    │
│  │ backdrop-filter: blur()               │    │
│  │ box-shadow: inset bevel (top + bottom)│    │
│  └───────────────────────────────────────┘    │
│                                               │
│  ┌─ ::after (z=1) ───────────────────────┐    │
│  │ shimmer streak, hidden at rest        │    │
│  │ slides translateX(-140% → 260%) hover │    │
│  │ mix-blend-mode: screen                │    │
│  └───────────────────────────────────────┘    │
│                                               │
│  <content z=2> label + icons</content>        │
└───────────────────────────────────────────────┘
```

### The gradients

Both metals use 9 stops at [0%, 14%, 26%, 38%, 50%, 64%, 75%, 87%, 100%] on a 105° axis:

**Gold (`--nito-locked-metal-gold-gradient`)**:
`#2a1d05 → #7c5f1e → #f4dc9a → #6a4f14 → #1a1204 → #b4883a → #fbe6a8 → #4a3410 → #2a1d05`

**Chrome (`--nito-locked-metal-chrome-gradient`)**:
`#111 → #737373 → #fafafa → #525252 → #0a0a0a → #a3a3a3 → #ffffff → #404040 → #111`

Both include pure-black and pure-white anchors — that's the key to "metallic" over "colored."

### The drift animation

The gradient is sized `220% 100%` and its `background-position` animates from `0% 50%` to `100% 50%` and back over 8 seconds (`ease-in-out`). The eye reads this as the metal catching light differently as the viewer "moves."

Always-on. Pauses under `prefers-reduced-motion`.

### The shimmer

A `::after` pseudo-element sized `40%` wide, skewed `-18°`, at `opacity: 0`, translated `-140%` at rest. On `:hover:not(:disabled)`, transitions to `translateX(260%)` with `opacity: 1` over `--nito-motion-shimmer` (2.4s). `mix-blend-mode: screen` makes it read as a reflection, not an overlay.

Never fires on disabled or loading.

### Why no external animation library

The reference used `motion/react` (Framer Motion). We use CSS keyframes + transitions.

Reasons:
- Framer Motion is ~30 kB gzipped; our effect is 2 keyframes + 1 transition.
- CSS animations are GPU-accelerated and don't block the main thread.
- No runtime dependency added to the design system for a purely visual effect.
- When we need physics-driven motion (spring, gestures), we'll add Framer Motion then, in a dedicated ADR, and only for the components that need it.

### Reduced-transparency fallback

Per ADR 004, identity is preserved. The ::before loses `backdrop-filter` and bumps the plate opacity from 0.78 to 0.94. The metallic rim stays. The drift stays (it's not a transparency effect).

### Disabled state

- `animation: none` on root (no drift)
- `background` swaps to a flat desaturated `linear-gradient(105deg, #2a2a30 0%, #44444a 50%, #2a2a30 100%)` — still a gradient so the rim doesn't suddenly become a flat border, but dead and matte
- `::after` hidden entirely
- No lift, no shimmer

## Consequences

### Positive

- The identity is now visibly metallic — in screenshots, over image backdrops, under the default drift. First real "Nito voice" moment.
- The technique is reusable: IconButton, Tag, Badge, Card can all use the same ::before/::after recipe by consuming the same gradient tokens.
- Zero runtime cost. No JS dependency added.
- The contract's `anatomy.root.paints.background` reference moves from a single flat color var to `var(--nito-locked-metal-<metal>-gradient)` — the contract's abstraction holds, consumers see no change.

### Negative

- CSS module files are longer (Button.module.css grew from ~130 to ~210 lines). Acceptable — the extra 80 lines ARE the identity.
- `backdrop-filter` has varying support quality. On Safari + Chrome it's fine; Firefox had partial support until 2024, now fine. Still, graceful fallback (plate opacity alone) is already there — if backdrop-filter is unsupported, the plate still covers the gradient.
- The always-on drift can be visually noisy with many buttons on one page. Mitigation: `prefers-reduced-motion` honored; also, consumers using many buttons can set `--nito-motion-drift: 0s` to stop the animation globally (CSS ergonomic override per ADR 010).

### Neutral

- Future upgrade path: swap the keyframe drift for a WebGL-shader-driven metallic if Nito ever needs to feel truly reflective. For now, CSS is enough.

## Contract

| Artifact | Path |
|---|---|
| Reference inspiration | 21st.dev / beui.dev `MetallicButton` (`starc007/button-metallic`) |
| Token values | `tokens/semantic.tokens.json` → generated `tokens/variables.css` — `--nito-locked-metal-{gold,chrome}-gradient`, `--nito-glass-plate-*`, `--nito-bevel-*` |
| Technique implementation | `packages/react/Button/Button.module.css` — the first component to use it |
| Visual-regression basis | `apps/storybook/screenshots/*.png` captured 2026-12-20 after this ADR |
| Supersedes | Button v0.2.0's flat `border-color: var(--nito-locked-metal-*)` approach |
