---
name: nito-ui
description: Build a screen, page or flow from Nito components. Use when asked to make or change UI with Nito, or to replace hand-written UI. Not for a component Nito lacks.
---

# Build UI with Nito

Turns a request into a screen made only of Nito components and tokens.

```tsx
import { Button, FormField, Input, Stack } from "@nito/react";
```

> **MANDATORY: look up every component before you use it**, in [components.md](./references/components.md). What you remember about Nito or about similar libraries is wrong often enough to matter.

> **MANDATORY: Nito has no answer for something? Say so.** Never build a look-alike, restyle a component from outside, or invent a prop.

## Is Nito there?

Open `tsconfig.json` and look for `@nito/react` under `paths`. Then look in the Vite config under `alias`, and last in `package.json`.

> **`package.json` alone proves nothing.** Nito is usually used from source through an alias, so it is missing there and in `node_modules`, and still works.

- **In any of them: it works. Import from it**, even if the project also has Tailwind or another library. Never copy its look by hand, and never write your own `--nito-*` values.
- **In none:** say so, and offer the steps in [setup.md](./references/setup.md). Do not build a replacement.

## Where to look

These travel with this skill:

| You need | Read |
|---|---|
| Which component fits, and its exact types | [components.md](./references/components.md) |
| A name you know from another library | end of [components.md](./references/components.md) |
| A whole screen that works | [example.tsx](./references/example.tsx) |

These exist only in the Nito repository. Elsewhere, skip them:

| You need | Read |
|---|---|
| Slots, keys, do and don't | `contracts/components/<Name>/<Name>.contract.json` |
| A working example | `packages/react/<Name>/<Name>.stories.tsx` |
| A whole page that works | [portal pages](../../../apps/react-sandbox/src/pages/) |
| Rules with their checks | [quality.md](../../../docs/quality.md) |
| How it should look | [taste.md](../../../docs/taste.md) |

**Only read when** the task needs it:

- Screen structure or several surfaces: [visual-hierarchy.md](../../../docs/design/visual-hierarchy.md)
- A product with its own router: `LinkProvider` in [anchor.tsx](../../../packages/react/internal/anchor.tsx)

The `nito` MCP server in `.mcp.json` answers the same questions: `find_component`, `get_contract`, `find_token`, and `check_screen` for a screen as JSON.

## Steps

1. **Name the jobs on the screen** in plain words: "choose one of three", "show five invoices", "confirm a deletion".
2. **Match each job to a component** in components.md. Read its "Use something else for" line first.
3. **Read their types there.** In the Nito repository read their contracts too, and note `guidance.donts`.
4. **Write it.**
   - Page frame: AppShell and NavList. Headings and text: Heading and Text. Spacing: Stack and Grid, which follow density.
   - Every form control sits in a FormField, or has an `aria-label`.
   - One `hierarchy="primary"` per view, last in its row.
   - Own CSS only for page columns and widths, and those have tokens too. No `480px`, no `2rem`:

```tsx
<main style={{ maxInlineSize: "var(--nito-size-container-l)", marginInline: "auto", padding: "calc(var(--nito-space-6) * var(--nito-density))" }}>
```

   - Cover empty, loading and error, not only the full state.
5. **Check it.** In another project: its type check, `npm run check:system -- <your src folder>` from the Nito repository if you have it, and no hand-written button, field, dialog or color is left. In the Nito repository: `npm run typecheck`, `npm run check:system`, then `npm run check:portal` or `npm run check:www` for the app you changed. A new page or state also needs a stop in that script.
6. **Look at it** in both themes, at 1440 and 320px. The checks cannot judge taste.

## When something is missing

Use the closest component and tell the user. In the Nito repository, also write it in [test-site-findings.md](../../../docs/test-site-findings.md) with the case that needed it. If they want it built, that is `scaffold-component`. To check a finished screen, use `review-ui`.

## Report

Say which components you used and why where there was a choice, what you could not do with Nito, and which checks ran with what result.
