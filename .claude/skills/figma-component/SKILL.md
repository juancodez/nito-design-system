---
name: figma-component
description: Draw a Nito component in Figma as a component set, from its contract. Use when asked to create or update a Nito component in Figma, or to compare Figma with a contract.
---

# Draw a component in Figma from its contract

Contract in, component set out. The contract is right: if Figma differs, Figma changes.

**Status:** written from the contracts and from weave's `ds-figma-component`. Not yet run against a Nito file, because there is none (Layer 6). The first run should correct this page.

> **MANDATORY: write only in the file the user named.** Check its key before every write. No file named? Ask, and stop.

> **MANDATORY: no variable, no value.** A token without a Figma variable stays unbound and goes in the report. Never type its color or number by hand.

## 1. Before drawing

1. Read `contracts/components/<Name>/<Name>.contract.json`: `axes`, `props`, `slots`, `states`, `anatomy`, `meta.needsReview`. Do not read the React code.
2. Load the Figma tool's own skill first if there is one (`figma-use`).
3. List the file's variables. The token `--nito-space-3` is the variable `space/3`: one name, two spellings. **No Nito variables in the file? Stop.** They come from `tokens/*.json` and are their own task.
4. Search for an existing set with this name. Update it; never make a second one.

Show the plan before you write: axes, number of variants, parts, and tokens with no variable.

## 2. Translate

| Contract | Figma |
|---|---|
| `axes` | Variant properties, same names, values and default |
| `props` of type boolean that show or hide a part | Boolean property |
| `slots` that take text | Text property |
| `slots` that take an icon | Instance swap |
| `states` | Not a variant. Draw them as examples beside the set |
| `anatomy` | Nested layers, each named after its `part` |
| `paints` | Bound variables. `calc(... * var(--nito-density))` binds the space token |

More than about 50 variants: draw the axes that change the shape, tell the user which you left out, and let them decide.

## 3. What Figma cannot hold

- **Glass** is a background blur with a translucent fill. Blur accepts a variable, `saturate()` does not exist.
- **Metal rims** are gradients with repeated stops ([ADR 012](../../../docs/ADR/012-metallic-rim-via-gradient-under-inset.md)). Use a shared style if the file has one. If not, leave the rim out and report it: a hand-made gradient is a second identity.
- **Density, focus order, keys, motion** live in the contract only.

## 4. Draw

One variant first. Take a screenshot, compare it with Storybook, and only then make the others, in small calls. If a call fails halfway, look at what exists before you repeat it.

## 5. Prove it

1. Place an instance and set every value of every property.
2. Put a long text in it. It must grow or wrap, not overflow.
3. Switch the light and dark modes. A set that does not change is bound to the wrong layer.
4. Read the bindings back. A value that looks right may still be a fixed number.
5. Take a screenshot.

## Report

Link to the set, properties tested, tokens with no variable, what Figma could not hold, and what you did not check. Record the file key and set id in the contract's `figma` block only after step 5 passed.
