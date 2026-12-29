# Layer 2 — Token Discovery

> **Goal:** Convert Layer 1's brand contract into concrete design principles (`docs/design/*.md`) and concrete token values (`tokens/*.json`).

**Time budget:** 3–4 sessions of ~1h each. Don't try to answer everything in one sitting — answer section by section, in dependency order.

**Blocks:** Layer 3 (component contracts) and everything downstream.

**Produces:**
- `docs/design/*.md` — 11 records filled in
- `tokens/primitives.tokens.json` — raw ramps (W3C DTCG)
- `tokens/semantic.tokens.json` — role tokens (locked + open subtrees)
- `tokens/variables.css` — generated output
- `tokens/build.mjs` — Style Dictionary runner
- ADRs 004–00X for non-obvious decisions

---

## Section order (dependency-based)

Each section fills one or two design records + contributes to the token files. Don't skip ahead — later sections depend on earlier decisions.

| § | Fills | Blocks |
|---|---|---|
| A | `design-priorities.md` | B–L |
| B | `accessibility.md` | D, F, J |
| C | `tokens/primitives.tokens.json → color.*` + `color-palette-decisions` (new record if needed) | D, D' |
| D | `glass-treatments.md` + `tokens/semantic.tokens.json → glass.*` | E, F, L |
| D' | `metallic-treatments.md` + `tokens/semantic.tokens.json → metallic.*` | L |
| E | `form-and-layering.md` + `tokens/semantic.tokens.json → elevation.*` | — |
| F | `typography.md` + `tokens/primitives.tokens.json → font.*` | — |
| G | `spatial-hierarchy.md` + `tokens/primitives.tokens.json → space.*` | H |
| H | `radius-and-density.md` + `tokens/primitives.tokens.json → radius.* + density presets` | — |
| I | `motion.md` + `tokens/primitives.tokens.json → motion.*` | — |
| J | `iconography.md` + `icons/` setup | — |
| K | `visual-hierarchy.md` | — |
| L | `consistency.md` + `contracts/prop-canon.json` | Layer 3 |

---

## Section A — Design priorities

**Fills:** `docs/design/design-priorities.md`

**Starter position:** Adopt weave's DR1–DR8 verbatim, adjusting only DR2's conflict order if Nito disagrees.

### Questions

1. **Is weave's conflict order correct for Nito?**
   `(1) accessibility/legibility → (2) clarity of purpose → (3) hierarchy/reading order → (4) consistency/unity → (5) visual interest/variety`
   - Adopt verbatim | Modify
2. **Does "structure → systems → surface → motion" match Nito's review flow?** (Yes / tune)
3. **What is Nito's two-sentence brief that goes at the top?** (Reuse Layer 1's promise or write a design-specific one)

**Review targets table — pre-aggregate these from the other records as they are filled.**

---

## Section B — Accessibility floor

**Fills:** `docs/design/accessibility.md`

### Questions

1. **WCAG target** — Confirmed at AA (already in brand.md). Any exceptions?
2. **Hit area minimum** — 24×24 (WCAG 2.5.8) or bigger default?
3. **Focus ring policy** — Always double-ring over glass? Single over solid? What's the default stack?
4. **Reduced-transparency fallback** — When `prefers-reduced-transparency: reduce`, what replaces glass? Solid surface from `tokens/semantic.tokens.json → solid-fallback.*`?
5. **Keyboard conventions** — Follow Ariakit's `data-focus-visible` approach? Custom?
6. **Opt-in high-contrast** — Ship a `data-contrast="high"` mode in v1 or defer to v2?

---

## Section C — Color system (primitives)

**Fills:** `tokens/primitives.tokens.json → color.*` + possibly a new `color-palette.md` record

### Questions

1. **Color space** — OKLCH (perceptually uniform, like Astryx/BELLA) or sRGB hex? **Recommend OKLCH.**
2. **Neutral ramp** — How many steps? (Radix uses 12 per shade; BELLA uses 21)
3. **Brand accent** — Is there one? Or does Nito use metallic accents only (no "brand color")?
4. **Semantic colors** — Red (danger), yellow (warning), green (success), blue (info). Which to ship?
5. **Metallic palette** — Chrome + gold + silver, or just chrome?
6. **Mode behavior** — When light/dark toggle, do metals shift (gold in dark = warmer gold, in light = cooler gold)?

---

## Section D — Glass treatments (🔒 LOCKED identity)

**Fills:** `docs/design/glass-treatments.md` + `tokens/semantic.tokens.json → glass.*`

### Questions

1. **How many glass roles?**
   Proposed starter: `subtle` / `medium` / `strong` (3 levels of blur + opacity)
2. **Per role, what are the ingredients in light mode?**
   - Background color + opacity
   - Backdrop blur (px)
   - Border (color, width, treatment)
   - Inner highlight (color, opacity, placement)
   - Reflection (yes/no, recipe)
3. **Per role, what are the ingredients in dark mode?** (Same five)
4. **Glass over images** — Does glass behave differently over a photo vs over a solid surface? (Likely yes — need a rule)
5. **Max glass stack depth** — 2 levels (glass on glass) or 3?
6. **Performance cap** — How many glass surfaces on screen before we flag performance?

### Supporting artifact
- `docs/design/reference/button-exemples.mp4` — the canonical glass-liquid reference

---

## Section D' — Metallic treatments (🔒 LOCKED identity)

**Fills:** `docs/design/metallic-treatments.md` + `tokens/semantic.tokens.json → metallic.*`

### Questions

1. **Which metals ship in v1?** (chrome / gold / silver / copper — pick the set)
2. **Per metal, what are the gradient stops?** (3 stops minimum: highlight → mid → shadow)
3. **Per metal, light-mode and dark-mode variants?**
4. **Edge thickness** — 1px / 2px / variable per component size?
5. **Where are metals used?** (border-only? highlight-only? solid surface for special components?)
6. **Focus ring metal** — Does the focus ring use a metal, or a brand color, or a neutral high-contrast color?

---

## Section E — Form and layering

**Fills:** `docs/design/form-and-layering.md` + `tokens/semantic.tokens.json → elevation.*`

### Questions

1. **How many elevation levels?** (base / card / dialog / popover / toast — 4 or 5 levels)
2. **Per level, what's the glass recipe?** (Points back to glass-treatments.md)
3. **Shadow or no shadow under glass?** (Glass usually doesn't need shadow — the blur + highlight gives depth)
4. **Target size minimum** — 24×24 (WCAG floor) or 44×44 (Apple HIG)? Confirm per component size.

---

## Section F — Typography

**Fills:** `docs/design/typography.md` + `tokens/primitives.tokens.json → font.*`

### Questions

1. **Primary typeface** — Inter, Geist, SF Pro Display, Figtree, custom? (Must pair with glass + metallic — needs good legibility over blur)
2. **Secondary typeface** — Mono family for code tokens? (JetBrains Mono / Geist Mono / none)
3. **Type scale ratio** — 1.2 (dense UI) or 1.33 (editorial) or custom?
4. **How many steps in the scale?** (e.g. 10–16 steps from caption to display)
5. **Weight set** — Which weights ship? (400 / 500 / 600 / 700 is a common four)
6. **Minimum weight over glass** — No lighter than 500 over glass (recommendation)?
7. **Line-height ratios** — Body 1.5, headings 1.15 (weave's targets)?

---

## Section G — Spatial hierarchy (spacing)

**Fills:** `docs/design/spatial-hierarchy.md` + `tokens/primitives.tokens.json → space.*`

### Questions

1. **Base unit** — 4px (default) or 8px?
2. **Scale type** — Linear (0/4/8/12/16/20/24) or t-shirt (xs/s/m/l/xl) or hybrid?
3. **Number of steps** — 10–12 is standard
4. **Negative space allowed?** (Not usually, but some systems ship it for pulling things in)

---

## Section H — Radius and density (🔓 OPEN ergonomics)

**Fills:** `docs/design/radius-and-density.md` + `tokens/primitives.tokens.json → radius.* + tokens/semantic.tokens.json → density.*`

### Questions

1. **Radius scale** — e.g. `0 / 4 / 8 / 12 / 16 / 24 / full` — what's Nito's default step list?
2. **Default radius** — What value for `radius.md` (the default radius most components inherit)?
3. **Density presets** — compact + default + spacious (3) or more?
4. **Default row height per density** — e.g. default = 40px, compact = 32px, spacious = 48px
5. **How consumers override** — Document the CSS variable override pattern in an ADR?

---

## Section I — Motion

**Fills:** `docs/design/motion.md` + `tokens/primitives.tokens.json → motion.*`

### Questions

1. **Duration scale** — fast (100ms) / default (200ms) / slow (400ms) — or more granular?
2. **Easing curves** — standard-in / standard-out / standard-in-out / sharp-out — which set?
3. **Reduced motion behavior** — Transitions become instant, or 50ms? Animations disabled or crossfade only?
4. **Glass highlight response** — Does the specular highlight shift on click/hover? If yes, what's the spec?
5. **Entrance animations** — Nito defaults to none / fade / slide? (Consumer can opt in)

---

## Section J — Iconography

**Fills:** `docs/design/iconography.md` + `icons/` setup

### Questions

1. **Library choice** — Lucide (default), Phosphor (variant weights), both (SD-Design-System pattern), or custom?
2. **Stroke weight** — 1.5px / 2px minimum (to survive glass blur)
3. **Size scale** — e.g. 14 / 16 / 20 / 24 / 32 — tied to component size axis?
4. **Icon color** — `currentColor` (inherits text color) or dedicated token?
5. **Glyph style** — Line (outline) / solid (fill) / mixed?

---

## Section K — Visual hierarchy

**Fills:** `docs/design/visual-hierarchy.md`

### Questions

1. **Default Button hierarchy** — primary or secondary? (weave defaults to secondary to avoid "every button shouts")
2. **Rule for primary action per view** — One per view (standard) or one per section?
3. **Emphasis mechanisms allowed** — Color + weight + size + position. Which carries most weight for Nito?
4. **Glass compensation rule** — How much more contrast does a glass surface need vs a solid surface? (e.g. +1 ramp step)

---

## Section L — Consistency

**Fills:** `docs/design/consistency.md` + `contracts/prop-canon.json`

### Questions

1. **Canonical axes for v1** — size / hierarchy / variant / color / status / orientation / placement — what's the final list?
2. **Canonical values per axis** — fill the prop-canon.json glossary (e.g. `neutral` not `default`, `danger` not `error`)
3. **Boolean naming convention** — bare adjective (`disabled`) not `is*` / `has*`?
4. **Drift report policy** — a divergence fails the build, or reports only?

---

## Section M — Decisions unlocked → ADRs

As each section produces non-obvious decisions, log them as ADRs:
- **ADR 004** — likely: OKLCH color space adoption
- **ADR 005** — likely: glass recipe architecture (role-based, not property-based)
- **ADR 006** — likely: metallic palette selection
- **ADR 007** — likely: density preset mechanism (CSS var override)
- **ADR 008** — likely: typography choice + why it pairs with glass

---

## Workflow per section

1. Open the section in this file
2. Answer the questions in the matching `.answers.md` file (`Layer-2-Section-A.answers.md`, etc.)
3. Port the answers into the matching `docs/design/*.md` record (filling the `_[Layer 2 to fill]_` placeholders)
4. If the section produces token values, add them to `tokens/primitives.tokens.json` or `tokens/semantic.tokens.json`
5. If a decision is non-obvious or load-bearing, write the ADR
6. Move to the next section

---

## When Layer 2 is done

- All 11 design records are `Status: Current`
- `tokens/primitives.tokens.json` + `tokens/semantic.tokens.json` are populated
- `tokens/variables.css` generates cleanly from Style Dictionary
- ADRs 004–00X are written
- Then open `Layer-3-Component-Discovery.md`
