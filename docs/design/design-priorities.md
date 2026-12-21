# Design priorities

- **Status:** Current
- **Owns:** the brief every design starts from, the order principles yield in when they conflict, and the create/review procedures
- **Contracts:** every contract in `contracts/components/` — this record ranks concerns, it does not replace any

---

## Intent

Nito ships a signature liquid-glass identity with metallic accents, meant for products that want a futuristic look without rebuilding one from scratch. Every screen built with Nito should feel composed from the same material: glass surfaces that respect their backdrops, metallic edges that mark hierarchy, and typography that stays legible over both — the records in this folder exist to keep that discipline when a screen gets complex.

The principles in the other records are tools for judgement, not a checklist to apply everywhere. Applied without knowing what a screen is for, they put emphasis, hierarchy and movement in the wrong places. This record fixes three things: what has to be known before any principle is applied, the order principles yield in when they conflict, and the procedure for making or reviewing a design. Every other record is reached from here.

---

## Principles

- **DR1 — Start from the brief.** Before applying any principle, the author MUST know, or state as an assumption:
  1. the purpose of the piece, and who it is for;
  2. the intended focal points, in order of importance;
  3. where the eye should land first, where it moves next, and where it ends — usually an action;
  4. whether this is a new design or a review or refinement of an existing one;
  5. the fixed constraints — brand system, platform, accessibility requirements, content that cannot change.

  The rest of this directory calls these answers **the brief**. When they are not available, the assumptions MUST be written down before work continues.

- **DR2 — Conflicts resolve in a fixed order.** When two principles pull against each other, protect, in order:
  1. **accessibility and legibility** (see [accessibility](./accessibility.md) — AAA-minded AA);
  2. **clarity of purpose and focal point**;
  3. **hierarchy and reading order**;
  4. **consistency and unity**;
  5. **visual interest and variety**.

  The usual tensions in Nito are glass-identity richness against text legibility (accessibility wins), one more metallic accent against hierarchy clarity (clarity wins), and a signature flourish against the system's consistency (consistency wins). A decision that favours one side MUST name the tension and say which side it favoured and why.

- **DR3 — Structure, then systems, then surface, then motion.** A design SHOULD be made, and reviewed, in that order: grouping and hierarchy first; then the spacing scale, type scale, palette and component styles; then contrast, typography and alignment; motion last. Polish on a screen whose structure is wrong is wasted.

- **DR4 — Change one property at a time.** A fix MUST change one property. Changing size, colour and position together to solve one problem usually creates another, and hides which change worked.

- **DR5 — Judged at real size, rendered.** Type, spacing and contrast MUST be judged at the size and on the devices they will be seen on. A value can be correct and still look wrong. Nito's glass tokens shift with mode — judge in both light and dark modes before approving.

- **DR6 — A broken rule may be the point.** Asymmetry, a broken pattern or extra contrast is often intentional — Nito's signature is the place where glass "breaks" ordinary flat UI. A reviewer MUST ask before "fixing" one.

- **DR7 — A finding names its consequence.** Every review finding MUST be written as location → principle → consequence → fix. A finding with no consequence for the people using the design is a preference, and MUST be labelled as one.

- **DR8 — Numbers are starting points.** The thresholds in these records are where to start, not laws. Evidence from people using the design overrides them — **except accessibility minimums**, which DR2 puts first (and see [accessibility/DR1–DR3](./accessibility.md)).

---

## Checks

### Procedure — creating a design

1. Confirm the brief (DR1).
2. Define the structure: group content with proximity and common region, then set the hierarchy so the reading order matches the intended order — [`spatial-hierarchy`](./spatial-hierarchy.md), [`visual-hierarchy`](./visual-hierarchy.md).
3. Set up systems before details — a spacing scale, a type scale, a small palette, one set of component styles — [`consistency`](./consistency.md), [`typography`](./typography.md), [`radius-and-density`](./radius-and-density.md).
4. Apply Nito's identity last among systems: glass surfaces and metallic accents — [`glass-treatments`](./glass-treatments.md), [`metallic-treatments`](./metallic-treatments.md). The identity is the last thing to add, the first thing to check in review.
5. Apply contrast and emphasis only to the intended focal points — [`visual-hierarchy`](./visual-hierarchy.md). Verify contrast against the glass surface, not against whatever is behind it ([accessibility/DR2 — worst-ground-wins](./accessibility.md)).
6. Set typography: line length, line height, weight, case, alignment — [`typography`](./typography.md). Avoid weights below 500 over glass.
7. Add motion last, and only where it explains change or directs attention — [`motion`](./motion.md).
8. Run the review below on the result and fix what fails before presenting.

### Procedure — reviewing or refining a design

1. Confirm the brief (DR1).
2. Record a first impression: where the eye lands first, and what the piece seems to be for. Compare that with the brief.
3. Structure — grouping, hierarchy, reading order: [`spatial-hierarchy`](./spatial-hierarchy.md), [`visual-hierarchy`](./visual-hierarchy.md).
4. Systems — spacing, type, colour, component consistency, radius and density: [`consistency`](./consistency.md), [`radius-and-density`](./radius-and-density.md).
5. Identity — glass surfaces applied correctly, metallic accents used sparingly, contrast preserved against glass (not through it): [`glass-treatments`](./glass-treatments.md), [`metallic-treatments`](./metallic-treatments.md), [`accessibility`](./accessibility.md).
6. Surface — contrast, typography, alignment: [`typography`](./typography.md), [`form-and-layering`](./form-and-layering.md).
7. Motion, if any: [`motion`](./motion.md).
8. Report in the format below. When refining, change the highest-impact issues first and leave everything else as it is (DR4).

### Review targets

Each target is owned by the record linked beside it; this table only collects them. **Accessibility targets are floors, not starting points.**

| Check | Target | Owner |
|---|---|---|
| Body text contrast | at least 7:1 (AAA) | [accessibility](./accessibility.md) |
| Accent text on accent surface | at least 4.5:1 (AA) | [accessibility](./accessibility.md) |
| Non-text contrast (border, icon, focus ring) | at least 3:1 (AA) | [accessibility](./accessibility.md) |
| Touch target minimum | at least 44×44 px | [accessibility](./accessibility.md) |
| Max page zoom supported | 200% at 1280×1024 | [accessibility](./accessibility.md) |
| Glass surface AA in both modes | required | [glass-treatments](./glass-treatments.md) |
| Metallic edge contrast | at least 3:1 vs adjacent | [metallic-treatments](./metallic-treatments.md) |
| Line length, body text | about 45 to 75 characters | [typography](./typography.md) |
| Line height, body text | about 1.4 to 1.6 | [typography](./typography.md) |
| Line height, large headings | about 1.1 to 1.2 | [typography](./typography.md) |
| Type scale ratio | about 1.2 dense UI, 1.33 or more editorial | [typography](./typography.md) |
| Distinct text sizes per screen | 3 or 4 | [typography](./typography.md) |
| Font families | 1 or 2 | [typography](./typography.md) |
| Font weights | 2 or 3 (minimum weight over glass: 500) | [typography](./typography.md) |
| Small UI motion | about 150 to 300 ms | [motion](./motion.md) |
| Feedback after input | within about 100 ms | [motion](./motion.md) |
| List stagger | about 20 to 50 ms per item | [motion](./motion.md) |

### Reporting format

1. **Context.** The brief, or the assumptions made in its place (DR1).
2. **Strengths.** What works and should be kept.
3. **High-impact issues.** Anything that blocks understanding, use or access — unreadable text, a missing or wrong focal point, a confusing reading order, a glass treatment that fails AA.
4. **Refinements.** Polish and consistency.
5. **Open questions.** Anything that needs more context.

A weak finding: _"The glass feels too much."_ A strong one (DR7): _"The hero's glass panel (location) uses the `strong` recipe over a photo backdrop (principle: glass-treatments DR4 — worst-ground-wins), so body text drops to 3.8:1 — fails AA (consequence). Switch to the `medium` recipe or back the panel with the solid-fallback layer (fix)."_

---

## In this system

| Principle | Carried by |
|---|---|
| DR2.1 (accessibility first) | Every contract's `a11y` section + `scripts/contrast-pairs.mjs` + [accessibility/DR1–DR3](./accessibility.md) |
| DR4 (change one property) | Contract axes: a component varies only along the axes its contract declares, so a fix is a change to one axis value, not a restyle |
| DR5 (judged at real size) | React sandbox at `apps/react-sandbox/`, WC sandbox at `apps/wc-sandbox/`, Storybook at `apps/storybook/`, Figma source (see `.figma/README.md`) |
| DR1, DR3, DR6, DR7, DR8 | Review practice — not mechanical |

---

## Don't

- Apply a principle before the brief is known or assumed in writing.
- Polish a screen whose focal point or reading order is still wrong (DR3).
- Fix one problem by changing several properties at once (DR4).
- Judge type or spacing zoomed out on a canvas instead of at real size, in the mode it will ship in (DR5).
- Report a preference as an issue (DR7).
- Treat accessibility as a review target rather than a floor (DR8 exception, DR2.1).

---

## Open questions

- **OQ1 — Which checks become gates in CI.** Contrast, distinct text sizes, line height and duration ranges are computable once tokens exist; grouping, focal point and eye path stay human review. Nothing is gated until a clean baseline exists — see the enforcement rules in [`AGENTS.md`](../../AGENTS.md).
- **OQ2 — Mode-switching review discipline.** Nito ships both light and dark from day one. Does review require both modes side-by-side, or is in-mode review enough with a mode-switch spot-check? (Current working rule: side-by-side for identity records, in-mode for others.)

---

## Boundary

This record ranks concerns and holds the procedures. Each concern's rules live in its own record; this one does not restate them. Token values belong in `tokens/`, not here.
