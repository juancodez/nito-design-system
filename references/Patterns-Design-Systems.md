# Patterns — Design Systems

Extracted patterns from the reference repos in this folder. Organized by layer, with the source each pattern came from. Read it before writing any Nito file — it is the synthesis of what every reference agreed on.

**Sources:**
- `weave-ds-template/` — Cristian Morales Achiardi (monorepo, contract-first, multi-backend)
- `SD-Design-System/` — Mokkapp Studio (flat structure, contract-driven, Figma-bound)
- `astryx/` — Meta (enterprise monorepo, native + web, changesets)
- `carbon-mcp/` — IBM Carbon (MCP server + skill with progressive disclosure)
- `ariakit/` — Headless engineering patterns (hook-first, data attrs, render prop)
- `cristian-morales/` — 32 files: articles, agentic DS classes, diagrams
- `diana-wolosin/` — AI-ready DS in production (10 reflections)
- `elisa-castro/` — DS process, maturity, accessibility, governance

---

## 1. Root-level patterns (every repo has these)

| File | Pattern | Source | Rule |
|---|---|---|---|
| `CLAUDE.md` | One line: `@AGENTS.md` | weave, SD, carbon | Never duplicate content — just imports AGENTS.md |
| `AGENTS.md` | The single navigator | weave, SD, astryx | Links only, no duplicated content. Loaded by every agent. |
| `README.md` | Human-facing intro | all | Not for agents. Humans only. |
| `package.json` | Workspace root | weave, astryx | pnpm workspaces |
| `.gitignore` | Node + build artifacts | all | — |
| `LICENSE` | Apache-2.0 or MIT | all | — |

---

## 2. Tokens layer

| Pattern | Source | Rule |
|---|---|---|
| **Three-layer tokens** | Elisa, Cristian, Diana | `primitives → semantic → component`. Never use L1 directly in components. |
| **W3C DTCG JSON format** | weave, Cristian | Standard portable format. Compiles to any platform via Style Dictionary. |
| **One JSON file = one Figma collection** | Cristian, Elisa | Figma and code resolve against the same file. |
| **`tokens/tokens.json` + `tokens/tokens.css`** | SD | The CSS is generated. Never hand-edit. |
| **`tokens/primitives.json` + `tokens/semantic.json`** | weave, brief | Split by layer. |
| **`:root` + `[data-theme="dark"]`** | all | Dark mode only touches L2 variables. Zero component files change. |
| **Build script: `scripts/build-tokens.mjs`** | SD, weave | Runs Style Dictionary. |
| **Token policy per component** | SD | Each contract declares `tokens.policy.allowed` and `tokens.policy.forbidden`. |

---

## 3. Contracts layer

| Pattern | Source | Rule |
|---|---|---|
| **`contracts/components/<Name>/<Name>.contract.json`** | weave, SD | One folder per component. |
| **`<Name>/CHANGELOG.md` beside the contract** | weave | Breaking-change history lives with the contract. |
| **`contracts/component.schema.json`** | weave, SD | JSON Schema that validates every contract. |
| **`contracts/prop-canon.json`** | weave | Canonical axes registry + value glossary. One spelling per concept. |
| **`contracts/conformance/*.json`** | weave | Shared behavior contracts (dismissal, linear-navigation, range-stepping). |
| **`_template.contract.json`** | SD | Starter template to copy when writing a new contract. |
| **Contract fields (common set)** | weave, SD | `component`, `status`, `intent`, `axes`, `states`, `semantics`, `a11y`, `composition`, `anatomy`, `tokens` |
| **`intent` splits into `purpose` + `behaviour` + `notFor`** | weave | Behavior before API. `notFor` is as important as `purpose`. |
| **`variant` ≠ `status`** | Cristian, brief | `variant` = input identity. `status` = system feedback. Never collapse. |
| **`axes` separate from `states`** | weave | Axes are consumer-chosen (size, hierarchy, variant). States are intrinsic or authored. |
| **Ownership: `owned` vs `inherited`** | brief | `owned` = component invents. `inherited` = HTML/platform already handles. |
| **Figma bindings inside contract** | SD | Each prop links to its Figma property. One file drives both. |

---

## 4. Context layer (Markdown, AI-enforced)

| File | Source | Purpose |
|---|---|---|
| **`docs/quality.md`** | Diana | Explicit constraints, token-referenced, testable one per line. |
| **`docs/taste.md`** | Diana | Codified visual knowledge. Replace "generous spacing" with `var(--space-8)` + example. |
| **`<Component>.metadata.ts`** | Cristian, Diana | Per-component AI context: use cases, anti-patterns, a11y notes. |
| **`contracts/brand.md`** | brief, Cristian | Values → visual decisions → first ADRs. |
| **`docs/documentation/`** | weave | Plain-language explanation for designers. Where it disagrees with a spec, spec wins. |

**Rule:** JSON for structured data. Markdown for prose. Never force prose into JSON. Never duplicate structured data as prose.

---

## 5. Navigators layer (AI routing)

| Pattern | Source | Rule |
|---|---|---|
| **One `AGENTS.md` at root** | all | THE navigator. Links only. No content duplication. |
| **Package-level `CLAUDE.md`** | weave | `packages/react/CLAUDE.md` for React-specific agent rules. |
| **Table: "Read it when → File"** | weave | Agents follow tables faster than prose. |
| **Modular context, loaded on demand** | weave | "Do not read all the ADRs at startup — read the one that governs the surface you are about to touch." |
| **`docs/ADR/` with auto-generated index** | weave, Cristian | ADRs never deleted. Only deprecated or superseded. |
| **Progressive disclosure** | weave, carbon | SKILL.md orchestrates. References loaded only when needed. |

---

## 6. Skills layer (Carbon's pattern — the gold standard)

```
.claude/skills/<skill-name>/
├── SKILL.md              ← ~150 lines max, orchestrator
└── references/
    ├── accessibility-rules.md
    ├── error-recovery.md
    ├── framework-rules.md
    ├── common-pitfalls.md
    ├── query-protocols.md
    └── result-validation.md
```

**Patterns inside SKILL.md** (from Carbon):

| Section | Purpose |
|---|---|
| Frontmatter: `name`, `title`, `version`, `description`, `allowed-tools`, `tags` | Discovery metadata |
| **Mission** | What this skill does in 3 lines |
| **Capability Matrix** | Table: `intent → tool → filters → result shape → failure mode` |
| **Hard Rule** blockquotes | `> **MANDATORY — ...**` — unmissable |
| **Activation Triggers** | When to use this skill |
| **Core Protocol** | Multi-step procedure (Discover → Canonicalize → Target) |
| **"Only read when" markers** | `→ **Only read when** X happens.` Points to references/*.md |

**Carbon's MCP-First Rule — worth borrowing:**
> Never generate, modify, or diagnose component code from training knowledge alone. Always query the contract first.

---

## 7. Framework backends (monorepo pattern)

From weave + astryx:

```
packages/
├── behavior/          ← headless hooks, TypeScript, no DOM, no framework
├── contracts/         ← JSON contracts — THE PRODUCT
├── tokens/            ← DTCG JSON → CSS/TS output
├── platform-web/      ← web platform as data, read by every web backend
├── emit-web/          ← what every DOM-emitting backend shares
├── react/             ← backend 1 (priority)
├── vue/               ← backend 2 (proves agnosticism)
├── angular/           ← backend 3 (proves agnosticism)
└── wc/                ← backend 4 (no framework, custom elements)
```

**Cristian's rule:** "A contract that compiles to only one framework is not a specification, it is that framework with extra steps." Multiple backends prove the contract.

**Astryx adds native:**
```
packages/
├── native/
├── react-native/
└── react-native-expo/
```

---

## 8. Apps / sandboxes

```
apps/
├── storybook/          ← CSF3, a11y addon, designs addon
├── react-sandbox/      ← Vite dev playground @ :4300
├── vue-sandbox/        ← :4301 (if agnosticism matters)
├── angular-sandbox/    ← :4302
└── wc-sandbox/         ← :4303 — the comparison is the point
```

From weave: "There are FOUR backends on purpose." Each sandbox runs the same contracts.

---

## 9. Figma wiring

```
.figma/
├── maps/              ← component → Figma node maps
├── schema/            ← Figma variable schemas
└── README.md          ← which file we read, what has been reconciled
```

**Rule:** Figma is a canvas to read, not a pipeline stage. Explore in Figma, report findings, write ADR, then build.

---

## 10. Governance (Elisa + weave)

| Pattern | Rule |
|---|---|
| **SEMVER** | MAJOR.MINOR.PATCH. Versioning is global, not per-component. |
| **Deprecation process** | Rename `deprecating-`, add replacement link, 60-day grace, move to `Deprecated` page, prefix `_`. |
| **ADRs never deleted** | Only superseded. Reasoning survives the person who made it. |
| **Pre-v0 vs post-v0 ADR discipline** | Pre-v0: edit in place. Post-v0: supersede, never edit. |
| **Changesets** | astryx uses `@changesets/*` for release notes + version bumps. |
| **CI gates vs reports** | A gate that fails on everything on day one gets switched off. Report first; promote to gate deliberately. |

---

## 11. CI patterns

From weave:
```
pnpm verify = format:check → lint → typecheck → verify:contract →
              prop-map:check → adr-index:check → design-index:check →
              skills-index:check → verify:docs → verify:figma → verify:parity →
              build → test
```

**Enforcement rules:**
- A contract whose breach produces no build error must be gated in CI.
- Generated output must be deterministic (fixed comparators, sorted reads).
- Never hand-edit generated files (banner + `check` asserts byte-equality in CI).
- A gap is a finding, not a blank to fill. `code: null` beats a confident guess.

---

## 12. AI-readiness patterns (Diana + Cristian)

| Pattern | Source | What it does |
|---|---|---|
| **Step zero: inventory first** | Diana | Before AGENTS.md, know what exists, where it lives, who owns it. |
| **Quality context > quantity** | Diana | Test every constraint you document. If the AI ignores it, the constraint is wrong. |
| **JSON for contracts, MD for prose** | Diana | Don't force prose into JSON. |
| **Deterministic vs probabilistic** | Cristian | Tokens/props: deterministic, strict. Composition/copy: probabilistic, flexible. |
| **5-layer architecture** | Cristian | Tokenization → Intent → Indexing → Documentation → Agentic |
| **Harness = indexes + links, not static lists** | Cristian | Duplicated truth raises cost and lowers score. |
| **Benchmark target: 70+ = AI-native, 95+ = world-class** | Cristian | Measured against Meta's Asterix (96/100, 8 years). |

---

## 13. Accessibility patterns (Elisa + Ariakit)

| Pattern | Rule |
|---|---|
| **`focus-visible` over `focus`** | Keyboard-only by default. |
| **WCAG 2.4.13 focus ring** | Minimum 2px width, 3:1 contrast with adjacent colors. |
| **Double focus ring** | Outer ring + inner box-shadow for 9:1 contrast against surface. |
| **`data-focus-visible`** | Ariakit's styling API — not role/aria. |
| **ARIA attrs are NOT styling API** | Internal `role` / `aria-*` are for AT. Use `data-*` for CSS hooks. |
| **Keyboard order documented** | Numbered diagrams per complex component. |
| **A11y notes in contract** | SD, weave | `a11y.notes[]` in contract, machine-readable. |

---

## 14. Component API patterns (Ariakit + Cristian)

| Pattern | Source | Rule |
|---|---|---|
| **Hook-first** | Ariakit | Behavior in hook (`useButton`). Component is 2 lines wrapping it. |
| **`render` prop over `as`** | Ariakit | No impossible TypeScript intersections. Auto-merges style/className/ref/handlers. |
| **`data-*` for state** | Ariakit | `data-active`, `data-focus-visible`, `data-enter`/`data-leave`. |
| **CSS variables for dynamic geometry** | Ariakit | `--popover-anchor-width`, `--popover-available-height`. |
| **Behavior inheritance** | Ariakit | `Button → Command → Focusable`. Each hook extends the one below. |
| **Owned vs inherited props** | Cristian | Don't redefine what the HTML primitive already owns. |
| **Separate identity from feedback axes** | Cristian | `variant: "destructive"` not `variant: "red"`. |

---

## 15. Common anti-patterns (what to avoid)

From all sources:

| Anti-pattern | Why it fails | Where surfaced |
|---|---|---|
| **Component-first build** | Library decays without contracts. | Cristian, brief |
| **Using primitive tokens in components** | Dark mode / rebrand touches every component. | Elisa, brief |
| **One format for everything (all JSON or all MD)** | Prose rots in JSON. Structured data rots in MD. | Diana |
| **AGENTS.md duplicates content** | Stale docs are worse than no docs. | Diana, weave |
| **Hand-editing generated files** | CI gate detects. Edit discarded. | weave |
| **Collapsing variant + status** | "Secondary destructive action" becomes unsayable. | weave, Cristian |
| **Prose constraints like "generous spacing"** | AI fills with generic conventions. | Diana |
| **Figma as pipeline stage** | Figma is a canvas to read, not an input to a build. | weave |
| **A gate that fails on day one** | Gets switched off. Protects nothing. | weave |
| **Opacity for disabled state** | Breaks contrast ratios. Use `*.disabled` tokens. | SD |
| **Buttons for navigation** | Loses browser's open-in-tab, copy-link, etc. | weave, SD |
| **Icon-only button with no `aria-label`** | Single most common a11y defect. | weave |

---

## 16. File structure cheat sheet (final synthesis for Nito)

```
nito-ds/
├── CLAUDE.md                        @ AGENTS.md
├── AGENTS.md                        root navigator (links only)
├── NITO_DS_BRIEF.md                 master brief (already exists)
│
├── contracts/
│   ├── component.schema.json        JSON Schema validator
│   ├── prop-canon.json              axes + value glossary (hand-maintained)
│   ├── brand.md                     values → visual decisions → ADRs
│   ├── components/
│   │   ├── _template.contract.json
│   │   ├── Button/
│   │   │   ├── Button.contract.json
│   │   │   └── CHANGELOG.md
│   │   └── ...                      30 components
│   └── conformance/
│       ├── dismissal.json
│       ├── linear-navigation.json
│       └── overlay-positioning.json
│
├── tokens/
│   ├── primitives.json              W3C DTCG
│   ├── semantic.json                W3C DTCG — includes glass.*
│   ├── variables.css                GENERATED — never hand-edit
│   └── build.mjs                    Style Dictionary runner
│
├── packages/
│   ├── behavior/                    framework-agnostic TS
│   ├── react/                       priority backend
│   │   ├── CLAUDE.md                React-specific agent rules
│   │   └── src/components/<Name>/
│   │       ├── <Name>.tsx
│   │       ├── <Name>.module.css
│   │       ├── <Name>.metadata.ts
│   │       └── <Name>.stories.tsx
│   └── wc/                          agnosticism proof
│
├── apps/
│   ├── storybook/
│   └── react-sandbox/
│
├── docs/
│   ├── quality.md                   AI-enforced constraints
│   ├── taste.md                     glass/liquid visual knowledge
│   ├── ADR/
│   │   └── README.md                auto-generated index
│   ├── design/
│   └── research/
│
├── .claude/
│   └── skills/
│       ├── scaffold-component/
│       │   ├── SKILL.md
│       │   └── references/
│       ├── audit-tokens/
│       └── debug/
│
├── .figma/
│   ├── maps/
│   └── schema/
│
├── .ai/
│   └── maps/
│       ├── prop-map.json            generated from prop-canon.json
│       └── prop-map.md
│
├── scripts/
│   ├── build-tokens.mjs
│   ├── conformance.mjs
│   ├── prop-map.mjs
│   └── adr-index.mjs
│
├── icons/
│   └── lucide/
│
└── references/                      THIS FOLDER — unchanged
    ├── Patterns-Design-Systems.md   THIS FILE
    ├── carbon-mcp/
    ├── SD-Design-System/
    ├── weave-ds-template/
    ├── astryx/
    ├── ariakit/
    ├── cristian-morales/
    ├── diana-wolosin/
    └── elisa-castro/
```

---

## 17. The one-sentence summary of each source

- **Elisa:** A DS is a coexistence agreement between design and code, not a Figma library.
- **Cristian:** The system is the contracts. The components are the artifacts.
- **Ariakit:** Behavior in hooks, style with data-attrs, compose with render prop.
- **Diana:** Machine-readable ≠ intelligent. Context must be supplied every session.
- **weave:** Modular context, loaded on demand. Four backends prove the contract.
- **SD:** Figma binding inside the contract. One file drives design and code.
- **astryx:** Native + web + charts + themes in one monorepo. Changesets for releases.
- **Carbon:** Small SKILL.md orchestrates. References load only when needed.

---

**Use this file as:** the lookup table when writing any Nito file. Before writing `brand.md`, re-read §3 and §10. Before writing a skill, re-read §6. Before writing a component contract, re-read §3 and §13.
