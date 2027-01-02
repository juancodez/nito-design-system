# Component contracts

One JSON file per component, written before its code. It says what the component is for, what it accepts and what it paints with. Validated by [`component.schema.json`](../component.schema.json) and compared with the code by `npm run check:contracts`.

## Adding a component

1. **Check it is needed.** Read the `notFor` and `donts` of its neighbours. Another component may already cover it.
2. **Write the contract.** `<Name>/<Name>.contract.json`, version `0.1.0`.
   - `intent.purpose`: one or two sentences. If they also describe another component, the boundary is wrong.
   - `intent.keywords`: what people type when they look for this.
   - `composition`: what it may not sit in, whether it needs a name, how many items it takes. Only rules that are written in the guidance too.
   - `axes`: only names and values from [`prop-canon.json`](../prop-canon.json), sizes without gaps.
   - `anatomy`: every part, in kebab-case. The code renders each as `data-part`.
   - `a11y`: role, focus, hit area, keys.
   - Paints and bindings name tokens. A copied number goes stale.
   - Guidance may name a component that does not exist only with "(not built yet)" beside it.
   - `meta.needsReview`: what you are unsure about. An empty list is a claim.
3. **Start `CHANGELOG.md`** beside it. The top entry is always the version in the contract.
4. **Build it** in `packages/react/<Name>/` and export it from `packages/react/index.ts`. Look in `packages/react/internal/` first: surface, spinner, hidden text, anchored panels, filtered lists and the calendar field exist.
5. **Write stories** titled `Primitives/<Name>`, one per state that looks different. The browser checks read stories, so what has no story is not checked.
6. **Test the keyboard** in `scripts/behavior-check.mjs` for anything the browser does not give you.
7. **Run** `npm run maps`, which updates what agents read. If other libraries call it something else, add that to [`other-names.json`](../other-names.json) first.
8. **Run** `npm run check`, then `npm run check:contrast -- --write` to record the ratios.

[`docs/quality.md`](../../docs/quality.md) has the rules, [`docs/taste.md`](../../docs/taste.md) the look. [`Badge`](./Badge/Badge.contract.json) is a short example, [`Button`](./Button/Button.contract.json) a full one.

## Props you don't list

`id`, `name`, `value`, `className` and `aria-*` work on every component where they make sense, and native HTML attributes pass through. Every other prop in the code has to be in the contract, and the other way round. `check:contracts` compares both.

## Versions

Patch: a fix nobody has to react to. Minor: a new prop, value or part. Major: something removed or renamed; before 1.0 that is a minor.
