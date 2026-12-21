# Nito Design System

> Signature liquid-glass identity you can't accidentally break, with edges and density you can tune without leaving the system.

Nito is a **contract-first, AI-ready design system** with a locked glass + metallic visual identity. 14 components, all rendering live in Storybook, all passing WCAG 2.1 AA + 2.2 AA.

![Nito Button hierarchies](apps/storybook/screenshots/dark-hierarchies.png)

## Why Nito is different

- **Identity is LOCKED.** The glass + metallic look isn't a theme — it's baked in. A consumer cannot accidentally break the Nito look. ([ADR 001](docs/ADR/001-identity-locked-ergonomics-open.md))
- **Ergonomics are OPEN.** Radius, spacing, density — tunable via CSS custom properties. ([ADR 010](docs/ADR/010-radius-density-override-mechanism.md))
- **Dual glass from day 1.** Light + dark modes behave fundamentally differently. ([ADR 002](docs/ADR/002-dual-glass-theming.md))
- **Metallic rim technique.** 9-stop gradient + ::before plate inset — the "border" is a sliver of a 9-stop gradient, not a flat colored line. ([ADR 012](docs/ADR/012-metallic-rim-via-gradient-under-inset.md))

## What's in the box (14 components)

| Phase | Components |
|---|---|
| **Fase 1 — Primitivos** | Button · IconButton · Input · Checkbox · Radio · RadioGroup · Switch |
| **Fase 2 — Compuestos** | Select · DatePicker · Dialog · Table |
| **Fase 3 — Patrones** | FormField · Tabs · EmptyState · Toast |

Plus a **Patterns** story set demonstrating: Login form, Signup, Settings with Tabs, Empty states, Confirmation flows, and a full Showcase.

## Run Storybook

```bash
cd apps/storybook
npm install          # ~45s first time
npm run storybook    # opens http://localhost:6006
```

Open http://localhost:6006 → sidebar → Primitives / or Patterns /.

## Project layout

```
NITO_DS_BRIEF.md             the master brief
Roadmap.md                   date-by-date decision log

contracts/                   THE PRODUCT
  brand.md                   Layer 1 output
  prop-canon.json            axes registry + glossary
  component.schema.json      JSON Schema for every contract
  components/<Name>/         one contract per component (14 of them)
  conformance/               shared behaviors (dismissal, linear-navigation)

tokens/                      DTCG primitives → variables
  nito.preview.css           starter tokens (pending Style Dictionary)

packages/
  react/<Name>/              React implementation (14 components)

apps/
  storybook/                 workbench + published docs

docs/
  ADR/                       12 Architecture Decision Records
  design/                    12 design records (accessibility, glass, metallic, etc.)

scripts/
  a11y-check.mjs             axe-core audit — 0 WCAG violations across ~100 stories

discovery-framework/         reusable DS questionnaire (fork for future DS)
```

## A11y

Every component passes `node scripts/a11y-check.mjs` — WCAG 2.1 AA + 2.2 AA via axe-core 4.10, run against every story headlessly. See [AGENTS.md](AGENTS.md) for the per-component gate.

The audit records 0 violations across 14 components. Incomplete findings (color-contrast through transparent glass over gradients) are explicitly deferred to a future `scripts/contrast-pairs.mjs`.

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

- `scripts/contrast-pairs.mjs` — measure contrast through semi-transparent plate
- Style Dictionary pipeline (replace `tokens/nito.preview.css`)
- Light theme tuning
- Viewport-flip positioning for Select / DatePicker panels (floating-ui)
- Figma parity (Layer 6)
- Governance + v1 release (Layer 7)

## License

MIT — see [LICENSE](LICENSE).

---

Built by [Juan Gomez-Vara](https://github.com/juancodez).
