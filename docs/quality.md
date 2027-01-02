# Quality — constraints to follow when generating Nito UI

Testable rules, each with the check that enforces it. "Review" means a person has to look. Visual judgment lives in [taste.md](./taste.md).

## Before writing

1. Read `contracts/components/<Name>/<Name>.contract.json`. Outside the Nito repository, read the types in the component map (`components.md`) instead. Use only the axes, values and props it lists. If there is no contract, stop and ask.
2. Read `guidance.donts`. If your case is there, use the component it names.

## Values

| Rule | Enforced by |
|---|---|
| Colors only as `var(--nito-*)`. No hex, `rgb()` or `hsl()` in component CSS | `check:contracts` |
| No raw `px`, `rem` or `ms`. Exceptions: 1px hairlines, media queries | `check:contracts` |
| Padding, margin and gap are `calc(var(--nito-space-N) * var(--nito-density))` | `check:contracts` |
| z-index only as `var(--nito-z-*)`; 0–9 may order parts inside one component | `check:contracts` |
| Never set a `--nito-locked-*` variable. If you need a different glass, don't use Nito | `check:contracts`, `check:system` |
| Never edit `tokens/variables.css`. Edit the JSON, run `npm run tokens` | `check:tokens` |
| No shadow that is not `var(--nito-shadow-*)` | Review |

## Accessibility

| Rule | Enforced by |
|---|---|
| Text people read 7:1. Text on controls, placeholders and status colors 4.5:1. Icons 3:1. Worst rendered pixel, both themes | `check:contrast` |
| The same with reduced transparency | `check:contrast:reduced` |
| No WCAG 2.2 A or AA violation, at rest and with popups open | `check:a11y` |
| Every keyboard behavior in the contract has a test | `check:behavior` + review |
| Focus is always visible, from `--nito-focus-*` | Review |
| Touch targets 44px from a 360px screen up | `check:layout` |
| Nothing scrolls sideways at 1440, 1024, 768 or 320px, and wider text spacing clips nothing | `check:layout`, `check:www`, `check:portal` |
| Color never carries meaning alone: a word or an icon says it too | Review |
| Under `prefers-reduced-motion` nothing travels, and the state is still clear | Review |
| Under `forced-colors` every control keeps an outline | Review |

## Building with Nito

`check:system` reads both apps in `apps/`, and any other project: `npm run check:system -- ../my-app/src`. `check:agents` fails when the component map, the manifest or `llms.txt` is older than the contracts, when a skill names something that does not exist, or when the MCP server gives a wrong answer.

- No native `<button>`, `<input>`, `<select>`, `<textarea>`, `<table>` or `<dialog>`: Nito has them.
- No colors, pixels, durations or z-index of your own, in CSS or in a `style`. Page columns and measures may use `rem`.
- Never restyle a component through its `data-part`. If it lacks something, write it in [test-site-findings.md](./test-site-findings.md).

## Composition

The rules are data in each contract, under `composition`. `check:system` applies them to code, and reports only what it can be sure of.

| Rule | Enforced by |
|---|---|
| At most one `hierarchy="primary"` per view, counting Button and Link together. A Dialog, Drawer, Popover or tab panel is a view of its own | `check:system` |
| Every form control sits in a FormField or has an `aria-label` | `check:system` |
| No Card inside a Card, no Dialog inside a Dialog, no Radio outside a RadioGroup | `check:system` |
| Select holds 2 to 19 options, RadioGroup at least 2, FormField one control | `check:system` |
| Changes the address: Link. Does something: Button | Review |
| Actions run tertiary, secondary, primary, with primary last | Review |
| Three levels of glass at most | Review |

A page that breaks a rule on purpose, such as a catalogue, says why in front of the element: `{/* nito-allow: shows every look */}`.

## A screen as JSON

`packages/screen` is a prototype ([ADR 020](./ADR/020-screens-checked-before-they-render.md)). `check:screen` tests what it refuses. The MCP tool `check_screen` gives agents the same answer.

## Done means

`npm run check` passes with Storybook running, and `npm run check:contrast -- --write` has recorded the ratios.
