# Layer 1 — Brand Discovery — Answers (Nito)

**Status:** In progress
**Session:** 2026-12-17

---

## Section A — Core identity ✓

### A1. What is Nito for?
A modern design system with a glass effect, for modern websites with a futuristic look.

### A2. Who uses it?
- **Makers:** Any designer or person who wants to build a website with a futuristic touch and glass effect. Open-source.
- **End users:** People visiting modern/futuristic websites built with Nito.

### A3. What problem does Nito solve that generics can't?
Nito brings a specific, already-opinionated style for a particular situation: futuristic and modern. The accents can be metallic (gold, silver, other metals) but always paired with the glass effect. It's not a generic utility — it's a styled identity you adopt.

**Important architectural rule:** Nito keeps the signature style (glass + metallic) LOCKED, but exposes **edges** and **layout** as user-customizable knobs. Ships basic defaults; users can override edge treatment (radius scale) and layout density without breaking the Nito identity.

**Token split this implies:**
- 🔒 **LOCKED tokens** — glass treatments, metallic palettes, blur values, luminous highlights (the identity)
- 🔓 **OPEN tokens** — radius scale, spacing scale, density (the customization surface)

---

## Section B — Personality ✓

| Axis | Position | Notes |
|---|---|---|
| Warm ↔ Clean | Slight lean Warm | Inferred from the glass-liquid video reference — rounded corners, soft translucent surfaces, iOS-glass style. **Confirm.** |
| Calm ↔ Energetic | Slight lean Calm | Mostly calm with punctuated accents on key actions. |
| Serious ↔ Playful | Slight lean Serious | Professional with signature moments — the glass is the moment. |
| Approachable ↔ Expert | Strongly Approachable | Big hit areas, clear defaults, consumer-friendly. |

**Summary:** Nito is calm + serious + approachable + soft-futuristic. Not corporate-cold, not gaming-loud, not utility-dense. A refined, trustworthy, friendly glass language — Apple-adjacent but with its own metallic voice.

## Section C — Visual direction ✓

**C1. Metaphor:** "Liquid glass with metallic edges"

**C2. Three surface adjectives:**
1. **Translucent** — the glass itself (fills, surfaces)
2. **Metallic** — gold/silver/metal accent surfaces (edges, highlights, borders)
3. **Luminous** — inner glow + reflection that makes glass feel alive (shimmer, specular)

**C3. What Nito is NOT:**
1. Not flat / Material-style — Nito has depth, blur, reflection; it is not shadow-on-paper
2. Not corporate neutral — no Carbon-steel austerity; Nito has a signature
3. Not bubbly/skeuomorphic — not Fluent-glass-with-cartoon-icons, not 2007 Aqua

**Reference artifact:** `C:\Users\tn\Downloads\button-exemples.mp4` (glass-liquid button reference)

## Section D — Context of use ✓

**D1. Platforms for v1 (proposed, awaiting explicit confirm):**
- ✅ Web — React (priority, Klaro's stack)
- ✅ Web — Web Components fallback (agnosticism proof, same model as weave-ds-template)
- ✅ Figma library parity (via contracts emitter)
- ⏸️ React Native — Phase 2 ADR (native glass requires BlurView/vibrancy — a different implementation)

**D2. Themes:** Both light + dark from day one
→ ADR required: dual glass treatment (light-glass uses white base + saturated highlights; dark-glass uses black base + luminous highlights)

**D3. Accessibility target:** WCAG 2.2 AA
→ Rule locked: every glass surface must preserve 4.5:1 text contrast and 3:1 focus ring. If a glass treatment can't hit this, we drop it or add a solid backing layer.

**D4. Browser support:** Modern evergreen only (latest 2 versions of Chrome/Edge/Safari/Firefox)
→ `backdrop-filter` works. No fallback branches in code. Clean baseline.

## Section E — Decisions unlocked
_[pending]_
