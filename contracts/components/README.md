# Component contracts

One JSON file per component, written before its code. It says what the component is for, what it accepts and what it paints with. Validated by [`component.schema.json`](../component.schema.json) and compared with the code by `npm run check:contracts`.

## Adding a component

1. **Check it is needed.** Read the `notFor` and `donts` of its neighbours. Another component may already cover it.
2. **Write the contract.** `<Name>/<Name>.contract.json`, version `0.1.0`.
   - `intent.purpose`: one or two sentences. If they also describe another component, the boundary is wrong.
   - `axes`: only names and values from [`prop-canon.json`](../prop-canon.json), sizes without gaps.
   - `anatomy`: every part, in kebab-case. The code renders each as `data-part`.
   - `a11y`: role, focus, hit area, keys.
   - `meta.needsReview`: what you are unsure about. An empty list is a claim.
3. **Build it** in `packages/react/<Name>/` and export it from `packages/react/index.ts`. Look in `packages/react/internal/` first: surface, spinner, hidden text and anchored panels exist.
4. **Write stories** titled `Primitives/<Name>`, one per state that looks different. The browser checks read stories, so what has no story is not checked.
5. **Test the keyboard** in `scripts/behavior-check.mjs` for anything the browser does not give you.
6. **Run** `npm run check`, then `npm run check:contrast -- --write` to record the ratios.

[`docs/quality.md`](../../docs/quality.md) has the rules, [`docs/taste.md`](../../docs/taste.md) the look. [`Badge`](./Badge/Badge.contract.json) is a short example, [`Button`](./Button/Button.contract.json) a full one.

## Versions

Patch: a fix nobody has to react to. Minor: a new prop, value or part. Major: something removed or renamed; before 1.0 that is a minor.
