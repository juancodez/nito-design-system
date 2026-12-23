# ADR 016 — A documented rule is checked or corrected

**Status:** Accepted
**Date:** 2026-12-23
**Extends:** ADR 001, 004, 013, 014
**Amends:** form-and-layering DR1, accessibility DR7, DR11, DR12

## Context

We compared Nito with its references (CHIP, BELLA, weave) and with its own records. Several rules existed only in writing. Many named an `audit-tokens` skill as their check, and that skill was never written. Some rules contradicted the shipped components.

## Decisions

1. **Every rule names a check that exists, or says Review.** The `audit-tokens` references are gone.
2. **Text people read is 7:1.** Text on controls, placeholders and status colors is 4.5:1, icons 3:1. ADR 013 left 7:1 open; it is now enforced. Light `--nito-text-dim` moved from `#46464e` to `#43434b` to pass.
3. **Reduced transparency is measured too**, as ADR 004 required.
4. **Shadows are allowed as `--nito-shadow-*` tokens.** The old rule forbade them all while the identity used them.
5. **Touch targets are 44px from a 360px screen up.** Seven 44px days do not fit on 320px, where they shrink. With a mouse the visual size stays.
6. **Controls never exceed their container and fill a FormField.** Outside one they keep `--nito-size-field`.
7. **Panels move sideways to stay on screen.** `useAnchoredPanel` measures once per open. It does not follow scroll. Newer panels do ([ADR 017](./017-third-component-wave.md)).
8. **The apps are checked for staying on the system**, after CHIP's guard.
9. **Contracts and types must agree in both directions**, contracts hold no copied values, and guidance may not send people to a component that does not exist without saying so.
10. **Each component has a `CHANGELOG.md`** whose top entry is the contract's version.

## Consequences

- `npm run check` takes longer: one more contrast pass and one layout pass.
- FormField 0.3.0 changes widths: a control in a wide container is now wide. Limit the FormField to keep it narrow.
- Focus visibility, reduced motion, forced colors and hover contrast are still Review.
