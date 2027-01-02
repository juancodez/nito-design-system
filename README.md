# Nito Design System

> Signature liquid-glass identity you can't accidentally break, with edges and density you can tune without leaving the system.

Nito is a **contract-first, AI-ready design system** with a locked glass + metallic visual identity. 65 components, all rendering live in Storybook, checked against WCAG 2.2 AA in both themes.

![Nito Button hierarchies](apps/storybook/screenshots/dark-hierarchies.png)

## Why Nito is different

- **Identity is LOCKED.** The glass + metallic look isn't a theme — it's baked in. A consumer cannot accidentally break the Nito look. ([ADR 001](docs/ADR/001-identity-locked-ergonomics-open.md))
- **Ergonomics are OPEN.** Radius, spacing, density — tunable via CSS custom properties, or `data-density="compact"` on any element. ([ADR 010](docs/ADR/010-radius-density-override-mechanism.md))
- **Dual glass from day 1.** Light + dark modes behave fundamentally differently. ([ADR 002](docs/ADR/002-dual-glass-theming.md))
- **Metallic rim technique.** 9-stop gradient + ::before plate inset — the "border" is a sliver of a 9-stop gradient, not a flat colored line. ([ADR 012](docs/ADR/012-metallic-rim-via-gradient-under-inset.md))

## What's in the box (65 components)

| Phase | Components |
|---|---|
| **Fase 1 — Primitivos** | Button · IconButton · Input · Checkbox · Radio · RadioGroup · Switch |
| **Fase 2 — Compuestos** | Select · DatePicker · Dialog · Table |
| **Fase 3 — Patrones** | FormField · Tabs · EmptyState · Toast |
| **Second wave** | Link · Card · Badge · Tag · Avatar · Divider · Spinner · Progress · TextArea · Breadcrumb · Accordion |
| **Third wave** | Tooltip · Popover · Menu · Combobox · Drawer · AppShell · NavList · Pagination · Steps · Slider · SegmentedControl · CheckboxGroup · FilterChip · Text · Heading · Stack · Grid · DescriptionList · Kbd · CodeBlock · VisuallyHidden · Notice · Stat · StatusDot · Skeleton |
| **Fourth wave** | AlertDialog · AvatarGroup · CommandPalette · DateRangePicker · FileInput · MultiSelect · NumberInput · PasswordInput · SearchField · TimePicker · Timestamp · ToggleButton · Toolbar · Tree |

Plus a **Patterns** story set demonstrating: Login form, Signup, Settings with Tabs, Empty states, Confirmation flows, and a full Showcase.

## Run Storybook

```bash
npm install          # once, from the repository root
npm run storybook    # opens http://localhost:6006
```

Open http://localhost:6006 → sidebar → Primitives / or Patterns /.

## Run the website

```bash
npm run www          # landing page, http://localhost:5173
npm run portal       # client portal built only with Nito, http://localhost:5174/portal/
npm run build:site   # landing page + Storybook at /storybook/, into apps/www/dist
```

Vercel builds the same `build:site` output ([`vercel.json`](vercel.json)).

## For coding agents

Start with [`AGENTS.md`](AGENTS.md). Agents outside the repository can start with [`llms.txt`](llms.txt).

| Skill | What it does |
|---|---|
| `/nito-ui` | Builds a screen from Nito components |
| `/scaffold-component` | Adds or changes a component, contract first |
| `/audit-tokens` | Finds and fixes drift from tokens and contracts |
| `/record-decision` | Writes an ADR |
| `/review-ui` | Checks a finished screen against contracts, quality and taste |
| `/run-benchmark` | Tests how well agents build with Nito, and fixes what misleads them |
| `/figma-component` | Draws a component in Figma from its contract. Not run yet |

How agents score with Nito: [`docs/benchmark.md`](docs/benchmark.md).

[`.mcp.json`](.mcp.json) starts a small read-only MCP server with `find_component`, `get_contract`, `find_token` and `check_screen`. Your agent asks before it uses it the first time.

## Project layout

```
NITO_DS_BRIEF.md             the master brief
Roadmap.md                   date-by-date decision log

contracts/                   THE PRODUCT
  brand.md                   Layer 1 output
  prop-canon.json            axes registry + glossary
  component.schema.json      JSON Schema for every contract
  components/<Name>/         one contract per component (65 of them)
  conformance/               shared behaviors (dismissal, linear-navigation, overlay-positioning)

tokens/                      DTCG JSON → variables.css (npm run tokens)
  primitives.json            raw ramps
  semantic.json              decisions, dark + light
  variables.css              GENERATED, never hand-edit

packages/
  react/<Name>/              React implementation (65 components)

apps/
  storybook/                 workbench + published docs
  www/                       landing page, built from the real components and contracts

docs/
  ADR/                       20 Architecture Decision Records
  design/                    14 design records (accessibility, glass, metallic, etc.)
  quality.md, taste.md       rules and look, for people and agents generating UI

scripts/
  build-tokens.mjs           JSON → variables.css
  build-maps.mjs             contracts → component map, manifest, llms.txt; checks the skills
  mcp-server.mjs             the MCP server
  contracts-check.mjs        contracts valid, match the code, no raw values, spacing follows density
  a11y-check.mjs             axe-core, every story, both themes, popups open
  contrast-pairs.mjs         contrast measured on rendered pixels
  behavior-check.mjs         keyboard and focus tests

discovery-framework/         reusable DS questionnaire (fork for future DS)
```

## Checks

```bash
npm run storybook    # in one terminal; the browser checks read it
npm run check        # in another: tokens, types, contracts, apps, contrast, a11y, layout, behavior
```

`npm run check:www` audits the landing page the same way (needs `npm run www`).
`npm run check:portal` walks through the client portal and audits every page (needs `npm run portal`).

The browser checks use your installed Chrome (set `CHROME_PATH` for another Chromium).

- **axe-core** runs WCAG 2.0–2.2 A + AA rules on every story, in dark and light, at rest and with popups open. Stories are read from Storybook's index, so a new one is covered automatically.
- **Contrast** is measured on rendered pixels, because axe cannot judge text on glass over moving metal. Worst ratios are recorded, dated, in each contract. ([ADR 013](docs/ADR/013-measured-contrast-and-token-pipeline.md))
- **Layout**: 44px touch targets, no sideways scroll from 1440 down to 320px, nothing cut off when a reader widens the text spacing.
- **System**: the landing page and the portal use only Nito's components and tokens. ([ADR 016](docs/ADR/016-documented-rules-are-checked.md))
- **Behavior** drives real key presses: focus traps, grid navigation, type-ahead, timers.

Not covered: hover-state contrast, and testing with real screen readers. Open points per component are in each contract's `meta.needsReview`.

## Methodology

Built following **Elisa Castro's 4-phase roadmap** (Fundamentos → Primitivos → Compuestos → Patrones), synthesized with:

- **Cristian Morales Achiardi** — contracts-first architecture (`weave-ds-template`)
- **Diana Wolosin** — AI-ready DS in production (`quality.md` + `taste.md` pattern)
- **Ariakit** — hook-first behavior patterns (headless)
- **emcdanie's BELLA + CHIP** — AAA-minded AA, local-bridge pattern
- **IBM Carbon MCP** — capability matrix
- **Meta Astryx** — OKLCH generation (future)
- **thedesignsystem.guide** — build sequence + metrics framework

See [`references/Patterns-of-DS-and-References.md`](references/Patterns-of-DS-and-References.md) for decision provenance.

## What's next (not v1 yet)

- Screen reader pass (NVDA, VoiceOver)
- CI running `npm run check`
- A build step so `@nito/react` can be published
- Figma parity (Layer 6)
- Governance + v1 release (Layer 7)

## License

MIT — see [LICENSE](LICENSE).

---

Built by [Juan Gomez-Vara](https://github.com/juancodez).
