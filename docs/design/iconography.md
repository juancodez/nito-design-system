# Iconography

- **Status:** Current
- **Owns:** icon style treatment, library integration policy, sizing, usage rules. **Nito does not ship icon glyphs — consumers bring the library.**
- **Contracts:** Icon contract (wrapper/styler) + every contract with `iconStart` / `iconEnd` slots

---

## Intent

Nito brings components, not icons. Consumers bring their own icon library (Lucide, Phosphor, or custom); Nito provides the visual treatment that makes those icons feel like Nito — a metallic paint pass that pairs them with the glass surfaces they sit on.

Icons in Nito are supporting cast, not stars. They clarify a label or occupy a role (chevron, close, search) — they do not carry decoration.

---

## Principles

- **DR1 — Nito does not ship icon glyphs.** Consumers load their own library. This keeps Nito agnostic (works with any icon set the product already uses) and small (no 2000-glyph payload).
- **DR2 — Nito's `Icon` component is a styled wrapper.** It accepts any valid React node (a Lucide `<Plus />`, a Phosphor `<MagnifyingGlass />`, an inline SVG) and applies Nito's metallic paint — stroke adjustment, metallic gradient fill where appropriate, the system's light/dark awareness.
- **DR3 — Icons never carry meaning alone.** An icon-only button needs an `aria-label`. Nito documents this requirement but does not enforce it — see [accessibility/DR16](./accessibility.md) + Section B-OQ3.
- **DR4 — Stroke weight must survive glass blur.** Prefer 1.5–2px strokes over 1px. Line icons below 1.5px disappear when placed over `strong` glass. Nito's metallic paint can thicken strokes slightly if the source library ships 1px — but the consumer's library choice matters.
- **DR5 — One library per product.** A consumer picks Lucide OR Phosphor OR their own set — never a mix. Nito's styling paint works on any of them, but mixing libraries within a product looks incoherent.
- **DR5a — Library integration via MCP or repo clone.** Nito does not endorse a specific library. Two integration paths:
  - **MCP** — consumer's AI loads an icon library via MCP (Lucide MCP, Phosphor MCP, or a custom icon-serving MCP). The AI then wires the glyphs into Nito's `Icon` wrapper.
  - **Repo clone** — `gh repo clone <library-repo>` or `npm install <library-package>` in the consumer project. Standard dependency management.
  - Nito's `icons/` folder documents example wiring patterns for both paths, but ships no glyphs itself.
- **DR6 — Icon sizes bind to component size axes.** `size="s"` → 16px icons, `size="m"` → 20px, `size="l"` → 24px. The host component's size axis drives the icon size; icons rarely set their own size.
- **DR7 — Metallic treatment is theme-aware.** The metallic paint shifts with mode: in light mode, icons lean toward the mid-to-dark end of the chrome/gold/silver gradient; in dark mode, they lean toward the highlight end. Preserves contrast in both modes.

---

## Checks

| Principle | Target | How to check |
|---|---|---|
| DR1 | no icon glyph files in Nito's `icons/` folder | folder lint |
| DR2 | `Icon` component accepts any React node | React propTypes/TS |
| DR3 | icon-only components document `aria-label` requirement in contract | contract linter |
| DR4 | metallic-painted icons pass 3:1 vs their surface | `scripts/contrast-pairs.mjs` for sample Lucide icons |
| DR6 | host `size` axis drives icon size | contract audit |

### Review targets

| Check | Target |
|---|---|
| Icon stroke weight (recommended) | 1.5–2px |
| Icon size — size S | 16px |
| Icon size — size M | 20px |
| Icon size — size L | 24px |
| Metallic paint contrast vs surface | ≥ 3:1 |

---

## In this system

- `Icon` component wrapper → `packages/react/src/components/Icon/`
- Metallic paint styling → `tokens/semantic.tokens.json → metallic.icon.*`
- Size binding to host → each host contract (`Button`, `IconButton`, etc.) declares icon size per `size` axis
- Library integration docs → `docs/design/reference/` (future: example wiring for Lucide + Phosphor)

---

## Don't

- Ship icon glyphs in `icons/` — that folder documents integration patterns, not source
- Mix two libraries in one product
- Use an icon below 1.5px stroke over glass
- Use an icon where a label would be clearer (icon-only buttons are the exception that needs `aria-label`)
- Hardcode an icon size — read from the host component's size axis

---

## Open questions

- **OQ1 — Which libraries ship an integration example in v1.** _[Layer 2 — Lucide is the default (open, consistent, 1.5px strokes). Phosphor as a variant-weight alternative. Any others?]_
- **OQ2 — Can metallic paint be disabled per icon.** _[Layer 2 — a consumer may want a flat icon in one place. Add a `paint="flat"` prop, or require consumers to bypass the `Icon` wrapper?]_
- **OQ3 — Icon color in text contexts.** _[Layer 2 — should an icon inside text inherit `currentColor` or always use the metallic paint? Likely `currentColor` for inline, metallic only in interactive contexts.]_

---

## Boundary

This record owns icon styling direction and integration policy. The `Icon` component API lives in `contracts/components/Icon/Icon.contract.json`. The metallic paint recipe lives in `metallic-treatments.md`. The size axis values live in each host component's contract.
