# Design direction — Nito

How screens built with Nito should look and behave — **one record per design concern**.

A record states **intent** (what a person should perceive), the **principles** that deliver it, how to **check each one**, and what is **ruled out**. It points at the component contract or token group that carries each principle.

**A design record never decides architecture.** When a principle can only be carried by changing a schema, the record raises it as an open question and the decision goes to an ADR.

**Start with [`design-priorities.md`](./design-priorities.md).** It holds the brief, the order principles yield in when they conflict, and the create/review procedures.

---

## How this differs from the ADRs and the tokens

| Directory | Holds | Answers |
|---|---|---|
| `docs/design/` | design direction for what is built with Nito (principles) | how should a screen look? |
| [`docs/ADR/`](../ADR/) | structural decisions about the system and its machinery | how is the system built? |
| [`tokens/`](../../tokens/) | the actual values (W3C DTCG JSON) | what is the number? |

A design record never pins a token value. Tokens live in `tokens/`.

---

## Reading a record

- **Status** — `Draft` until reviewed, then `Current`
- **Principles** are numbered `DR1...DRn` and citable as `<record>/DRn` (e.g. `typography/DR3`)
- **Checks** say how to verify each principle, written so an agent can run them
- **In this system** names the contract or token group that carries each principle
- **Open questions** (`OQn`) are undecided on purpose: written down rather than guessed
- **Boundary** names what the record leaves to other owners

Numbers in these records are **review targets** — starting points that evidence from real use can override, except accessibility minimums.

---

## The records

### Top-level

| Record | Owns | Status |
|---|---|---|
| [design-priorities](./design-priorities.md) | the brief + conflict order + review procedures | ✅ Current |
| [accessibility](./accessibility.md) | AAA-minded AA floor + glass-aware contrast rules + worst-ground-wins | ✅ Current |

### Universal design principles

| Record | Owns | Status |
|---|---|---|
| [visual-hierarchy](./visual-hierarchy.md) | emphasis rules + hierarchy-to-metal mapping | ✅ Current |
| [spatial-hierarchy](./spatial-hierarchy.md) | whitespace, proximity, rhythm, spacing scale | ✅ Current |
| [form-and-layering](./form-and-layering.md) | depth via glass, 5 elevation levels, target size | ✅ Current |
| [consistency](./consistency.md) | shared axes, value glossary, divergence tracking | ✅ Current |
| [motion](./motion.md) | 4 durations + 5 Nito curves (incl. signature glass spring) | ✅ Current |
| [typography](./typography.md) | Outfit + 1.25 scale + per-step line-heights (verify vs Elisa PDF) | ✅ Current |

### Nito identity records

| Record | Owns | Status |
|---|---|---|
| [glass-treatments](./glass-treatments.md) | 🔒 3 glass roles × 4 states × over-image variant | ✅ Current (recipes to tune visually) |
| [metallic-treatments](./metallic-treatments.md) | 🔒 Chrome + Gold with per-role edge thickness | ✅ Current (gradients to tune visually) |
| [radius-and-density](./radius-and-density.md) | 🔓 6 radius steps + 3 density presets | ✅ Current |
| [iconography](./iconography.md) | consumer brings library (MCP or repo clone); Nito paints metallic | ✅ Current |

---

## Adding or changing a record

Copy [`_template.md`](./_template.md) to `<kebab-concern>.md`, fill every section. Split a concern into its own record when it has a different owner or changes for different reasons.

---

## Visual references

Source material (videos, moodboards, screenshots) lives in [`./reference/`](./reference/). Record anything you cite — a glass treatment inspired by a specific video should link to that video in `./reference/`, not a URL that will 404.
