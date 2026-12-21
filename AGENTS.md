# AGENTS.md — Nito Design System

> **Nito gives you a signature liquid-glass identity you can't accidentally break, with edges and density you can tune without leaving the system.**

Guidance for coding agents (Claude Code, Cursor, etc.) working in this repository. This is the single source — the root [`CLAUDE.md`](./CLAUDE.md) only imports it, so every agent reads the same file.

**Status:** v0 — Layer 1 (Brand) complete. Layers 2–7 pending.

---

## First rule: modular context, loaded on demand

Pull the right context at the right time — not everything up front. Every piece of this system's documentation is a **module**: each ADR, each design record, each component contract, each skill. Load a module only when the task actually needs the decision or detail it holds.

**In particular, do not read all the ADRs at startup** — read the one that governs the surface you are about to touch.

This is deliberate progressive disclosure. The entry map stays small; you descend into a module only when you are in its territory.

---

## What this is

Nito is a **contract-first, AI-ready design system** with a signature liquid-glass visual identity. It is being built **top-down** following Cristian Morales Achiardi's derivation chain:

```
Articulated Purpose → Standards → Required Behavior → Contracts → Components
```

**Repository layout:**

```
NITO_DS_BRIEF.md             the master brief — read first
contracts/                   THE PRODUCT — brand, axes, schema, 30 component contracts
  brand.md                   Layer 1 output: values → visual decisions
  prop-canon.json            axes registry + value glossary
  component.schema.json      JSON Schema validating every contract
  components/<Name>/         one folder per component
  conformance/               shared behaviors (dismissal, linear-navigation, overlay-positioning)
tokens/                      DTCG JSON → variables.css (generated)
  primitives.json            raw ramps: color (OKLCH), space, type, radius, motion
  semantic.json              decisions: action/bg/text + locked glass/metallic + light & dark
  variables.css              GENERATED — never hand-edit
packages/                    PLATFORM IMPLEMENTATIONS
  behavior/                  framework-agnostic TS hooks
  react/                     React 18+ (priority)
  wc/                        Web Components (agnosticism validator)
apps/
  storybook/                 CSF3 + a11y addon + designs addon
  react-sandbox/             Vite dev playground
docs/
  design/                    design records (principles, not values)
  ADR/                       Architecture Decision Records (numeric, never deleted)
  quality.md                 AI-enforced constraints (Layer 5)
  taste.md                   codified visual knowledge (Layer 5)
discovery-framework/         REUSABLE questionnaires for Nito + future DS
.claude/skills/              agentic skills (progressive disclosure)
.figma/                      Figma wiring + manifest
.ai/maps/                    generated prop map
references/                  research + 7 reference repos (do not modify)
```

---

## Hard rules

> **MANDATORY — Never generate a component without reading its contract first.**
> Nito training data is stale. Before writing `<Name>.tsx`, read `contracts/components/<Name>/<Name>.contract.json`. If the contract does not exist, stop and ask — do not invent it.

> **MANDATORY — Every value must trace back through the token chain.**
> No hex colors in components. No `px` spacing in components. Every CSS value must be `var(--nito-...)`.

> **MANDATORY — Locked tokens are locked.**
> A `--nito-locked-*` variable is Nito's identity. Overriding it in a component or consumer is a defect. See [ADR 001](./docs/ADR/001-identity-locked-ergonomics-open.md).

> **MANDATORY — WCAG 2.2 AA on every glass surface.**
> No glass treatment may fall below 4.5:1 text / 3:1 focus. See [ADR 002](./docs/ADR/002-dual-glass-theming.md) and `docs/design/accessibility.md` (pending).

---

## Where to read what

| Task | Read |
|---|---|
| Understand the brand | [`contracts/brand.md`](./contracts/brand.md) |
| Design a screen | [`docs/design/README.md`](./docs/design/README.md) — index to 11 design records |
| Write a component contract | `contracts/components/README.md` (pending) + [`contracts/component.schema.json`](./contracts/component.schema.json) |
| Name a prop or value | `contracts/prop-canon.json` (pending) |
| Write a token | [`tokens/README.md`](./tokens/README.md) (pending) + DTCG spec |
| Understand an architectural decision | [`docs/ADR/`](./docs/ADR/) — index by number |
| See where decisions come from | [`references/Patterns-of-DS-and-References.md`](./references/Patterns-of-DS-and-References.md) |
| Catalog of patterns from references | [`references/Patterns-Design-Systems.md`](./references/Patterns-Design-Systems.md) |
| Start a new DS from scratch (fork) | [`discovery-framework/README.md`](./discovery-framework/README.md) |

---

## Build status

- ✅ Layer 1 — Brand Contract (`contracts/brand.md` + ADRs 001–003)
- ⏳ Layer 2 — Tokens (`docs/design/` + `tokens/*.json`) — in progress
- ⏸ Layer 3 — Component Contracts (`contracts/components/*`)
- ⏸ Layer 4 — Code (`packages/react/`, `packages/wc/`)
- ⏸ Layer 5 — Storybook + AI-Readiness (`docs/quality.md`, `docs/taste.md`, skills)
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

> **MANDATORY — Every component is "done" only when a11y + contrast checks pass.**
> Before marking a component complete in Roadmap:
> 1. Run `node scripts/a11y-check.mjs` (extended with the component's story ids). Must report **0 WCAG violations**.
> 2. Any axe `incomplete` (color-contrast punts, bypass, etc.) must be explicitly recorded in `meta.needsReview` on the contract with a plan to resolve.
> 3. Compute contrast ratios against every background the component sits on (worst-ground-wins per `docs/design/accessibility.md`). When `scripts/contrast-pairs.mjs` exists, it runs this; until then, measure by hand and record in the contract's `$extensions.nito.a11y` block with the date measured.
>
> A component that renders beautifully but has unmeasured contrast is **not done**. This rule exists because axe + Storybook's a11y addon catch the easy things; the glass+metallic identity sits on top of the hard ones.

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
