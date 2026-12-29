# Brand Contract — Nito Design System

> **Status:** v0 (Layer 1 complete — 2026-12-17)

This is the top of the derivation chain. Every token, component, and rule in Nito must justify itself by pointing back to a line in this file.

**Owner:** Juan Gomez-Vara
**Last reviewed:** 2026-12-18

---

## 1. Purpose

Nito is a modern, open-source design system with a signature liquid-glass identity, for websites and apps that want a futuristic look without rebuilding one from scratch.

- **Makers:** Designers and engineers who want a futuristic touch with a glass effect.
- **End users:** People visiting modern/futuristic websites built with Nito.

**Problem Nito solves that generics can't:** Tailwind + shadcn give you primitives. Nito gives you an **opinionated identity** (liquid glass + metallic accents) that stays coherent across every component, and still lets consumers customize **edges** and **density** without breaking the look.

**The architectural rule this creates:**
- 🔒 **LOCKED:** glass surface treatments, metallic palettes, blur/opacity values, luminous highlights (the identity)
- 🔓 **OPEN:** radius scale, spacing scale, density (the ergonomics)

---

## 2. Personality

| Axis | Position | Why |
|---|---|---|
| Warm ↔ Clean | Slight lean Warm | The glass-liquid reference (`docs/design/reference/button-exemples.mp4`) is rounded and soft, not crystalline. |
| Calm ↔ Energetic | Slight lean Calm | Mostly calm palette with punctuated accents on key actions. Not gaming-loud. |
| Serious ↔ Playful | Slight lean Serious | Professional, but the glass is the signature playful moment. |
| Approachable ↔ Expert | Strongly Approachable | Big hit areas, clear defaults, consumer-friendly. Not a utility-dense pro tool. |

**Summary:** Calm, slight-serious, strongly approachable, soft-futuristic. Apple-adjacent in restraint but with Nito's own metallic voice.

---

## 3. Visual direction

**Metaphor:** **Liquid glass with metallic edges.**

**Three surface adjectives (these become token categories):**
1. **Translucent** — the glass itself (fills, surfaces)
2. **Metallic** — gold/silver/chrome accent surfaces (edges, highlights, borders)
3. **Luminous** — the inner glow and reflection that makes glass feel alive (specular, shimmer)

**What Nito is NOT:**
1. Not flat / Material-style — Nito has depth, blur, reflection; never shadow-on-paper
2. Not corporate neutral — no Carbon-steel austerity; Nito has a visible signature
3. Not bubbly / skeuomorphic — not Fluent-glass-with-cartoon-icons, not 2007 Aqua

**Reference artifact:** `docs/design/reference/button-exemples.mp4` — the canonical glass-liquid button reference. Open this before writing any surface treatment.

---

## 4. Context of use

**v1 platforms:**
- ✅ Web — React (priority, Klaro's stack)
- ✅ Web — Web Components (agnosticism proof, agnostic-contract validator)
- ✅ Figma library (contracts emitter → Variables + Component Sets)
- ⏸️ React Native — Phase 2 (deferred; native glass requires platform-specific BlurView/vibrancy)

**Fixed constraints:**
- **Framework:** React 18+, Web Components where framework-agnostic
- **Themes:** Light + Dark from day one, composed as classes/data-attrs
- **Accessibility:** WCAG 2.2 AA minimum, with glass-aware rule — no glass surface may fall below 4.5:1 text / 3:1 focus
- **Browser support:** Modern evergreen only (latest 2 versions of Chrome, Edge, Safari, Firefox). `backdrop-filter` is assumed.

---

## 5. The promise

The one sentence on the homepage, in the readme, and at the top of `AGENTS.md`:

> **Nito gives you a signature liquid-glass identity you can't accidentally break, with edges and density you can tune without leaving the system.**

---

## 6. ADRs this contract unlocks

- [ADR 001](../docs/ADR/001-identity-locked-ergonomics-open.md) — Identity is locked, ergonomics are open
- [ADR 002](../docs/ADR/002-dual-glass-theming.md) — Dual glass theming from day one (light + dark)
- [ADR 003](../docs/ADR/003-web-first-v1-rn-deferred.md) — Web-first v1, React Native deferred

---

## 7. What this file is NOT

- Not a style guide (that's `docs/design/*.md`)
- Not a token spec (that's `tokens/semantic.tokens.json`)
- Not an API reference (that's `contracts/components/*.contract.json`)

This file answers *why*. Everything else answers *what* or *how*.

---

## Changelog

| Date | Change | Reason |
|---|---|---|
| 2026-12-17 | Layer 1 discovery completed; all sections filled | Initial brand contract from discovery-framework/Layer-1 answers |
