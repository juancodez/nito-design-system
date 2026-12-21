# ADR 011 — Primitive roadmap follows Elisa Castro's phased model

- **Status:** Accepted
- **Date:** 2026-12-20
- **Deciders:** Juan Gomez-Vara
- **Layer:** 3 (Component Contracts)
- **Supersedes:** The 10-primitive Tier-1 list in `NITO_DS_BRIEF.md` (which bundled all primitives into one undifferentiated batch)

---

## Context

NITO_DS_BRIEF originally proposed 30 components across 3 tiers:

- **Tier 1 (10 primitives):** Button, IconButton, Icon, Badge, Avatar, Spinner, Divider, Link, Tag, Kbd
- **Tier 2 (8 form):** TextField, TextArea, Checkbox, RadioGroup, Switch, Select, Slider, FormField
- **Tier 3 (12 complex):** Dialog, Popover, Tooltip, Menu, Accordion, Tabs, Toast, Combobox, Breadcrumb, Pagination, Progress, Card

This ordering comes from Radix / Ariakit / weave's taxonomy (primitives = anything stateless + visual). It is technically correct and shippable-feasible.

But it has a product problem: **after shipping all 10 "primitives," a consumer still cannot build a login form.** Icon + Badge + Avatar + Spinner + Divider + Link + Tag + Kbd produce zero screens on their own. The DS looks complete in Storybook and empty in a real product.

Elisa Castro's roadmap (see `references/elisa-castro/roadmap-ds.png`) reframes the phases to track **what you can ship with them**:

| Phase | Components | What a consumer can build |
|---|---|---|
| **Fase 0 — Fundamentos** | Color tokens, typography, spacing, icons | Nothing yet — groundwork |
| **Fase 1 — Primitivos** | Button, Input, Checkbox + Radio, Switch | A login form. A settings panel. A newsletter signup. |
| **Fase 2 — Compuestos** | Select, Date picker, Modal, Tabla | A full admin screen. A dashboard. |
| **Fase 3 — Patrones** | Formularios, Navegación, Estados vacíos, Confirmaciones | A full product. |

Elisa's Fase 1 = 4 components, all form-related. The payoff: Fase 1 delivery means a real screen ships. Icon / Badge / Avatar / Link are not absent — they move to later phases where their *adjacent* component (Avatar → Menu; Badge → Card; Link → Navegación) needs them.

## Decision

**Nito adopts Elisa Castro's 4-phase roadmap.** The old Tier-1/2/3 flat list in NITO_DS_BRIEF is superseded.

### Phased component order

**Fase 0 — Fundamentos** (already complete — Layer 2)
- Color tokens, typography, spacing, radius/density, motion, iconography, glass, metallic

**Fase 1 — Primitivos** (current — Layer 3)
1. **Button** ✅ (contract v0.2.0 + React v0.1.0 — shipped 2026-12-20)
2. **Input** (TextField equivalent)
3. **Checkbox** + **Radio** (shared behavior)
4. **Switch**

**Fase 2 — Compuestos**
5. **Select**
6. **Date picker**
7. **Modal** (Dialog)
8. **Tabla**

**Fase 3 — Patrones**
9. **Formularios** (FormField composition)
10. **Navegación** (Breadcrumb + Tabs + Menu)
11. **Estados vacíos**
12. **Confirmaciones** (Toast + confirmation Dialog pattern)

### What happened to the other old-Tier-1 primitives

- **IconButton** — ships alongside Button as a near-twin; stays in Fase 1 as `1b`. Reason: Button delegates all icon-only use cases to it, so Button is incomplete without it.
- **Icon** — token-level, not a primitive. Wrapper lives in `packages/react/Icon/` but has no contract of its own (it's a thin paint-applier per ADR 005).
- **Spinner** — ships inline as part of Button's loading state (already embedded). Gets promoted to a standalone component only if `<Spinner>` is needed outside Button (e.g. page-level loading).
- **Badge, Avatar, Divider, Link, Tag, Kbd** — move to the phase where a composite consumer demands them:
  - Avatar → Fase 3 (Navegación needs it in user menus)
  - Badge, Tag → Fase 3 (lists, status indicators)
  - Divider → Fase 2 (needed inside Select, Menu)
  - Link → Fase 1b, after Button (completes the action family)
  - Kbd → deferred post-v1 (purely documentation; no product-critical use)

### Non-goal

This ADR does NOT change the component contracts themselves. Button's v0.2.0 contract stands. It changes the **order** and **batching** of future contracts, and the acceptance criterion for calling a phase "done" (a shippable artifact exists, not a count of files).

## Consequences

**Positive:**
- Every phase delivery is demoable to a non-technical stakeholder.
- Portfolio value: "Nito ships login forms by Fase 1" beats "Nito has 10 stateless primitives."
- Klaro (first consumer) gets usable components in a shorter path — Input is the bottleneck for Klaro forms right now.

**Negative:**
- The Storybook catalog looks less "complete" at Fase 1 (4 components vs 10). Mitigate with phase labels in Storybook navigation.
- Someone comparing Nito to shadcn/ui at Fase 1 sees a smaller surface. Fine — Fase 1 is explicitly "can you build a form," not "do you have a component zoo."

**Neutral:**
- `NITO_DS_BRIEF.md` needs updating to point at this ADR instead of carrying the flat tier list. Tracked as a follow-up; low priority.

## Contract

| Artifact | Path |
|---|---|
| Elisa source | `references/elisa-castro/roadmap-ds.png` |
| Supersedes | `NITO_DS_BRIEF.md` — Tier-1/2/3 flat list |
| Shipped (Fase 1 #1) | `contracts/components/Button/Button.contract.json` + `packages/react/Button/` |
| Next | `contracts/components/Input/Input.contract.json` (Fase 1 #2) |
