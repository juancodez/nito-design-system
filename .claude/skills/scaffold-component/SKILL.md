---
name: scaffold-component
description: Create a Nito component or change an existing API, contract first. Use when asked to add a component, or a prop, variant or part. Not for building screens.
---

# Create a Nito component

Contract first, code second, proof last. The steps and file rules live in [contracts/components/README.md](../../../contracts/components/README.md); read it now. This page adds the decisions around them.

> **MANDATORY: no contract, no code.** If code and contract disagree, the code is wrong, or the contract changes first with a new version.

> **MANDATORY: do not fill gaps with guesses.** What you are unsure about goes in `meta.needsReview`.

## 1. Is it needed?

Search the [component map](../../../.ai/maps/components.md). Stop and tell the user if:

- an existing component covers it, perhaps with one new prop
- it belongs to one product, like a chat or a timeline ([ADR 017](../../../docs/ADR/017-third-component-wave.md))
- it is an icon ([ADR 005](../../../docs/ADR/005-icons-are-consumer-supplied.md))

A new axis, a new value in the canon or a new kind of behavior is a decision: use `record-decision`.

## 2. Reuse before writing

| Need | Use |
|---|---|
| Floating panel that follows its trigger | `internal/useFloating.ts`, with `useDismiss` |
| Modal with focus trap | `internal/useModal.ts` |
| Trigger passed in by the consumer | `internal/trigger.ts` |
| List filtered by typing | `internal/list.ts` |
| Date field with calendar | `internal/DateField.tsx` |
| Button inside a field | Input's `action`, with `.fieldAction` |
| Link that works with a router | `internal/anchor.tsx` |
| Surface, row, hidden text | `internal/shared.module.css` |
| Status icon, spinner | `internal/StatusGlyph.tsx`, `internal/SpinnerGlyph.tsx` |

Paths are in `packages/react/`. Prefer a native element (`details`, `dialog` semantics, `input type=range`) over your own keyboard code.

## 3. Look

- Metal is an edge. Gold fill only for selected or progress, with `--nito-text-on-gold`.
- Reading text sits on `--nito-glass-plate-strong`. Short labels may sit on `--nito-glass-plate-medium`.
- Spacing is `calc(var(--nito-space-3) * var(--nito-density))`.
- Radius: `--nito-radius-3` with a rim, `--nito-radius-2` inside it.
- A missing value is a token to add in `tokens/*.json`, then `npm run tokens`. Never a raw number.

**Only read when** it applies: metal rims [ADR 012](../../../docs/ADR/012-metallic-rim-via-gradient-under-inset.md), motion [motion.md](../../../docs/design/motion.md), layers [form-and-layering.md](../../../docs/design/form-and-layering.md).

## 4. Prove it

With `npm run storybook` running, first only your component, then everything:

1. `npm run typecheck`, `npm run check:contracts`
2. `npm run check:a11y -- <name>`, `npm run check:layout -- <name>`, `npm run check:contrast -- <name>`
3. `npm run check:behavior -- <Name>` with a test you added for its keys and focus
4. `npm run maps`
5. `npm run check`, then `npm run check:contrast -- --write`

Look at the stories in both themes. If a check fails, fix the component. Change a check only when you can show that it measures the wrong thing.

## Report

The contract's boundary in one sentence, what you reused, check results, and every `needsReview` entry.
