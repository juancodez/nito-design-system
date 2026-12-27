---
name: review-ui
description: Review a screen, diff or app built with Nito against its contracts, quality and taste. Use when asked to check, critique or approve UI made with Nito. Not for Nito's own components.
---

# Review UI built with Nito

Answers one question: would someone who knows Nito accept this screen?

> **MANDATORY: every finding names a rule and a line.** No rule in a contract, quality.md or taste.md? Then it is an opinion: leave it out, or mark it as one.

> **MANDATORY: look at the screen, not only the code.** Could not open it? Say "not seen".

## 1. Set the scope

A diff, a page or an app. Read what the screen is for: the review judges whether that works, then how it looks. Fix nothing unless asked.

## 2. Run what is measured

In this repository: `npm run typecheck`, `npm run check:system`, and `npm run check:portal` or `npm run check:www` for the app in question. In another project: its type check, and a search for native controls, colors, `px` and `--nito-locked-*`.

Do not repeat by hand what a check already covers.

## 3. Read the code against the contracts

For each component used, read its entry in the [component map](../../../.ai/maps/components.md) and `guidance.donts` in its contract.

- **Right part?** Its job matches the purpose. Classic mix-ups: Switch with a save button (Checkbox), Dialog for a yes or no (AlertDialog), Button that changes the address (Link), Toast for something that must stay readable (Notice).
- **Own copy?** Something handmade that Nito has, or a component restyled from outside.
- **Named?** Every control has a FormField, a visible label or an `aria-label`.
- **All states?** Empty, loading, error, long text.

## 4. Look at it

Both themes, at 1440 and 320px, then once with the keyboard only.

| Look for | Rule |
|---|---|
| More than one gold action | [quality.md, Composition](../../../docs/quality.md) |
| Primary not last in its row | same |
| Gold or metal as decoration, glass inside the same glass | [taste.md](../../../docs/taste.md) |
| A state shown by color alone | quality.md, Accessibility |
| Focus lost or hidden | quality.md, Accessibility |
| Button text that does not say what happens | taste.md, Words |

## 5. Rank

| Level | Meaning |
|---|---|
| Blocks | Someone cannot finish the task, or the identity is broken |
| Should change | Breaks a contract or a rule, but works |
| Opinion | No rule behind it |

## Report

The verdict in one sentence: accept, accept with changes, or not yet. Then one line per finding: level, `file:line`, the rule, what to use instead. Then what was measured, seen and not seen. Say what works only if it is worth copying.

A finding that three screens share is a gap in Nito: write it in [test-site-findings.md](../../../docs/test-site-findings.md).
