# ADR 010 — Radius and density override via CSS custom properties

- **Status:** Accepted
- **Date:** 2026-12-18
- **Deciders:** Juan Gomez-Vara
- **Layer:** 2 (Tokens) — Section H

---

## Context

Per ADR 001, Nito's identity is locked and its ergonomics are open. Radius and spacing/density are the two ergonomic axes consumers can tune. The question: *how* do consumers apply those overrides?

Options considered:
- React props on every component (`<Button radius="sharp">`)
- A theme provider (`<NitoTheme density="compact">`)
- CSS custom property override (`--nito-density: 0.8`)
- Tailwind-style utility classes (`.nito-density-compact`)

The right choice sets the API surface for every consumer product — a change later is expensive.

## Decision

**Consumers override radius and density via CSS custom properties.** No React props, no theme provider, no utility classes.

**Mechanism:**
```css
/* On :root (global) */
:root {
  --nito-density: 0.8;         /* compact preset */
  --nito-radius-3: 4px;        /* override the default radius */
}

/* Scoped via data-attribute */
[data-density="spacious"] {
  --nito-density: 1.25;
}
```

**Component implementation:**
Every component reads spacing as `calc(var(--nito-space-N, <fallback>) * var(--nito-density, 1))` and radius directly as `var(--nito-radius-N, <fallback>)`. No JavaScript involvement.

## Consequences

**Positive:**
- Zero JS overhead for theming — overrides cascade naturally through CSS
- Works with SSR, static sites, server components, any React or non-React context
- Scoped overrides are natural (data-attributes + CSS cascade)
- Consumer microagents can introspect overrides by reading computed styles
- No API surface area added to components — they stay focused on their own concerns
- Future-proof — if the density mechanism changes, the override API can stay stable

**Negative:**
- Consumers unfamiliar with CSS variables need brief documentation
- No TypeScript type-safety on density values (`--nito-density: "banana"` compiles but doesn't work)
- A React dev might expect a `<ThemeProvider density="compact">` out of habit

**Neutral:**
- A consumer can always write their own theme provider on top (if they want prop-based ergonomics in their own app code)

## Alternatives considered

1. **React props** (`<Button radius="sharp">`) — rejected. Adds API surface to every component. Conflicts with the "component API is for semantics, not styling" rule.
2. **Theme provider** (`<NitoTheme density="compact">`) — rejected. React-specific; wouldn't work for Web Components backend; adds a context dependency.
3. **Utility classes** (`.nito-density-compact`) — rejected. Harder to scope; conflicts with Tailwind if consumers use both; more magic strings.
4. **Mix: data-attribute for density, CSS vars for radius** — considered. Data-attribute density is actually the recommended consumer-facing pattern (clearer intent). But both work via the same CSS variable mechanism underneath.

## Sources

- User explicit direction (2026-12-18 Section H — CSS variable override pattern)
- Weave + BELLA — token overrides via CSS variables
- Radix Themes — CSS variable-based theming
- Modern CSS best practice — custom properties are *the* theming mechanism

## Contract

- `tokens/semantic.tokens.json → density.{compact|default|spacious}` — the three preset multiplier values
- `tokens/primitives.tokens.json → radius.{0..5|full}` — the 7 radius tokens
- All component CSS uses `calc(var(--nito-space-N) * var(--nito-density))` for spacing
- `docs/design/radius-and-density.md` — the user-facing override documentation
- `AGENTS.md` — point consumers to the override pattern
- `check:contracts` — fails when spacing ignores density or a locked variable is set (ADR 016)
