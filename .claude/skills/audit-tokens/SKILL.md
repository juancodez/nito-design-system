---
name: audit-tokens
description: Find and fix drift from Nito's tokens, contracts and identity. Use when asked to audit Nito, find hardcoded values, or score its AI readiness.
---

# Audit Nito

The scripts find what can be measured. You judge the rest, then fix causes.

> **MANDATORY: never silence a check to make it pass.** No exceptions added, no thresholds lowered.

> **MANDATORY: report what you ran.** A check that did not run is "not checked", not "passed".

## 1. Run

| Question | Command | Needs |
|---|---|---|
| Raw values, unknown tokens, locked overrides, contract against code | `npm run check:contracts` | nothing |
| Apps using their own copies of Nito parts | `npm run check:system` | nothing |
| Generated CSS or map edited or stale | `npm run check:tokens`, `npm run check:agents` | nothing |
| Contrast on real pixels | `npm run check:contrast`, `npm run check:contrast:reduced` | Storybook |
| WCAG rules | `npm run check:a11y` | Storybook |
| Touch size, overflow | `npm run check:layout` | Storybook |

Storybook: `npm run storybook`. Run at most two browser checks at once. More make them time out, and that looks like a defect.

### Outside audits

Two tools score the whole system. Both run locally and are free this way.

- **Lyse** gives a health score. It reads every file it finds, and `references/` makes it time out, so run it on a copy of the tracked files, from that folder: `LYSE_LLM=0 npx @lyse-labs/lyse audit --no-llm --static-only`
- **Open Design System Bench** gives an AI-readiness score. In a clone of `christophhdesign/open-design-system-bench`, add Nito to `systems.config.json`, then `npx tsx src/cli.ts extract` and `npx tsx src/cli.ts audit --verbose`. Its `run` command starts paid agents: ask first.

A score is a hint, not a goal. Check each finding against the contracts before you act, and say which ones do not apply and why.

## 2. Read what no script checks

In the files in question, against [quality.md](../../../docs/quality.md) rows marked Review and [taste.md](../../../docs/taste.md):

- more than one primary action in a view
- gold used for decoration
- lowered opacity instead of `--nito-text-dim`
- a status shown by color without a word
- glass inside glass of the same kind
- focus hidden, or no change under reduced motion or forced colors

## 3. Rank

| Level | Meaning |
|---|---|
| High | Breaks the identity (`--nito-locked-*`) or shuts someone out (contrast, keyboard, focus) |
| Medium | Breaks a contract or bypasses a token, so density or themes stop working there |
| Low | Works, but reads as a different system |

## 4. Fix

Asked only for an audit? Stop at the report. Otherwise fix high first, at the cause: a value that no token covers may be a missing token, and ten equal overrides are a missing prop. Rerun the check that found it.

## Report

One line per finding: level, `file:line`, what is wrong, the token or component to use. Then the checks with their counts, and what was not checked.
