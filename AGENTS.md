# AGENTS.md — Nito Design System

> **Nito gives you a signature liquid-glass identity you can't accidentally break, with edges and density you can tune without leaving the system.**

Guidance for coding agents (Claude Code, Cursor, etc.) working in this repository. This is the single source — the root [`CLAUDE.md`](./CLAUDE.md) only imports it, so every agent reads the same file.

**Status:** v0 — Layers 1–5 complete for 65 components. Layers 6–7 pending.

---

## First rule: modular context, loaded on demand

Pull the right context at the right time — not everything up front. Every piece of this system's documentation is a **module**: each ADR, each design record, each component contract, each skill. Load a module only when the task actually needs the decision or detail it holds.

**In particular, do not read all the ADRs at startup** — read the one that governs the surface you are about to touch.

This is deliberate progressive disclosure. The entry map stays small; you descend into a module only when you are in its territory.

---

## Using Nito in another project

Everything comes from one import. Look the types up in [`.ai/maps/components.md`](./.ai/maps/components.md), never guess them.

```tsx
import { Button, FormField, Input } from "@nito/react";
```

Look for `@nito/react` in the `paths` of `tsconfig.json`, in the Vite `alias` and in `package.json`. In any one of them, it works: import it, and do not rebuild its look by hand. It is often missing from `package.json`, which means nothing. The rest of this file is about working on Nito itself, and most paths in it exist only in this repository. The [`nito-ui` skill](./.claude/skills/nito-ui/SKILL.md) carries what another project needs: copy its folder there. Not set up yet: [setup.md](./.claude/skills/nito-ui/references/setup.md).

---

## What this is

Nito is a **contract-first, AI-ready design system** with a signature liquid-glass visual identity. It is being built **top-down** following Cristian Morales Achiardi's derivation chain:

```
Articulated Purpose → Standards → Required Behavior → Contracts → Components
```

**Repository layout:**

```
NITO_DS_BRIEF.md             the master brief — read first
contracts/                   THE PRODUCT — brand, axes, schema, 65 component contracts
  brand.md                   Layer 1 output: values → visual decisions
  prop-canon.json            axes registry + value glossary
  component.schema.json      JSON Schema validating every contract
  components/<Name>/         one folder per component
  conformance/               shared behaviors (dismissal, linear-navigation, overlay-positioning)
tokens/                      DTCG JSON → variables.css (generated)
  primitives.json            raw ramps: space, type, radius, motion, size, layout, z
  semantic.json              decisions: action/bg/text + locked glass/metallic + light & dark
  variables.css              GENERATED — never hand-edit
packages/                    PLATFORM IMPLEMENTATIONS
  react/                     React 18+; internal/ holds shared hooks
  screen/                    prototype: a screen as JSON, checked before it renders
  behavior/, wc/             planned, empty
apps/
  storybook/                 CSF3 + a11y addon + designs addon
  www/                       landing page (Vite); reads contracts and tokens directly
  react-sandbox/             client portal: a whole product built only with Nito, used as a test
docs/
  design/                    design records (principles, not values)
  ADR/                       Architecture Decision Records (numeric, never deleted)
  quality.md                 AI-enforced constraints (Layer 5)
  taste.md                   codified visual knowledge (Layer 5)
discovery-framework/         REUSABLE questionnaires for Nito + future DS
.claude/skills/              nito-ui, review-ui, scaffold-component, audit-tokens,
                             record-decision, run-benchmark, figma-component
.figma/                      Figma wiring + manifest
.ai/maps/                    GENERATED — component map (md) and manifest (json)
llms.txt                     GENERATED — index for agents outside the repository
references/                  research + 7 reference repos (do not modify)
```

---

## Commands

Every check exits 0 when it passes and 1 when it finds something. Setup is in `package.json` (npm workspaces) and one `tsconfig.json` per app.

```bash
npm install
npm run storybook       # http://localhost:6006, needed by the browser checks
npm run typecheck
npm run tokens          # after editing tokens/*.json
npm run maps            # after editing a contract
npm run check           # everything; all of it must pass
npm run check:a11y -- select   # one browser check, one component
npm run check:static           # every check that needs no browser
npm run check:system -- ../my-app/src   # does any project use Nito correctly?
npm run bench           # how well agents can use Nito; `-- run` starts paid agents
```

For lookups without opening files, `.mcp.json` starts the `nito` MCP server: `find_component`, `get_contract`, `find_token`, `check_screen`.

---

## Hard rules

> **MANDATORY — Never generate a component without reading its contract first.**
> Nito training data is stale. Before writing `<Name>.tsx`, read `contracts/components/<Name>/<Name>.contract.json`. If the contract does not exist, stop and ask — do not invent it.

> **MANDATORY — Every value must trace back through the token chain.**
> No hex colors in components. No raw `px`, `rem` or `ms` in components, and spacing is multiplied by `var(--nito-density)`. Every CSS value must be `var(--nito-...)`.

> **MANDATORY — Locked tokens are locked.**
> A `--nito-locked-*` variable is Nito's identity. Overriding it in a component or consumer is a defect. See [ADR 001](./docs/ADR/001-identity-locked-ergonomics-open.md).

> **MANDATORY — WCAG 2.2 AA on every glass surface.**
> No glass treatment may fall below 4.5:1 text / 3:1 focus. See [ADR 002](./docs/ADR/002-dual-glass-theming.md) and [`docs/design/accessibility.md`](./docs/design/accessibility.md).

---

## Where to read what

| Task | Read |
|---|---|
| Understand the brand | [`contracts/brand.md`](./contracts/brand.md) |
| Design a screen | [`docs/design/README.md`](./docs/design/README.md) — index to 11 design records |
| Generate UI with Nito | [`docs/quality.md`](./docs/quality.md) (rules), [`docs/taste.md`](./docs/taste.md) (look) |
| Write a component contract | [`contracts/components/README.md`](./contracts/components/README.md) + [`contracts/component.schema.json`](./contracts/component.schema.json) |
| Choose a component | [`.ai/maps/components.md`](./.ai/maps/components.md) |
| Translate a name from another library | [`contracts/other-names.json`](./contracts/other-names.json) |
| Name a prop or value | [`contracts/prop-canon.json`](./contracts/prop-canon.json) |
| Write a token | `tokens/primitives.json` + `tokens/semantic.json`, then `npm run tokens` ([ADR 013](./docs/ADR/013-measured-contrast-and-token-pipeline.md)) |
| Understand an architectural decision | [`docs/ADR/`](./docs/ADR/) — index by number |
| Test Nito with agents | [`run-benchmark` skill](./.claude/skills/run-benchmark/SKILL.md), results in [`docs/benchmark.md`](./docs/benchmark.md) |
| Change the website | `apps/www/src/`, then `npm run check:www` with `npm run www` running |
| Change the client portal | `apps/react-sandbox/src/`, then `npm run check:portal` with `npm run portal` running |
| See what Nito is missing | [`docs/test-site-findings.md`](./docs/test-site-findings.md) |
| See where decisions come from | [`references/Patterns-of-DS-and-References.md`](./references/Patterns-of-DS-and-References.md) |
| Catalog of patterns from references | [`references/Patterns-Design-Systems.md`](./references/Patterns-Design-Systems.md) |
| Start a new DS from scratch (fork) | [`discovery-framework/README.md`](./discovery-framework/README.md) |

---

## Build status

- ✅ Layer 1 — Brand Contract (`contracts/brand.md` + ADRs 001–003)
- ✅ Layer 2 — Tokens (`docs/design/` + `tokens/*.json` → `variables.css`)
- ✅ Layer 3 — Component Contracts (65 in `contracts/components/*`)
- ✅ Layer 4 — Code (`packages/react/`; `packages/wc/` not started)
- ✅ Layer 5 — Storybook, `docs/quality.md`, `docs/taste.md`, 7 skills, MCP server, agent benchmark (`figma-component` is written but not run: it needs the Layer 6 file)
- ⏸ Layer 6 — Figma Parity
- ⏸ Layer 7 — Governance (SEMVER, deprecation, contribution)

---

## Honesty rules

- **A gap is a finding, not a blank to fill.** `code: null`, "not measured" — honest absence beats a confident guess.
- **Never hand-edit generated files.** `tokens/variables.css` carries a do-not-edit banner. Edit the JSON, regenerate.
- **Stale docs are worse than no docs.** If a rule is wrong, remove it. If it's right, enforce it in CI.
- **Decisions get recorded.** A choice made without an ADR is a choice that will be unmade.

---

## Per-component gates — MANDATORY

> **MANDATORY — Every component is "done" only when `npm run check` passes.**
> Storybook must be running (`npm run storybook`). Every browser check takes a story-id filter, e.g. `npm run check:a11y -- select`.
> 1. `check:contracts` — the contract validates, the code matches it both ways, no undefined tokens or raw values, and `CHANGELOG.md` starts at its version.
> 2. `check:a11y` — **0 WCAG violations**. Its `color-contrast` "needs review" is expected on glass; step 3 decides those. Any other `incomplete` goes into `meta.needsReview` with a plan.
> 3. `check:contrast` — worst rendered pixel ≥ 7:1 for text people read, 4.5:1 for text on controls, 3:1 for icons. `check:contrast:reduced` repeats it with reduced transparency. Record it with `npm run check:contrast -- --write` (all stories), which updates `$extensions.nito.a11y`.
> 4. `check:behavior` — add a test there for any keyboard or focus behavior you add.
> 5. `check:layout` — 44px touch targets, no sideways scroll at 1440, 1024, 768 and 320px, nothing cut off with wide text spacing.
> 6. `check:system` — the apps use Nito's components and tokens, not their own, and follow the `composition` rules in the contracts. `check:screen` tests those rules.
>
> A component that renders beautifully but has unmeasured contrast is **not done**. axe catches the easy things; the glass+metallic identity sits on top of the hard ones.

## Session discipline — MANDATORY

> **MANDATORY — Every session ends by updating [`Roadmap.md`](./Roadmap.md).**
> At the close of every working session, add a dated entry to the top of `Roadmap.md` with: what was Done, what was Achieved, Why the decisions were taken, and What's next. The roadmap is how the next session (human or agent) picks up without losing context. A session that doesn't update the roadmap is a session whose work is harder to resume.

---

## Credits

Nito synthesizes patterns from — and builds on top of — the following prior art. See [`references/Patterns-of-DS-and-References.md`](./references/Patterns-of-DS-and-References.md) for the decision provenance.

- **Cristian Morales Achiardi** — contracts > artifacts, agentic 5-layer architecture, weave-ds-template
- **Diana Wolosin** — AI-ready DS in production, `quality.md` + `taste.md` pattern
- **Elisa Castro** — DS maturity model, SEMVER discipline, WCAG focus ring rules
- **Ariakit** — hook-first behavior, data-attrs as styling API, render prop composition
- **IBM Carbon** — MCP + skill pattern, capability matrix, hard rule format
- **Meta Astryx** — enterprise monorepo precedent, OKLCH generation (future)
- **emcdanie's BELLA + CHIP** — local-first bridge, visual references folder pattern
- **Mokkapp SD-Design-System** — flat contract approach, Figma bindings in contract
