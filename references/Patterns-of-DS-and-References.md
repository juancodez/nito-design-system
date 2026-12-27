# Patterns of DS and References — Decision Provenance for Nito

Every architectural decision in Nito traces back to at least one reference. This file is the audit trail — read it to understand *why* a given pattern was adopted and *which prior art informed it*.

**Companion files:**
- `Patterns-Design-Systems.md` — the pattern catalog (what each system does)
- This file — the decision log (what Nito chose and why)

**Rule:** Before adding a new decision to Nito, log it here with its source(s). A decision without a source is a guess.

---

## Table of contents

1. Root architecture
2. Token system
3. Contracts layer
4. Design decisions layer (`docs/design/`)
5. ADR style
6. Accessibility treatment
7. AI-readiness layer
8. Skills pattern
9. Framework agnosticism
10. Identity vs ergonomics split
11. Theming approach
12. Reference materials (visual)

---

## 1. Root architecture — `CLAUDE.md` imports `AGENTS.md`

**Decision:** `CLAUDE.md` is a one-line file (`@AGENTS.md`). `AGENTS.md` is the single source of truth for every agent (Claude Code, Cursor, etc.).

**Sources:**
- **weave-ds-template** — "This is the single source; the root `CLAUDE.md` only imports it, so Claude Code and every other agent read the same file."
- **SD-Design-System** — Same pattern (`CLAUDE.md` → `@AGENTS.md`)

**Why:** Multiple files → drift. Agent-specific files cause bugs where one agent gets stale rules. One file + imports = one source of truth.

**Where in Nito:** `CLAUDE.md`, `AGENTS.md`

---

## 2. Token system — three layers, W3C DTCG, stop at semantic for v1

**Decision:**
- Layer 1: `primitives.json` (raw ramps, no meaning)
- Layer 2: `semantic.json` (role tokens, references primitives)
- Layer 3: component tokens — **deferred** (added only when truly unique)
- Format: W3C DTCG (`$value` + `$type`, references via `{dot.path}`)

**Sources:**
- **Elisa Castro** — Three-layer model (primitive → semantic → component)
- **Cristian Morales** — "Tokens are the coins of the system: the value can change, the name stays."
- **weave-ds-template** — DTCG authoring format + "Semantic tokens may reference primitives only. Never mix."
- **Diana Wolosin** — "JSON for structured contracts, Markdown for prose."

**Why:** Dark mode / rebrand touches only L2. Component files never change. Stopping at semantic for v1 gives flexibility — components can override via CSS variables if needed, without polluting the global namespace with component-specific tokens.

**Where in Nito:** `tokens/primitives.json`, `tokens/semantic.json`, `tokens/variables.css` (generated)

---

## 3. Contracts layer — JSON per component, with prop-canon + conformance

**Decision:**
- One folder per component: `contracts/components/<Name>/`
- Each folder contains `<Name>.contract.json` + `CHANGELOG.md`
- Root-level `prop-canon.json` holds the shared axes registry + value glossary
- Root-level `component.schema.json` validates every contract
- Shared behaviors in `conformance/` (dismissal, linear-navigation, overlay-positioning)

**Sources:**
- **weave-ds-template** — Exact layout (`packages/contracts/components/<Name>/`)
- **SD-Design-System** — Flat `contracts/<Name>.contract.json` (we chose weave's nested layout for scalability)
- **Cristian Morales** — Contract schema with axes + states + ownership

**Why:** Contracts are the product. Components are artifacts of the contract. A folder per component lets each have its own CHANGELOG without polluting a shared log.

**Where in Nito:** `contracts/` (30 component folders planned)

---

## 4. Design decisions layer — `docs/design/` principles, not values

**Decision:**
- `docs/design/*.md` holds PRINCIPLES (how to think about a screen)
- `tokens/*.json` holds VALUES (actual numbers)
- 11 design records total: 6 universal (from weave) + 4 Nito identity (glass, metallic, radius-density, iconography) + 1 a11y top-level

**Sources:**
- **weave-ds-template** — "A design record never decides architecture. It points at the component contract that carries each principle."
- **BELLA** — Flat `docs/*.md` structure (we adopted the concept, not the flatness)
- **Square One principles** (via weave) — Universal design principles (hierarchy, gestalt, typography, motion)

**Why:** Principles outlive values. A spacing ratio might change; the *reason* to have consistent spacing doesn't. Separating them means tokens can iterate without rewriting design guidance.

**Where in Nito:** `docs/design/` (11 records + `_template.md` + `README.md`)

---

## 5. ADR style — numeric prefix, never deleted

**Decision:**
- Format: `docs/ADR/NNN-slug.md` (e.g. `001-identity-locked-ergonomics-open.md`)
- ADRs never deleted, only superseded or deprecated
- Pre-v0: edit in place. Post-v0: supersede, never edit.

**Sources:**
- **weave-ds-template** — Numeric ADRs, pre-v0/post-v0 discipline
- **Cristian Morales** — "ADRs are never deleted. Only deprecated or superseded. The reasoning survives the person who made it."
- **BELLA** — Date-prefixed ADRs (`2026-10-05-oklch-primitives.md`) — we considered and rejected this

**Why numeric over date:** Easier to cite ("per ADR 004"), survives timezone issues, reads as architecture not as changelog.

**Where in Nito:** `docs/ADR/`

---

## 6. Accessibility — top-level `accessibility.md` + per-contract a11y section + BELLA's rigor

**Decision:**
- `docs/design/accessibility.md` is a top-level design record (not nested inside other principles)
- **Nito adopts BELLA's "AAA-minded AA" bar**: AAA for body text, AA for accent/interactive
- Every component contract has an `a11y` section (focusVisible, minHitArea, contrast, keyboard, notes)
- **Worst-ground-wins rule** — every text token must pass on the worst surface its usage allows
- **Computed + dated ratios in token metadata** (`$extensions.nito.a11y.ratio` on every pairable token, re-verified on every gate run by `scripts/contrast-pairs.mjs`)
- **Forbidden pairs** — tokens that must never combine are listed with their failing ratios (the gate proves they still fail)
- **44×44 hit area** (WCAG 2.5.5 Target Size Enhanced AAA — not just AA floor)
- **No fixed widths** — components use `max-width` only, for zoom reflow
- **200% zoom test** (WCAG 1.4.10) + **text-spacing override resilience** (WCAG 1.4.12)
- **Consumer microagents may tighten, never loosen** — on conflict, Nito wins

**Sources:**
- **User explicit asks** — "Accessibility to take on consideration as well" + "Because [BELLA] is good for accessibility as well"
- **BELLA (emcdanie)** — `.microagents/accessibility.md` + `docs/agents/maintaining.md` → AAA-minded AA pattern, worst-ground-wins rule, computed+dated ratios, forbidden pairs list, 44×44 hit area, no-fixed-widths, text-spacing override tests. **Nito's accessibility bar is BELLA's accessibility bar.**
- **Elisa Castro** — WCAG 2.4.13 focus ring, double focus ring technique
- **Ariakit** — `data-focus-visible`, ARIA attrs as styling API
- **weave-ds-template** — DR2.1 (accessibility ranks first in conflict resolution), carried by each contract's `a11y` section
- **Diana Wolosin** — "Explicit constraints beats vague principles"

**Why top-level over distributed:** Discoverability. An agent (or human) looking for a11y guidance finds one file, not seven partial mentions. The distributed approach (weave) is fine but requires more experienced readers.

**Why BELLA's bar specifically:** It's the strictest + most verifiable a11y approach in our references. BELLA's `scripts/contrast-pairs.mjs` + token-metadata receipts = the auditor doesn't take anyone's word; the file is proof. That's exactly what an AI-ready DS needs.

**Where in Nito:**
- `docs/design/accessibility.md` — 16 principles (DR1–DR16)
- `contracts/components/*/contract.json → a11y`
- `tokens/*.json → $extensions.nito.a11y` on every pairable token
- `scripts/contrast-pairs.mjs` — automated contrast verification

**Superseded in part (2026-12-23):** ratios live in the contracts, not on tokens, because glass has no contrast until it is rendered (ADR 013). "No fixed widths" became "never wider than the container" (ADR 016). There is no forbidden-pairs list: every rendered pair is measured.

---

## 7. AI-readiness — `quality.md` + `taste.md` + `metadata.ts` per component

**Decision:**
- `docs/quality.md` — explicit, token-referenced, testable constraints
- `docs/taste.md` — codified visual knowledge (glass specs with token refs)
- `packages/react/src/components/<Name>/<Name>.metadata.ts` — AI use cases, anti-patterns, a11y notes per component

**Sources:**
- **Diana Wolosin** — The exact three-file pattern. "More context isn't better. Relevant, tested context is."
- **Cristian Morales** — Component metadata as AI-readable specification

**Why:** Diana's shadow test proved it. A constraint written in `quality.md` → referenced in `AGENTS.md` → removed the AI-introduced decorative shadow. Context must be supplied each session.

**Where in Nito:** `docs/quality.md`, `docs/taste.md`, per-component `metadata.ts` (Layer 5)

**Superseded in part (2026-12-23):** no `metadata.ts`. The same content is the `guidance` section of each contract, so there is one file to keep true.

---

## 8. Skills pattern — small SKILL.md + references/ folder

**Decision:**
- `.claude/skills/<name>/SKILL.md` — small orchestrator (~150 lines max)
- `.claude/skills/<name>/references/*.md` — loaded only when needed
- Each skill has: Mission, Capability Matrix, Hard Rules, Activation Triggers, Core Protocol

**Superseded in part (2026-12-23):** built as four skills with hard rules, steps and a report. No capability matrix: with four skills the descriptions are enough. No `references/` folders: they link to the records we already have. See [Nito for agents](#nito-for-agents-2026-12-23).

**Sources:**
- **Carbon MCP (Carbon Builder skill)** — Exact pattern. "Only read when X happens" markers point to references files.
- **weave-ds-template** — "Modular context, loaded on demand. Do not read all the ADRs at startup."
- **CHIP** — Rule 11: "Add nothing that wasn't asked for" (skills stay small)

**Why:** Context window is finite. A fat SKILL.md crowds out the actual task. Progressive disclosure keeps the agent lean.

**Where in Nito:** `.claude/skills/` (scaffold-component, audit-tokens, debug, etc.)

---

## 9. Framework agnosticism — React priority, WC backend, Figma parity

**Decision:**
- v1 ships: React (priority) + Web Components (agnosticism proof) + Figma library (via contracts emitter)
- v2+: React Native deferred (glass requires platform-specific implementation)
- Architecture: contracts in the middle, framework bindings in `packages/` (behavior, react, wc)

**Sources:**
- **weave-ds-template** — 4 backends (React + Vue + Angular + WC) all read same contracts
- **Cristian Morales** — "A contract that compiles to only one framework is not a specification, it is that framework with extra steps."
- **Astryx (Meta)** — Full multi-platform (web + native + RN + Expo) — rejected as over-scoped for solo project
- **Ariakit** — Hook-first behavior layer, portable patterns

**Why skip RN for v1:** Glass + metallic in React Native requires `@react-native-community/blur`, platform-specific vibrancy effects. That's not "another backend" — it's a whole second product. Weave stays web-only for the same reason.

**Where in Nito:** `packages/behavior/`, `packages/react/`, `packages/wc/`, `.figma/`

---

## 10. Identity locked, ergonomics open

**Decision:**
- 🔒 LOCKED tokens: glass treatments, metallic palettes, blur values, luminous highlights (the identity)
- 🔓 OPEN tokens: radius scale, spacing scale, density (user can override)
- The split lives at the semantic token layer

**Sources:**
- **User explicit decision** — "Nito keeps the style but the user can change the edges or even the layout"
- **Radix Themes** — Similar precedent (radius scale is tweakable, color system is opinionated)
- **Cristian Morales** — "Tokens are decisions. Some decisions are brand, some are ergonomic."

**Why:** Nito's reason to exist is the glass + metallic signature. If users can swap that, they didn't want Nito, they wanted Tailwind. But forcing a density or radius on them removes adoption. Lock what makes Nito Nito; open what makes it theirs.

**Where in Nito:** `tokens/semantic.json` (split into `locked/` and `open/` subtrees), `docs/design/radius-and-density.md`

---

## 11. Theming — dual glass from day one (light + dark)

**Decision:**
- Both light and dark ship at v1
- Every glass token has a light-mode + dark-mode treatment
- Modes are classes/data-attrs (`:root` + `[data-theme="dark"]`), NOT keys inside tokens
- Both must hit WCAG AA (4.5:1 text / 3:1 focus)

**Sources:**
- **User explicit decision** — "Both from day one"
- **weave-ds-template** — "If the system has more than one theme, model it as one file per axis, composed as classes — not as a `light`/`dark` key inside every token."
- **SD-Design-System** — `:root` + `[data-theme="dark"]` pattern

**Why class-based over key-based:** A new theme is one new file, not an edit to every existing token. Scales linearly.

**Where in Nito:** `tokens/semantic.json` (classes), `docs/design/glass-treatments.md` (dual recipes)

---

## 12. Visual references — live in `docs/design/reference/`

**Decision:**
- Videos, screenshots, moodboards live in `docs/design/reference/`
- Referenced from the design records that use them
- Included as source artifacts, not hotlinked

**Sources:**
- **BELLA** — `docs/reference/brand-look.png`, `docs/reference/bella-logo-study.html`
- **Cristian Morales** — Design source lives with the discussion that uses it

**Why:** A design record that references a video is useless if the video is in Downloads. Keep source material with the decisions.

**Where in Nito:** `docs/design/reference/button-exemples.mp4` (the glass-liquid reference)

---

## Consumer guard, four widths, changelogs (2026-12-23)

**Decision:** `check:system` keeps the apps on the system, every page and story is checked at 1440, 1024, 768 and 320px, and each component has a `CHANGELOG.md`.

**Sources:** CHIP — on-system guard, the four widths, "measured, never typed". weave-ds-template — a changelog per component.

**Why:** We had borrowed these ideas in writing and not in code. The first run found real defects.

**Where in Nito:** `scripts/system-check.mjs`, `scripts/layout-check.mjs`, `contracts/components/*/CHANGELOG.md`, [ADR 016](../docs/ADR/016-documented-rules-are-checked.md)

---

## The rest of a general-purpose set (2026-12-23)

**Decision:** 25 more components, chosen by comparing CHIP's list with ours and with what the client portal had to build by hand.

**Sources:**
- **CHIP** — which components a complete set has. Its product screens were left out.
- **Ariakit** — keyboard and focus behavior of Menu, Combobox, Popover and Tooltip; state exposed as data attributes.
- **Elisa Castro** — order: primitives, then compounds, then patterns.
- **Cristian Morales (weave)** — contract and changelog before code.
- **Diana Wolosin** — guidance that names what to use instead.
- **Our portal** — [`docs/test-site-findings.md`](../docs/test-site-findings.md).

**Why:** Each product was going to write its own navigation, text styles and layout, and forget density in some of them.

**Where in Nito:** [ADR 017](../docs/ADR/017-third-component-wave.md), `contracts/components/`, `packages/react/internal/useFloating.ts`

---

## Nito for agents (2026-12-23)

**Decision:** Four skills, a component map, a manifest and `llms.txt` generated from the contracts, a small MCP server, and a list of names from other libraries. 14 more components.

**Sources:**
- **Carbon MCP** — small skills with hard rules, and a server that answers instead of files to search.
- **Diana Wolosin** — say what to use instead.
- **Lyse** — descriptions on every prop, runnable commands with exit codes in `AGENTS.md`, a manifest.
- **Open Design System Bench** — `llms.txt`, the names models guess, a changelog an agent can read.
- **Astryx, BELLA** — which components a complete set has.

**Why:** The rules existed, but an agent had to open many files to find them, and guessed names from other libraries when it did not.

**Where in Nito:** [ADR 018](../docs/ADR/018-fourth-component-wave-and-agents.md), `.claude/skills/`, `.ai/maps/`, `scripts/mcp-server.mjs`, `contracts/other-names.json`

---

## Tested with agents (2026-12-27)

**Decision:** The benchmark runs from this repository with `npm run bench`. Three more skills: run-benchmark, review-ui, figma-component.

**Sources:**
- **Open Design System Bench** — the tasks and graders, and its report skill's rule: read the code of a failed cell before you name a cause.
- **weave-ds-template** — `ds-figma-component`: contract in, no value without a variable, drive every property before you call it done.
- **Carbon MCP** — `code_audit`: a review of finished screens is its own job.
- **SD-Design-System** — say "verified" only for what was read back.

**Why:** Documents for agents are guesses until an agent has used them.

**Where in Nito:** [ADR 019](../docs/ADR/019-tested-with-agents.md), `scripts/bench.mjs`, `docs/benchmark.md`

---

## Reference index

| Reference | Role | Key patterns borrowed |
|---|---|---|
| **weave-ds-template** (Cristian) | The template Nito builds on | Folder structure, DTCG tokens, ADR style, design principles layout, "modular context", agents.md pattern |
| **SD-Design-System** (Mokkapp) | Flat contract pattern + Figma binding | Contract schema shape, `AGENTS.md` strictness, Figma bindings inside contracts |
| **Astryx** (Meta) | Multi-platform monorepo at scale | Theme-as-package pattern (future), OKLCH color generation, native support (future) |
| **Carbon MCP** (IBM) | MCP + skill pattern | Skills with small SKILL.md + references/, Capability Matrix, Hard Rules format, MCP-first rule |
| **BELLA** (emcdanie) | Flat docs + visual references + local-first | `docs/reference/` folder, `brain/` for AI context (future), flat docs structure |
| **CHIP** (emcdanie) | Local bridge tool pattern | Twelve rules, local-first philosophy, future shape of Nito's companion tool |
| **Lyse** (lyse-labs) | Outside audit of code and rules | Prop descriptions, manifest, runnable commands |
| **Open Design System Bench** (christophhdesign) | AI-readiness score | `llms.txt`, names models guess, migration notes |
| **Ariakit** | Headless engineering patterns | Hook-first behavior, data-attrs as styling API, render prop composition |
| **Cristian Morales** (articles + agentic classes) | Philosophy | Contracts > artifacts, derivation chain, agentic 5-layer, benchmark methodology |
| **Diana Wolosin** (10 reflections) | AI-ready DS in production | `quality.md` + `taste.md`, test-your-context loop, JSON vs MD rule |
| **Elisa Castro** (course) | Process, maturity, a11y | DS maturity model, WCAG focus ring rules, SEMVER discipline, deprecation process |
| **User intent** | Nito's specific choices | Glass + metallic identity, customizable edges/density, dark + light from day one, WCAG AA |

---

## How to use this file

1. **Before making a new architectural decision**, check if the sources already answered it.
2. **When adopting a pattern**, add an entry here with: Decision / Sources / Why / Where.
3. **When a pattern fails**, update the entry to supersede it — never delete. The failure is the lesson.
4. **When onboarding a new contributor**, this is the second file they read (after `AGENTS.md`).
