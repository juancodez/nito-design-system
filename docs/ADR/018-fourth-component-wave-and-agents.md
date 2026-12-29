# ADR 018 — Fourth wave, and Nito for agents

**Status:** Accepted
**Date:** 2026-12-23
**Extends:** ADR 011, 015, 017
**Amends:** ADR 017 "Not built"
**Would be amended by:** [ADR 019](./019-names-agents-guess-and-a-package.md) (proposed) on aliases and on variables that point at each other

## Context

Astryx has 114 component folders and BELLA, CHIP's library, 109. Many are demos, belong to one product, or are one thing under two names. Comparing what is left with our 51 showed 14 parts that any product with forms, files or many commands needs.

We also audited Nito with two outside tools, Lyse and Open Design System Bench. Both said the same: the rules are good, but an agent has to open many files to find them, and there was nothing for agents outside the repository.

## Decisions

1. **14 components**, 65 in total: AlertDialog, AvatarGroup, CommandPalette, DateRangePicker, FileInput, MultiSelect, NumberInput, PasswordInput, SearchField, TimePicker, Timestamp, ToggleButton, Toolbar, Tree. ADR 017 left TimePicker, range and multiple choice out because no product had asked. A complete set has them.
2. **Input takes one button** in `action`. Password, search and later fields share it, and the field's focus ring does not light up for the button.
3. **AlertDialog starts on cancel** and a press outside does nothing. Escape cancels.
4. **DatePicker and DateRangePicker share one calendar**, `internal/DateField.tsx`. A range is only reported when both ends are chosen, in either order.
5. **TimePicker is a Combobox of times**, not three spinning columns. It reads and gives `"14:30"`, in every language.
6. **Tree is a flat list** with levels. Nested items would be read with everything inside them as their name.
7. **What agents read is generated from the contracts**: `.ai/maps/components.md`, `.ai/maps/components.json`, `llms.txt`. The MCP server reads the same files. `check:agents` fails when they are stale.
8. **Names from other libraries are written down** in `contracts/other-names.json`. We do not add aliases to the code: two names for one thing is how systems drift.

## Outside findings we do not follow

- **Gradient tokens in DTCG stop format.** The metal gradients are locked CSS with repeated stops and angles that the format cannot hold.
- **Generated CSS variables that point at each other.** Values are resolved when tokens are built, so that overriding one variable changes only that one. The layers are in the JSON.
- **Contrast warnings on metal, spring easing, the chrome wordmark** (impeccable). The first cannot read gradients; ours is measured on pixels. The other two are the locked identity.
- **`gap` renamed to `spacing`** and similar. Decision 8 covers it.

## Not built

- What belongs to one product, as in ADR 017: chat, map, timeline, board, charts, tour.
- ColorPicker, Rating, Carousel, rich text: no general need, and good ones are products of their own.

## Consequences

- Nothing breaks. Dialogs that ask for confirmation can move to AlertDialog.
- The new components have not been tested with a screen reader.
- A paid benchmark run, where agents build with Nito and are graded, has not been done.
