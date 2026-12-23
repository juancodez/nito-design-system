---
name: nito-ui
description: Build a screen, page or flow from Nito components. Use when asked to make or change UI with Nito, or to replace hand-written UI. Not for a component Nito lacks.
---

# Build UI with Nito

Turns a request into a screen made only of Nito components and tokens.

> **MANDATORY: read the contract of every component before you use it.** What you remember about Nito or about similar libraries is wrong often enough to matter.

> **MANDATORY: Nito has no answer for something? Say so.** Never build a look-alike, restyle a component from outside, or invent a prop.

## Where to look

| You need | Read |
|---|---|
| Which component fits | [component map](../../../.ai/maps/components.md) |
| A name you know from another library | end of the [component map](../../../.ai/maps/components.md) |
| Its props, slots, keys | `contracts/components/<Name>/<Name>.contract.json` |
| A working example | `packages/react/<Name>/<Name>.stories.tsx` |
| A whole page that works | [portal pages](../../../apps/react-sandbox/src/pages/) |
| Rules with their checks | [quality.md](../../../docs/quality.md) |
| How it should look | [taste.md](../../../docs/taste.md) |

**Only read when** the task needs it:

- Screen structure or several surfaces: [visual-hierarchy.md](../../../docs/design/visual-hierarchy.md)
- A product with its own router: `LinkProvider` in [anchor.tsx](../../../packages/react/internal/anchor.tsx)

The `nito` MCP server in `.mcp.json` answers the same questions: `find_component`, `get_contract`, `find_token`.

## Steps

1. **Name the jobs on the screen** in plain words: "choose one of three", "show five invoices", "confirm a deletion".
2. **Match each job to a component** in the map. Read its "Use something else for" line first.
3. **Read those contracts.** Note `guidance.donts` and required slots.
4. **Write it.**
   - Page frame: AppShell and NavList. Headings and text: Heading and Text. Spacing: Stack and Grid, which follow density.
   - Every form control sits in a FormField, or has an `aria-label`.
   - One `hierarchy="primary"` per view, last in its row.
   - Own CSS only for page columns and widths. Everything visible comes from a `--nito-*` token.
   - Cover empty, loading and error, not only the full state.
5. **Check it**: `npm run typecheck`, `npm run check:system`, then `npm run check:portal` or `npm run check:www` for the app you changed. A new page or state also needs a stop in that script.
6. **Look at it** in both themes, at 1440 and 320px. The checks cannot judge taste.

## When something is missing

Write it in [test-site-findings.md](../../../docs/test-site-findings.md) with the case that needed it, use the closest component, and tell the user. If they want it built, that is `scaffold-component`.

## Report

Say which components you used and why where there was a choice, what you could not do with Nito, and which checks ran with what result.
