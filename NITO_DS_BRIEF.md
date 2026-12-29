# Nito Design System — Master Brief

**Author:** Juan Gomez-Vara  
**Started:** 2026-12-13  
**Goal:** Build a world-class, contract-first, AI-ready Design System with Storybook.

**Four sources synthesized:**
- **Elisa Castro** — DS process, maturity, accessibility, governance, SEMVER
- **Cristian Morales Achiardi** — Philosophy (contracts > artifacts), API design, Agentic DS
- **Ariakit** (repo analysis) — Headless engineering, hook-first, render prop, data attrs
- **Diana Wolosin** — AI-ready DS in production: context engineering, taste.md, quality.md, evaluation

---

## The North Star

> "The system is the contracts. The components are the artifacts."
> — Cristian Morales Achiardi

> "A design system is not a pretty Figma library. It is a coexistence agreement to reduce chaos."
> — Elisa Castro

> "The documentation is the contracts articulated. Everything else is their output."
> — Cristian Morales Achiardi

Nito is not a component library. It is a **shared set of decisions** between design and code, materialized as components. The components are disposable. The decisions are not.

---

## What a Design System Actually Is

**Formula (Elisa Castro):**
```
Design System = UI Kit + Code Library + Documentation + Governance & People
```

**Dan Mall definition:**
> "A version-controlled software product containing the minimum set of components and guidelines to build digital products consistently, efficiently, and happily."

Key word: **minimum**. Only what is actually used.

**Cristian's derivation chain:**
```
Articulated Purpose (brand values, user insight)
        ↓
Standards & Definitions (what the product must do)
        ↓
Required Behavior (what happens in specific situations)
        ↓
Contracts (relationships between elements that produce that behavior)
        ↓
Components (artifacts implementing contracts in a specific tool)
```

Build top-down (purpose → contracts → components) = durable system.  
Build bottom-up (components first) = library that decays.

---

## The Four-Author Synthesis

| Dimension | Elisa Castro | Ariakit | Cristian Morales | Diana Wolosin |
|---|---|---|---|---|
| Core idea | DS = UI Kit + Code + Docs + Governance | DS = behavior separated from appearance | DS = contracts, not library | DS = context, not just components |
| Token system | 3 layers: primitive → semantic → component | CSS custom properties + data attrs | W3C tokens + Style Dictionary + Axes Registry | JSON for structured contracts |
| Component model | Atomic Design (atoms → molecules → organisms) | Hook-first + render prop composition | Contract-first + emitter (JSON → code + Figma) | Inventory first, then structure |
| Accessibility | WCAG focus ring, keyboard nav, documentation | `data-focus-visible`, ARIA attrs as styling API | AI-readable a11y notes in metadata.ts | Test constraints in `quality.md` |
| AI integration | Level 5-6 as optional maturity step | Not primary focus | Core: AGENTS.md, benchmark, harness, 95/100 | taste.md + quality.md + evaluation skills |
| Governance | SEMVER, deprecation, 60-day grace period | Fork + maintain in repo | ADRs, drift report, generated contracts | Context as infra: versioned, tested, maintained |

**Where they align:** 3-layer token system · contracts over hardcoding · accessibility from day one · AI context must be supplied, not assumed

**Where they complement each other:**
- Elisa gives the **process** (how to run a DS team, communicate changes, govern)
- Ariakit gives the **engineering** (how to build bulletproof accessible behavior)
- Cristian gives the **philosophy + AI pipeline** (how to make it agentic and machine-readable)
- Diana gives the **production lessons** (what breaks when you ship it, what files to write, how to evaluate)

---

## DS Maturity Model (Elisa Castro)

| Level | State | Description |
|---|---|---|
| 1 | Isolated UI Kit | Figma with no variables. All hardcoded. 100% manual updates. |
| 2 | Connected Library | Figma Variables active. Visual order. No auto-sync with code yet. |
| 3 | Synchronized | Auto-sync Figma ↔ GitHub (Token Studio, Supernova). Token change propagates. |
| 4 | Governed System | Versioning, roadmap, adoption metrics, contribution model. |

Nito targets **Level 3** at launch, with Level 4 governance patterns from day one.  
Conway's Law: if design and dev work in silos, the DS will be broken. Communication is infrastructure.

---

## Versioning — Semantic Versioning (SEMVER)

`MAJOR.MINOR.PATCH`

| Number | When | Example |
|---|---|---|
| Patch | Bug fixes, nothing breaks | Border width was wrong, fixed |
| Minor | New thing added | New Toast component |
| Major | Breaking change | Full rebrand, component rebuilt from scratch |

Versioning is **global** — applies to the entire DS product, not per component.

**Deprecation process:**
1. Rename with prefix `deprecating-`
2. Add description + link to replacement in Figma
3. Communicate in Slack with deadline
4. 60-day grace period
5. Move to `Deprecated` page, prefix name with `_` (won't publish)
6. Update all documentation (anatomy, tokens, usage)

---

## Design Token System — 3-Layer Architecture

A token is not a variable. **A token is a named design decision.**  
"Tokens are the coins of the system: the value can change, the name stays." — Cristian

### Layer 1 — Primitives (raw palette, no meaning)

```json
{
  "color": {
    "blue": {
      "100": "#dbeafe",
      "600": "#2563eb",
      "700": "#1d4ed8"
    }
  },
  "space": {
    "1": "4px",
    "2": "8px",
    "4": "16px",
    "8": "32px"
  },
  "radius": {
    "sm": "4px",
    "md": "8px",
    "lg": "12px",
    "full": "9999px"
  }
}
```

**Rule:** Never use primitive tokens directly in components. They are raw material.

### Layer 2 — Semantic Tokens (decisions, not components)

```
color.background.default      → color.neutral.50
color.background.subtle       → color.neutral.100
color.text.primary            → color.neutral.900
color.text.secondary          → color.neutral.600
color.text.disabled           → color.neutral.400
color.text.on-accent          → color.white

color.action.default          → color.blue.600
color.action.hover            → color.blue.700
color.action.pressed          → color.blue.800

color.border.default          → color.neutral.200
color.border.focus            → color.blue.600
color.border.error            → color.red.600

color.feedback.error          → color.red.600
color.feedback.warning        → color.yellow.500
color.feedback.success        → color.green.600
```

### Layer 3 — Component Tokens (exception only, when truly unique)

```
button.color.background.default  → color.action.default
button.color.text                → color.text.on-accent
button.space.padding.x           → space.4
button.radius                    → radius.md
```

**Rule:** Component tokens reference Layer 2. Never Layer 1 directly.  
Dark mode and rebrands only touch Layers 1 and 2. Zero component files change.

### Naming Convention

```
[category].[property].[variant].[state]

color.text.primary           ✓
color.action.hover           ✓
button.color.background.hover ✓

primary-color                ✗  ambiguous
btn-bg                       ✗  abbreviations rot
blue                         ✗  not a decision
```

### In Code (CSS Custom Properties)

```css
:root {
  /* Layer 1 */
  --color-blue-600: #2563eb;
  --space-4: 16px;

  /* Layer 2 */
  --color-action-default: var(--color-blue-600);

  /* Dark mode — only Layer 2 changes */
  &[data-theme="dark"] {
    --color-action-default: var(--color-blue-400);
  }
}

/* Layer 3 (component) */
.button {
  background: var(--button-color-bg, var(--color-action-default));
}
```

### In Figma
```
Collection: Primitives   → Layer 1
Collection: Semantic     → Layer 2
Component Properties     → Layer 3
```

---

## Accessibility (Elisa Castro + Ariakit)

### focus vs focus-visible

| | `focus` | `focus-visible` |
|---|---|---|
| Triggers | Any input (mouse, keyboard, tap) | Keyboard only |
| Recommendation | Full coverage needed | Most cases (cleaner UI) |

### WCAG 2.4.13 — Focus Ring Rules

- Minimum border-width: **2px**
- Minimum contrast ratio: **3:1** with adjacent colors
- Three types: attached / with offset (recommended) / internal

### Double Focus Ring Technique

```css
.button:focus-visible {
  outline: 2px solid var(--color-brand);  /* outer — 9:1 contrast with inner */
  outline-offset: 2px;
  box-shadow: 0 0 0 4px white;            /* inner */
}
```

### Focus Order (Keyboard Navigation)

- Order: top-to-bottom, left-to-right (RTL reversed)
- Modal: focus traps inside → returns to trigger on close
- Document per complex component (DatePicker, etc.) with numbered diagrams
- **WCAG 2.4.11 (AA):** focus ring always at least partially visible
- **WCAG 2.4.12 (AAA):** no active component hidden by popup

---

## Ariakit Architecture — Engineering Patterns

### Hook-First Components

```ts
// Hook owns ALL behavior + accessibility
export const useButton = createHook(function useButton(props) {
  // detects native button, adds role="button" if not
  // handles keyboard, focus, aria
  return props;
});

// Component = 2 lines
export const Button = forwardRef(function Button(props) {
  const htmlProps = useButton(props);
  return createElement("button", htmlProps);
});
```

Behavior inheritance: `Button → Command → Focusable`

### `render` Prop for Composition

```jsx
<Tab render={<Link href="/new" />}>New</Tab>
<Menu render={<motion.div animate={{ y: 100 }} />} />
```

Better than `as` prop — no impossible TypeScript intersections.  
Auto-merges: `style`, `className`, `ref`, event handlers.

### Data Attributes as Public Styling API

```css
.button[data-active]         { background: #eee; }
.button[data-focus-visible]  { outline: 2px solid #007acc; }
.dialog[data-enter]          { transform: scale(1); }
.dialog[data-leave]          { transform: scale(0.9); }
```

Internal `role` and `aria-*` attrs are NOT for styling. `data-*` is the stable public API.

### CSS Variables for Dynamic Geometry

```css
.popover {
  min-width: var(--popover-anchor-width);
  max-height: var(--popover-available-height);
  transform-origin: var(--popover-transform-origin);
}
```

---

## Cristian's Contract System

### Component Schema (component.schema.json)

```json
{
  "name": "Button",
  "status": "stable",
  "intent": "Trigger for primary or secondary action in the interface",
  "behavior": "Triggers an action on press. Manages loading state internally.",
  "props": {
    "variant": {
      "type": "enum",
      "values": ["primary", "secondary", "destructive"],
      "default": "primary"
    },
    "size": {
      "type": "enum",
      "values": ["small", "medium", "large"],
      "default": "medium"
    },
    "disabled": { "type": "boolean", "default": false }
  },
  "states": ["default", "hover", "pressed", "focus", "disabled", "loading"],
  "ownership": {
    "owned": ["variant", "size"],
    "inherited": ["disabled", "onClick", "aria-label"]
  }
}
```

**Key rule:** `variant` = input identity (what kind of thing). `status` = feedback overlay (what the system is signaling). **Never collapse them.**

### Axes Registry (Shared Vocabulary)

```
size     → 2xs | xs | sm | md | lg | xl | 2xl  (ordered scale)
variant  → per-component, values from glossary
color    → base | primary | success | warning | danger
status   → success | warning | error | info
```

### Value Glossary (One Spelling, One Meaning)

```
outline    — never "outlined"
base       — never "neutral" or "default"
danger     — never "destructive" or "error" at token level
disabled   — never "inactive"
```

### The Emitter Pipeline

```
contract.schema.json  →  Emitter script
                              ↓            ↓           ↓
                         React TSX    Figma set    Storybook
                         (CVA)        (Variables)  (stories)
```

Modify the contract → regenerate all three outputs.  
Never touch the generated output directly — it will be overwritten.

### ADRs (Architecture Decision Records)

Every major decision gets an ADR:
- Context (why this decision came up)
- Decision (what was chosen)
- Contracts affected
- Trade-offs
- Consequences

ADRs are **never deleted**. Only deprecated or superseded. The reasoning survives the person who made it.

---

## Diana Wolosin — AI-Ready DS in Production (10 Reflections)

Diana Wolosin's work adds the **pragmatic layer**: lessons from actually shipping a machine-readable DS, not just designing one.

### The 4 practical files she introduced

| File | Purpose | Key rule |
|---|---|---|
| `quality.md` | Explicit constraints AI must follow | Add a constraint, generate, verify — if the shadow still appears, the constraint is wrong |
| `taste.md` | Codifies invisible design knowledge | No vague prose. Replace "generous spacing" with `var(--space-8)` + example |
| `AGENTS.md` | Orchestrates all context | Points to quality.md + taste.md + component docs — the entry point for any AI session |
| Component docs | When/why to use, what constrains it | A React package alone doesn't answer this |

### Step zero: inventory before you wire

> "I've seen teams eager to make their design systems AI-ready before documenting the components they already have."

Before writing AGENTS.md, inventory: what exists, where it lives, who maintains it, what's missing. Scattered docs across Slack/Google Docs/Notion do not become machine-readable just by being referenced — they need a **single authoritative home first**.

### Quality context beats quantity context

The shadow test: AI kept adding a decorative shadow that wasn't in the DS. Adding the explicit constraint to `quality.md` → referencing it from `AGENTS.md` → shadow disappeared.

Lesson: **test your context**. Write a constraint, generate output, verify. If the model ignores it, the constraint is too vague or not surfaced in time.

### JSON for contracts, Markdown for prose

```
JSON  → tokens, component APIs, props, variants, enum values, schema validation
MD    → principles, voice, rationale, taste, quality constraints, examples
```

Don't force prose into JSON. Don't duplicate structured data as prose. Know which format owns which knowledge.

### Context engineering — the missing discipline

Diana named the role explicitly: **context engineer**.

- Captures expertise that lives in designers' heads
- Selects the right context for a specific task  
- Tests whether AI output follows that context
- Maintains the context as the product evolves

This is more durable than chasing models. Models change weekly. Context doesn't get old.

### Machine-readable ≠ intelligent

> "A new chat doesn't inherently contain our design system context. That context needs to be supplied."

AGENTS.md is a supply mechanism, not an intelligence. The DS context is static structured knowledge — it has to be provided on every session via project instructions, MCP, or tools. Without this, the model fills gaps with generic internet conventions.

### Evaluate taste, not just code correctness

Technically correct ≠ on-brand. A skill that checks `quality.md` and reports violations by severity is the starting point. But the hard part is writing what "good" and "correct" mean for this specific product — that's `taste.md`.

---

## Agentic DS Architecture (Cristian + System Tour)

The system is organized in 5 layers + 1 feedback loop:

```
🟡 1. TOKENIZATION LAYER
   tokens/*.json (W3C format)
   Style Dictionary → variables.css + JS constants
   Figma Variables (matching collections 1:1 with JSON files)

🟢 2. INTENT LAYER
   Component.module.css     → token-based, every var(--token)
   Component.tsx            → CVA-based, TypeScript interface = contract
   Component.metadata.ts    → AI-ready: use cases, anti-patterns, a11y notes
   component.schema.json    → the contract itself

🔵 3. INDEXING LAYER
   CLAUDE.md                → what this project is + how to navigate it
   AGENTS.md                → index with links to every source of truth
   prop-map/                → axes registry + value glossary + drift flags
   ADRs/                    → decision history

🟣 4. DOCUMENTATION LAYER
   Storybook (CSF3)         → autodocs, a11y addon, token integration
   Figma library            → paralle to code, same contracts

⚫ 5. AGENTIC LAYER
   /scaffold-component      → generates 5-file anatomy per component
   /audit-tokens            → checks token discipline, severity flags
   /figma-component         → generates Figma component set from contract
   benchmark/               → AI-readiness score (target: 70+ = AI-native)
```

**Key insight from Cristian's benchmark:**
- Score 90/100 at $158 cost → after refactoring harness → 95/100 at $94
- Comparable to Meta's Asterix (96/100, 8 years) in 4 months with 5 people
- **The harness must be indexes with links, not static lists.** Duplicated truth = higher cost + lower score.
- Stale documentation is worse than no documentation — it actively degrades output.

**Deterministic vs Probabilistic:**
- Tokens and props: **deterministic** → strict enforcement, no hallucinations allowed
- Composition and copy: **probabilistic** → flexible rules, allow variety for judgment

---

## Stack for Nito

| Layer | Technology | Why |
|---|---|---|
| Tokens | W3C Design Token JSON + Style Dictionary | Standard format, compiles to any platform |
| Component behavior | Base UI (headless) + custom hooks | No styles, full ARIA, proven patterns |
| Component styling | CSS Modules + CSS custom properties | Scoped, no fighting |
| Component variants | CVA (Class Variance Authority) | Standard prop naming across all components |
| Framework | React (web) | Klaro's existing stack |
| Documentation | Storybook CSF3 | Autodocs + a11y addon |
| Figma | Variables + Component Sets | Parity with code via contracts |
| Versioning | SEMVER + GitHub | MAJOR.MINOR.PATCH |
| AI tooling | CLAUDE.md + AGENTS.md + metadata.ts | AI-ready from day one |

---

## Step-by-Step Build Plan for Nito

### PHASE 0 — Brand Contract (before touching Figma or code)

**Goal:** Define the decisions that justify everything else.

1. Write the brand brief: What does Nito communicate? (values, emotions, posture)
2. Justify each visual decision from those values:
   - Border radius → round (friendly) or sharp (precise)?
   - Typography → serif (authority) or sans (modern)?
   - Color palette → from what emotion or concept?
3. Write the first ADRs for each major decision
4. Define the Axes Registry: `size`, `variant`, `color`, `status` with canonical values
5. Write the Value Glossary: one spelling per concept

**Output:** `contracts/brand.md` + `contracts/axes-registry.md` + `contracts/value-glossary.md` + first ADRs

---

### PHASE 1 — Tokenization Layer

**Goal:** Build the primitive and semantic token system.

1. Write primitive tokens (color ramps, spacing scale, radius, type scale) as W3C JSON
2. Write semantic tokens referencing primitives (action, background, text, border, feedback)
3. Configure Style Dictionary to compile → `variables.css` + JS constants
4. Create matching Figma Variable collections (1 JSON file = 1 Figma collection)
5. Verify: change one primitive → all semantics update → component CSS follows

**Output:** `tokens/primitives.tokens.json` + `tokens/semantic.tokens.json` + `variables.css` + Figma Variables

**Token categories for Nito v1:**

| Category | Tokens |
|---|---|
| Color | primitives (ramps) + semantic (bg, text, border, action, feedback) |
| Space | 0–16 scale (4px base) |
| Typography | size, weight, line-height, family, letter-spacing |
| Radius | none/sm/md/lg/full |
| Shadow | none/sm/md/lg (elevation) |
| Motion | duration-fast/normal/slow, easing curves |
| Z-index | base/dropdown/sticky/overlay/modal/toast |

---

### PHASE 2 — Component Contracts

**Goal:** Define what each component IS before building it.

For each component:
1. Write `component.schema.json` (intent, props, states, ownership)
2. Define API: separate `variant` (identity) from `status` (feedback) axes
3. Validate against Axes Registry — no invented props
4. Write Component.metadata.ts (use cases, anti-patterns, a11y notes)
5. Write the ADR for non-obvious decisions

**Component priority order for v1:**
```
Tier 1 — Primitives (atoms)
  Focusable, Button, Input, Checkbox, Radio, Select, Toggle, Badge, Icon

Tier 2 — Compounds (molecules)
  FormField (input + label + error), ButtonGroup, InputGroup

Tier 3 — Complex (organisms)
  Dialog, Popover, Menu, Combobox, Tabs, Toast, Tooltip
```

---

### PHASE 3 — Code (Behavior + Styling)

**Goal:** Implement contracts as React components.

For each component:
1. Build behavior hook (like Ariakit's `useButton`) OR use Base UI primitive
2. Implement CVA-based styling with CSS Modules referencing `var(--token)`
3. Add `data-*` attributes for state (not class names): `data-active`, `data-focus-visible`
4. Forward `ref`, spread HTML props, merge event handlers
5. TypeScript interface = contract (use `interface`, not `type`)
6. Named `forwardRef` function (better DevTools)

---

### PHASE 4 — Storybook

**Goal:** Living documentation that proves the contracts work.

1. Configure Storybook CSF3 with autodocs
2. Install `@storybook/addon-a11y` — every story runs WCAG checks
3. Install `@storybook/addon-designs` — link Figma frames to stories
4. Write stories per component: default + all variants + all states + edge cases
5. Add token documentation page (pull from `variables.css`)

---

### PHASE 5 — AI-Readiness

**Goal:** Make Nito navigable and enforceable by AI agents.

1. Write `CLAUDE.md` — what this project is, how to navigate it, rules
2. Write `AGENTS.md` — index with links to every source of truth (no static lists, links only)
3. Write `quality.md` — explicit, token-referenced constraints AI must follow (test each one with real output)
4. Write `taste.md` — codified invisible design knowledge: replace vague prose with token refs + examples
5. Write `Component.metadata.ts` per component — AI-readable use cases + anti-patterns
6. Configure prop-map: axes registry + value glossary + drift report generation
7. Run benchmark at `component.sc` — target 70+ (AI-native)
8. Build skills: `/scaffold-component`, `/audit-tokens`, `/figma-component`

**Diana Wolosin's test protocol:** Write a constraint in `quality.md` → generate a component → verify output follows it → if not, the constraint is too vague or not surfaced. Repeat until the system produces on-brand output without manual correction.

---

### PHASE 6 — Figma Parity

**Goal:** Figma and code resolve against the same contracts.

1. Build Figma Component Sets from contracts (emitter or manual)
2. Bind every fill/radius/spacing to Figma Variables (not hardcoded values)
3. Match prop names: Figma `variant="destructive"` = code `variant="destructive"`
4. Component Properties = Layer 3 tokens
5. Publish as Figma Library → Klaro consumes it

---

### PHASE 7 — Governance

**Goal:** Nito lives as a product, not a snapshot.

1. Set up SEMVER releases (GitHub releases + CHANGELOG)
2. Define deprecation process (from Elisa's methodology)
3. Write contribution guide: how to propose, review, ship a new component
4. Set up Storybook Chromatic for visual regression testing
5. Define adoption metrics: how many teams use it, what coverage

---

## Key Principles for Every Decision in Nito

1. **Contracts before components.** Write the schema before writing JSX.
2. **Never hardcode.** Every value must trace back through the token chain.
3. **API semantics, not visuals.** `variant: "destructive"` not `variant: "red"`.
4. **Separate identity from feedback.** `variant` axis ≠ `status` axis.
5. **Owned vs inherited props.** Don't redefine what the HTML primitive already owns.
6. **Indexes, not lists.** AGENTS.md points to files. It never duplicates content.
7. **Stale docs are worse than no docs.** Only document what will be maintained.
8. **A DS is never finished.** v1 is an inauguration, not a delivery.
9. **Quality context over quantity.** Test every constraint you document. If AI ignores it, fix the constraint.
10. **One authoritative home.** Scattered knowledge is inaccessible knowledge — to humans and AI equally.

---

## References on Disk

```
C:\Users\tn\Nito_Design_System\
├── NITO_DS_BRIEF.md                     ← this file
└── references\
    ├── elisa-castro\                    ← 11 files (PDFs + session transcripts)
    │   ├── Curso Design System - Sesión 1.pdf
    │   ├── Curso Design System - Accesibilidad.pdf
    │   ├── Curso Design System - Auditoría y Foundations.pdf
    │   ├── Curso Design System - Componentes, Documentación y Gobernanza.pdf
    │   ├── Curso Design System-Design Tokens.pdf
    │   ├── Proyecto final de curso.pdf
    │   ├── roadmap-ds.png
    │   ├── Elisa-DS-01-Notas.txt       ← Session 1 notes
    │   ├── Elisa-DS-01-TR.txt          ← Session 1 transcript
    │   ├── Elisa-DS-02-Notas-solo-sobre-Focus.txt
    │   └── Elisa-DS-02-TR.txt
    ├── cristian-morales\                ← 32 files (articles, sessions, diagrams)
    │   ├── roadmap-design-system-engineer.md  ← 7-phase roadmap
    │   ├── Cristian-Articulo-1-Medium.txt     ← "Design systems are contracts, not libraries"
    │   ├── Cristian-Articulo-2-Medium.txt     ← "Articulation is design craft"
    │   ├── Cristian-Articulo-3-Medium.txt     ← "Designing component APIs"
    │   ├── Cristian-Agentico-Explicado-notas.txt  ← AI-readiness + benchmark
    │   ├── Cristian-clase-2-agentes-skool-notas.txt ← Agentic DS architecture
    │   ├── Crisitan-Charla-3-Notas.txt        ← Base UI + token audit + Figma MCP
    │   ├── Cheat sheet — AI-powered design systems.png
    │   ├── Component API pipeline 1.png
    │   └── Guía rápida — sistemas de diseño con IA.png
    ├── diana-wolosin\                   ← 1 file (Medium article, 10 reflections)
    │   └── Diana-AI-Ready-DS-10-Reflections.md
    └── ariakit\                         ← full repo (shallow clone)
```

---

## Project Status

- [x] Research — Ariakit, Elisa Castro, Cristian Morales, Diana Wolosin synthesized
- [x] Philosophy — contracts > artifacts, 3-layer tokens, AI-readiness
- [x] Token architecture defined
- [x] Accessibility rules — WCAG focus ring, keyboard nav
- [x] Build plan — 7 phases with outputs defined
- [ ] Phase 0 — Brand contract + ADRs
- [ ] Phase 1 — Token system (JSON + Style Dictionary + Figma Variables)
- [ ] Phase 2 — Component contracts (schema.json per component)
- [ ] Phase 3 — Code (Base UI + CVA + CSS Modules)
- [ ] Phase 4 — Storybook
- [ ] Phase 5 — AI-readiness (CLAUDE.md + metadata + benchmark)
- [ ] Phase 6 — Figma parity
- [ ] Phase 7 — Governance
