# ADR 009 — Metallic treatment architecture (Chrome + Gold, per-role edge thickness)

- **Status:** Accepted
- **Date:** 2026-12-18
- **Deciders:** Juan Gomez-Vara
- **Layer:** 2 (Tokens) — Section D'

---

## Context

Nito ships metals as the accent (per ADR 007 — no brand color; metallic is the accent). The concrete decisions about which metals, how they're structured, and where they appear:

- **How many metals?** Each metal is an authored gradient tuned per mode. Each adds 12 primitive color tokens (3 stops × 2 modes × 2 metals = 12 if we ship 2; 24 if we ship 4).
- **Where do metals appear?** Metals are visually loud. Too many surfaces dilutes the identity.
- **How do metals scale?** Fixed width across all components, or tied to a role/size axis?
- **What does the focus ring do?** Chrome, gold, or neutral?

## Decision

Nito ships **chrome + gold** as its two metals in v1.

**Chrome — the default voice:**
- Used on every glass edge (Subtle / Medium / Strong roles, per ADR 008)
- Used as the Icon component's default paint (per ADR 005)
- Used for default focus rings
- Light mode: `hsl(0 0% 95%)` → `hsl(0 0% 75%)` → `hsl(0 0% 55%)` (highlight → mid → shadow)
- Dark mode: `hsl(0 0% 80%)` → `hsl(0 0% 60%)` → `hsl(0 0% 40%)`

**Gold — the signature:**
- Reserved for exceptional moments:
  - Focus states on primary-hierarchy actions
  - Signature badges (featured content, achievements)
  - Opt-in via `paint="gold"` prop on `Icon`
- Light mode: `hsl(45 85% 85%)` → `hsl(42 70% 60%)` → `hsl(38 55% 40%)`
- Dark mode: `hsl(45 75% 65%)` → `hsl(42 60% 50%)` → `hsl(38 50% 35%)`
- Soft usage rule: ≤ 10% of visible edges per screen

**Edge thickness scales with glass role:**
- Subtle glass → 1px edge
- Medium glass → 1.5px edge
- Strong glass → 2px edge

Edge weight matches surface weight. A subtle surface gets a subtle edge.

**Focus ring policy:**
- Default focus = chrome (thicker variant of the default edge)
- Primary-action focus = gold
- Over glass, the focus uses the double-ring technique (per ADR 002) — outer chrome/gold edge + inner highlight for 3:1 contrast against the glass surface

**Where metals are NOT used:**
- NOT on solid featured surfaces (would make identity heavy)
- NOT for status (danger/warning/success — those use their own color tokens)
- NOT on more than one surface at a time (no chrome + gold mixed)

## Consequences

**Positive:**
- Chrome's uniformity across all surfaces gives Nito a calm, consistent identity
- Gold's rarity makes it earn attention when it appears — the reward for a primary action
- Edge-thickness scaling means the frame matches the surface weight
- Two metals is enough for variety without dilution (chrome vs gold is a clear choice)
- Focus rings continuous with default edges = seamless identity

**Negative:**
- 12 primitive color tokens per metal × 2 metals = 24 metallic color tokens to tune and verify
- Gradients cost more than solid colors to render (minor GPU cost)
- Gold must be used sparingly — a consumer tempted to "make everything signature" will dilute the identity

**Neutral:**
- A third metal (silver, copper) can be added in a future ADR if Nito demonstrates real need. v1 stays at 2.

## Alternatives considered

1. **Chrome only** — rejected. The gold signature is Nito's "earned moment" — without it, Nito is just translucent grey.
2. **Chrome + Gold + Silver + Copper** — rejected for v1. Too many metal decisions. The 90/10 chrome/gold split works; more metals means more ambiguity about "which one here?"
3. **Fixed edge thickness everywhere (1.5px)** — rejected. Doesn't match the identity weight across surface roles.
4. **Gold-everywhere focus ring** — rejected. Gold's power is rarity; default focus = chrome preserves that.

## Sources

- User decisions (2026-12-18 Section D' — chrome+gold, chrome focus, scales with glass role, chrome on all 3 roles)
- User video reference (`docs/design/reference/button-exemples.mp4`) — the canonical Nito identity
- Chrome's historical semantic role in UI (iOS silver, macOS brushed aluminum, Windows chrome)
- Gold as "signature" moment across luxury product design

## Contract

- `docs/design/metallic-treatments.md` — DR1 through DR8
- `tokens/primitives.tokens.json → color.metallic.chrome.{light|dark}.{highlight|mid|shadow}` — 6 tokens
- `tokens/primitives.tokens.json → color.metallic.gold.{light|dark}.{highlight|mid|shadow}` — 6 tokens
- `tokens/semantic.tokens.json → metallic.chrome.edge.*` + `metallic.gold.edge.*` — edge usage tokens
- `tokens/semantic.tokens.json → metallic.chrome.icon.*` + `metallic.gold.icon.*` — icon paint tokens
- `docs/design/glass-treatments.md` DR7 — edge thickness scaling rule
- `docs/design/accessibility.md` DR6 — double focus ring over glass
- Component contracts — each glass-bearing component picks its edge metal (chrome default, gold for signature)
