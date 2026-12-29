# Consistency

- **Status:** Current
- **Owns:** what makes Nito read as one system — repetition, pattern, similarity, unity, shared axes, canonical values
- **Contracts:** every contract via `contracts/prop-canon.json` + per-component schemas

---

## Intent

Consistency is what makes 65 different components feel like one system. The glass identity plus the metallic voice plus the Outfit typography plus a shared vocabulary of axes (`size`, `hierarchy`, `variant`) make a Nito Button and a Nito Dialog obviously siblings — even though they do very different jobs. The **shared vocabulary lives in `contracts/prop-canon.json`**; this record is its prose counterpart and audit guide.

---

## Principles

- **DR1 — One spelling, one meaning.** Every concept has exactly one canonical name across every component. `neutral` is never also called `default` or `base`. `danger` is never also called `error`, `critical`, or `red`. The glossary in `prop-canon.json` is the enforcer.
- **DR2 — Shared axes have shared values.** A `size="m"` on Button is the same concept as `size="m"` on Badge. The size axis lives in the canon; no component invents its own scale.
- **DR3 — Component axes are a contiguous subset of the canon.** A component that offers `size="xs" | "s" | "m"` is fine. A component that offers `"xs" | "l"` (skipping the middle) is a defect — pick contiguous.
- **DR4 — Variation serves meaning, not decoration.** Every variant / state / modifier on a component must answer "why does this exist?" with a semantic answer. "Because it looks nice" means the variant should be removed.
- **DR5 — Identity does not vary per component.** The glass recipes, metallic edges, and typography are one system-wide decision. A component never invents its own glass tint or metal.
- **DR6 — Boolean props use bare adjectives.** `disabled`, `loading`, `fullWidth` — never `isDisabled` / `hasLoading` / `showFullWidth`. The prop reads as a predicate at the call site.
- **DR7 — camelCase props, kebab-case values.** `<Dialog placement="top-start">` not `<Dialog Placement="topStart">`. Document the convention once in `prop-canon.json`.
- **DR8 — A divergence is tracked, not silent.** If a component truly needs a value outside the canon (e.g. `Toast` ships an orientation value no other component uses), record it in `prop-canon.json.dispositions` with a reason (`accepted` / `review` / `fix` / `legacy`). A divergence with no disposition reports as `unreviewed` — which is what prevents silent drift.
- **DR9 — The canon is a document that evolves.** Add a new value via ADR, not via a silent edit. The `_starter` note in `prop-canon.json` reminds the next author.

---

## Checks

| Principle | Target | How to check |
|---|---|---|
| DR1 | every value in a component contract appears in `prop-canon.json.glossary` | `check:contracts` |
| DR2 | shared axes resolve against `prop-canon.json.axes` | contract linter |
| DR3 | component axis values are contiguous within the canon's ordered scale | contract linter |
| DR5 | no component contract redefines `glass.*`, `metallic.*`, or `font.*` | audit |
| DR6 | boolean props don't start with `is`, `has`, `show` | `check:contracts` |
| DR7 | prop names are camelCase, values are kebab-case | contract lint |
| DR8 | every divergence from the canon has a disposition entry | drift report |

### Review targets

| Check | Target |
|---|---|
| Shared axes | size, hierarchy, variant, glass, elevation, orientation, placement, status |
| Canonical values per axis | per `prop-canon.json` |
| Boolean naming | bare adjective |
| Prop case | camelCase |
| Value case | kebab-case |
| Divergence policy | tracked in `dispositions`, never silent |

---

## In this system

| Principle | Carried by |
|---|---|
| DR1, DR2, DR7, DR9 | `contracts/prop-canon.json` |
| DR3 | contract linter runs against the ordered scales in prop-canon |
| DR5 | each component contract's `tokens.policy.allowed` whitelist excludes glass/metallic locks |
| DR6 | ESLint config bans `is*`/`has*`/`show*` boolean props |
| DR8 | `scripts/prop-map.mjs` generates `.ai/maps/prop-map.{json,md}` — any component value not in the canon or dispositions reports as `unreviewed` |

---

## Don't

- Introduce `primary`, `main`, `default` as three names for the same concept across three components
- Let one component invent a value outside the canon without adding a disposition
- Use `isDisabled` or `hasError` boolean naming
- Use PascalCase or snake_case for props or values
- Redefine `glass.*` or `metallic.*` tokens inside a component
- Edit `prop-canon.json` silently — add new values via ADR

---

## Open questions

- **OQ1 — When does a divergence promote to the canon?** _[A value that 3+ components need probably belongs in the canon. The exact threshold needs a convention — ADR when the first real case appears.]_
- **OQ2 — Drift report in CI — gate or report?** _[Per AGENTS.md's "never gate on day one" rule: start as report. Promote to gate once the baseline is clean.]_
- **OQ3 — Alias support for deprecated names.** Proposed in [ADR 019](../ADR/019-names-agents-guess-and-a-package.md): a few props from other libraries work as `@deprecated`, without a console warning, and a codemod renames them. Deprecated values such as `error` are still not accepted.

---

## Boundary

This record owns the shared vocabulary rules + divergence tracking. The actual axis values + glossary live in `contracts/prop-canon.json`. Component-specific axes live in each component's contract. The ADR process for adding canon values lives in `../ADR/` and `AGENTS.md`.
