# Nito Design System

The rules for every agent are in [AGENTS.md](../AGENTS.md). Read it first. This file only repeats what goes wrong most often:

- Read `contracts/components/<Name>/<Name>.contract.json` before you use or change a component. Never invent a prop or a value.
- Choose a component in [.ai/maps/components.md](../.ai/maps/components.md). Its last section translates names from other libraries.
- Every color, size and duration is a `var(--nito-*)` token. Never override `--nito-locked-*`.
- Every form control sits in a FormField, or has an `aria-label`. One primary action per view.
- `npm run check` has to pass.
