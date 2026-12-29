# Motion

- **Status:** Current
- **Owns:** when things animate and how — durations, easings, reduced-motion fallback, glass-aware motion behavior
- **Contracts:** every contract with interactive states + `tokens/primitives.tokens.json → motion.*`

---

## Intent

Glass responds to touch. A button press shifts its highlight; a panel opening reveals through a blur transition; a toast enters with a gentle settle. Motion in Nito is **physical** — it simulates light moving across a glass surface, not decorative animation. The signature easing curve (`motion.ease.glass`) adds a slight spring at the end, like glass settling into position.

Motion must never be the sole carrier of information. Users with `prefers-reduced-motion: reduce` get the same system, just without the movement.

---

## Principles

- **DR1 — Motion carries meaning, not decoration.** A transition explains a state change or directs attention. Animation purely for aesthetic reasons is a defect.
- **DR2 — Duration tokens only.** Every `transition-duration` and `animation-duration` reads from the 4-token scale: `instant` (0ms), `fast` (100ms), `default` (200ms), `slow` (400ms). Named one-job durations sit beside it: `panel`, `spin`, `shimmer`, `drift`.
- **DR3 — Feedback within 100ms.** A user interaction (click, keyboard, touch) produces visible feedback within `motion.duration.fast`. Longer delays make the UI feel broken.
- **DR4 — Easing is a named Nito curve.** Five curves: `standard-out` (entrances), `standard-in` (exits), `standard` (symmetric toggle), `glass` (signature spring-settle), `linear` (progress). No custom cubic-beziers in components.
- **DR5 — Reduced motion drops movement, not information.** `prefers-reduced-motion: reduce` collapses all durations to `instant`. A loading spinner still indicates loading (via text + state), just without the spin. A dialog still opens, just instantly.
- **DR6 — Glass highlights follow the press.** On interaction with a glass surface, the inner highlight shifts subtly (position or opacity). Uses `motion.ease.glass` with `motion.duration.fast`. Signature Nito feel.
- **DR7 — Layout animations are rare.** Prefer animating transforms (`translate`, `scale`, `opacity`) over layout properties (`width`, `height`, `top`). Layout animations cost GPU and risk jank. Document any exception.
- **DR8 — Stagger is for lists, not for decoration.** A list of items entering can stagger (20–50ms per item). A page of unrelated components should not stagger.

---

## Checks

| Principle | Target | How to check |
|---|---|---|
| DR2 | every `transition-duration` reads from `motion.duration.*` | `check:contracts` |
| DR4 | every `transition-timing-function` reads from `motion.ease.*` | Review |
| DR5 | `prefers-reduced-motion: reduce` collapses durations | Playwright test |
| DR6 | glass surfaces animate the inner highlight on press | Storybook interaction test |
| DR7 | no `transition` on layout properties (`width`/`height`/`top`/`left`) | ESLint rule |
| DR8 | list stagger uses `motion.duration.fast` + 20–50ms per item | craft-check |

### Review targets

| Check | Target |
|---|---|
| Micro-interaction (hover, focus) | 100ms (`motion.duration.fast`) |
| State transition (open, close) | 200ms (`motion.duration.default`) |
| Glass reveal | 400ms (`motion.duration.slow`) |
| Feedback after input | within 100ms |
| List stagger per item | 20–50ms |
| Reduced-motion duration | 0ms (instant) |

---

## In this system

| Principle | Carried by |
|---|---|
| DR2 | `tokens/primitives.tokens.json → motion.duration.{instant\|fast\|default\|slow}` |
| DR4 | `tokens/primitives.tokens.json → motion.ease.{standard-out\|standard-in\|standard\|glass\|linear}` |
| DR5 | CSS `@media (prefers-reduced-motion: reduce)` wraps components; durations resolve to 0 |
| DR6 | `glass-treatments.md` + each glass component's CSS transitions the inner highlight |
| DR7 | ESLint rule banning `transition: width/height/top/left` |

---

## The Nito curves (reference)

```css
/* Named easings — tune visually, lock in tokens/primitives.tokens.json */
--nito-ease-standard-out: cubic-bezier(0.22, 1, 0.36, 1);
--nito-ease-standard-in:  cubic-bezier(0.64, 0, 0.78, 0);
--nito-ease-standard:     cubic-bezier(0.37, 0, 0.63, 1);
--nito-ease-glass:        cubic-bezier(0.34, 1.56, 0.64, 1);  /* signature */
--nito-ease-linear:       linear;
```

The `glass` curve overshoots slightly past 1.0 before settling — like a glass panel coming to rest. Used for primary enters and panel reveals.

---

## Don't

- Use a custom cubic-bezier inline — pick from the 5 named curves
- Animate `width`, `height`, `top`, `left` (use `transform` instead)
- Set a duration in ms outside the 4-token scale
- Skip the `prefers-reduced-motion` guard
- Rely on motion as the sole signal (always pair with a non-motion state)
- Stagger a page of unrelated components

---

## Open questions

- **OQ1 — Entrance animations on page load.** _[Default: none. Consumer can opt in. Should Nito ship a `nito-fade-in` utility, or leave to framer-motion / consumer choice?]_
- **OQ2 — Gesture-driven motion.** _[Swipe to dismiss, pull to refresh — do these get Nito primitives in v1, or stay out of scope?]_
- **OQ3 — Spring physics for native-feeling interactions.** _[`motion.ease.glass` uses a static cubic-bezier. Could Nito ship a framer-motion-compatible spring config? Tradeoff: adds an optional dep.]_

---

## Boundary

This record owns motion principles + the 5 Nito curves + the 4 duration tokens. Component-specific transition specs live in each contract's `states` section. Reduced-motion a11y rule lives in `accessibility.md` DR9. Glass highlight motion lives in `glass-treatments.md`.
