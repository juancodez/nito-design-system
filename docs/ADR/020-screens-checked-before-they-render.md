# ADR 020 — Composition is data, and a screen is checked before it renders

**Status:** Proposed
**Date:** 2027-01-02
**Extends:** ADR 016, 018, 019

## Context

We compared Nito with a public case study on [AI-native design systems](https://www.demi107.net/case-ai-design-system.html) and built its example screen. Ten deliberate mistakes went through our static checks, and five got past: a card inside a card, two primary actions, a field without a name, a Select with one option, and a raw size in a `style`. Each of these rules was written down, in sentences. Nothing read them.

The case also asks a question Nito had no answer to: what if a model writes the screen and nobody looks at it first?

## Decisions

1. **Composition rules are data in the contract**, under `composition`: `notInside`, `onlyInside`, `needsName`, `onePerView`, `ownView`, `limits`. Only rules that our guidance already stated became data.
2. **One file applies them**, `packages/screen/check.mjs`, without dependencies. Code, JSON screens and the MCP server use the same one.
3. **In code, only certain mistakes are reported.** A branch, a spread or a component of the product ends the claim. A check that cries wolf gets switched off.
4. **`check:system` takes any folder**, so a project that uses Nito can run it.
5. **A screen can be JSON.** Its components and props come from `rules.json`, which `npm run maps` writes from the contracts and the code. There is no place for a style, a class or HTML.
6. **A screen names data and actions; the product owns them.** It lists the fields a person may see. A field that is not listed is refused, even when the row holds it.
7. **A refused screen shows nothing of itself**, only the reasons, each with a fix a model can act on.

## Rejected

- **Adapters for Figma and native apps.** There is no Figma file and no second platform to prove them on.
- **A theme generator.** The look is locked (ADR 001).
- **Fixing a bad screen silently.** The reasons are worth more to the model and to us.

## Consequences

- It is a prototype: not exported from `@nito/react`, one example, and no model has written a screen for it in a product.
- Not every component fits in JSON yet. Tabs, and props that take a `Date`, do not.
- The product must still check permissions on its server. This check decides what is shown, not what is sent to the browser.
- Enforced by: `check:screen`, `check:system`, `check:contracts` for the contract side.
