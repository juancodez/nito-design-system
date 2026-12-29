# ADR 019 — Names agents guess, colors in two layers, and a package to install

**Status:** Proposed. On the branch `ai-readiness-92`, waiting for the owner's yes.
**Date:** 2026-12-29
**Amends:** ADR 018 decision 8 (aliases) and its second "do not follow" (variables that point at each other); ADR 006 on transparent colors

## Context

The free part of Open Design System Bench gave Nito 70.9 of 100. The goal is 92. Part of the distance was missing work: no build, props without a description outside the contract, a changelog without a way to migrate. The rest are two things ADR 018 said no to. Without them the score stops near 86, so this record opens them again and says what each costs.

One fact was not known in ADR 018: `<Button color="danger">` already passed the type check, because `color` is an old HTML attribute. It did nothing. An agent got a neutral button and no error.

## Decisions

1. **A few old names work, as deprecated props.** `color` for `variant` on Button, IconButton, Badge, Notice, StatusDot and Progress; `severity` on Notice; `spacing`, `alignItems` and `justifyContent` on Stack, `spacing` on Grid; `isInvalid` on Input, TextArea, Select and Checkbox. When both are written, Nito's name wins.
2. **There is still one name.** A contract marks the old one with `deprecated`, and the component map, `llms.txt` and the skills never offer it. Editors strike it through.
3. **`npm run codemod -- <folder>` renames them**, and every other prop in `contracts/other-names.json`, when Nito accepts the value. It lists what needs a person: `severity="error"`, `onClose`.
4. **A new alias needs evidence** that agents guess it, and an ADR.
5. **Raw colors are primitives**, `--nito-color-*`. Text, background, glass, bevel and shadow tokens point at them. A semantic token never points at another semantic token, so ADR 018's reason holds: overriding one variable changes only that one. Components may not read `--nito-color-*`; `check:contracts` fails.
6. **Transparent colors are `color-mix()` of a primitive.** Locked gradients stay as they are.
7. **`@nito/react` has a build.** The site publishes it as a tarball, and `registry.json` names it, so `npx shadcn add <site>/r/nito.json` installs it. It installs the package, not copies of the source, so the locked identity stays locked.

## Rejected

- **`Box`, `TextField`, `FormControl` as components.** Those are whole second components, not a word. The codemod and `other-names.json` point to Stack, Input and FormField.
- **Code Connect files without a Figma file.** They would raise the score and connect nothing. Layer 6.

## Consequences

- No color changed: the 194 values were compared before and after, and are equal.
- `color-mix()` needs Chrome 111, Safari 16.2 or Firefox 113. Older browsers lose the glass plates and shadows.
- `useRadioGroup` is no longer exported. It was internal.
- The registry works once the site is deployed. A deploy keeps only the latest tarball, so publishing on npm is still the real answer.
- The score reads files. It does not say whether agents build better with Nito; the paid run does, and it has not been done.
