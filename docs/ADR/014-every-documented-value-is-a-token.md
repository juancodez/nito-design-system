# ADR 014 — Every documented value is a token, and shipped values win over drafts

**Status:** Accepted
**Date:** 2026-12-23

## Context

The design records described scales the token files did not carry: 11 spacing steps (6 shipped), 7 radii (4, with different numbers), heading and display type, line heights, z-index levels, easing curves, density. Component CSS filled the gaps with raw pixels, and the contract check only looked at padding, margin, font size and radius, so it passed.

## Decisions

1. **All documented scales are tokens**, plus groups the records had not named: `size` (controls, checkbox boxes, switch tracks, avatars, containers) and `layout` (page gutter, group gap, section gap, text measure).
2. **Density ships as ADR 010 wrote it.** Component CSS multiplies every `space.*` in padding, margin and gap by `var(--nito-density)`. `data-density="compact | default | spacious"` sets it on any element. Touch targets, sizes, glass and type do not read it.
3. **Radius follows its record**: `radius.1` moves from 6px to 4px.
4. **Type keeps the shipped 16px body.** The draft table started at 14px, with 12.3px small text. Headings and display are the same 1.25 ratio applied to 16px. `body-lg` (18px) and `label` (13px) stay as steps for interface text between the ratio's steps.
5. **Blur keeps the shipped 8 / 10 / 16px**, not the proposed 8 / 16 / 32px. Contrast was measured on these.
6. **`fast` is 100ms** (motion.md DR3). `panel`, `spin`, `shimmer` and `drift` stay as named durations for one job each.
7. **Calendar days are 44px**, Nito's own target. Screens under about 350px shrink them, never below 24px.
8. **The gate is strict.** `check:contracts` fails on any raw `px`, `rem` or `ms` in component CSS except 1px hairlines and media queries, on raw z-index, and on spacing that ignores density.

## Consequences

- Component CSS is wordier: `calc(var(--nito-space-3) * var(--nito-density))`. In return density works on any subtree, which a precomputed token on `:root` cannot do.
- Fluid page spacing exists as three `layout` tokens. Component spacing stays step-based.
