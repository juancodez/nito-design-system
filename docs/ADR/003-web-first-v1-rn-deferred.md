# ADR 003 — Web-first v1, React Native deferred

- **Status:** Accepted
- **Date:** 2026-12-17
- **Deciders:** Juan Gomez-Vara
- **Layer:** 1 (Brand)

---

## Context

Nito's identity depends on **translucent glass surfaces with backdrop blur**. On the web, this is a one-line CSS property (`backdrop-filter: blur()`). On mobile native (iOS, Android via React Native), this is fundamentally a different implementation:

- **iOS:** requires `UIVisualEffectView` / `UIBlurEffect` with vibrancy
- **Android:** requires `RenderEffect` (API 31+) or a custom OpenGL/Metal blur shader
- **React Native:** `@react-native-community/blur` is the standard bridge, but it has platform quirks, performance considerations, and doesn't match CSS `backdrop-filter` semantics

Supporting React Native is not "another backend" — it's a second product with its own implementation, its own performance budget, and its own glass recipe tuning. The weave-ds-template (our closest architectural analog) stays web-only for the same reason.

At the same time, Astryx (Meta's system) supports React Native and native — but it took Meta 8 years and dozens of engineers.

We need to decide v1 scope realistically for a solo project targeting 30 components in a few months.

## Decision

**v1 ships web-first only:**

- ✅ **Web — React 18+** (priority backend; Klaro's stack)
- ✅ **Web — Web Components** (agnosticism proof; shares the same contracts)
- ✅ **Figma library** (contracts emitter → Figma Variables + Component Sets)

**v2 defers:**

- ⏸️ **React Native** — scoped as its own ADR (TBD) once v1 proves itself in production

**Architecture consequence:**
- `packages/behavior/` — framework-agnostic TypeScript hooks (platform-independent logic)
- `packages/react/` — React bindings (priority consumer)
- `packages/wc/` — Web Components bindings (agnosticism validator)
- `packages/native/` — **not created in v1**; folder reserved for future

**Contract constraint (hard):**
Every contract in `contracts/components/` must stay **platform-agnostic** — no React-specific or web-specific types in the contract itself. This keeps the contract reusable when (if) RN is added later.

## Consequences

**Positive:**
- v1 is shippable in a realistic timeframe (few months for 30 components)
- Web Components backend proves the contract isn't React-locked — a real agnosticism signal, not a claim
- Deferring RN avoids years of platform-specific glass tuning upfront
- Figma parity means designers get a 1:1 code mirror from day one

**Negative:**
- Nito is not "mobile native" at v1 — consumers who need RN must wait
- Some v1 contract decisions may need revision when RN is added (states that don't map to native widgets, gestures that CSS doesn't support)
- The "agnostic" claim is bounded (web only) — must be stated honestly

**Neutral:**
- React Native can be added as a v2 ADR without rewriting the contract layer, as long as the contract constraint above is respected.

## Alternatives considered

1. **React Native in v1** — rejected. Doubles the scope. Glass implementation differs fundamentally. Would take 2–3x longer.
2. **Astryx-style (web + RN + Expo + native)** — rejected for solo project. Meta's scale, not ours.
3. **Web only, no WC backend** — rejected. The WC backend is what proves the contract isn't React-only — without it, Nito claims agnosticism it doesn't deliver.
4. **React only (no Figma)** — rejected. Figma parity is the designer's entry point; without it, Nito is a code library without a design system.

## Sources

- User explicit decision (2026-12-17 Layer 1 discovery)
- weave-ds-template: web-only (4 web backends: React + Vue + Angular + WC) — our model
- Astryx (Meta): multi-platform scope, explicitly rejected as over-scoped
- Cristian Morales: "A contract that compiles to only one framework is not a specification"

## Contract

- `packages/behavior/` — framework-agnostic TypeScript hooks
- `packages/react/` — React 18+ implementation
- `packages/wc/` — Web Components implementation (agnosticism validator)
- `.figma/` — Figma binding + emitter
- `contracts/components/*/<Name>.contract.json` — stays platform-agnostic (no React types in contract fields)
