# ADR 004 — Reduced-transparency keeps the glass identity

- **Status:** Accepted
- **Date:** 2026-12-18
- **Deciders:** Juan Gomez-Vara
- **Layer:** 2 (Tokens) — Section B

---

## Context

Users with vestibular, cognitive, or sensory sensitivities can set `prefers-reduced-transparency: reduce`. A system that ignores this preference causes real harm.

Nito's identity depends on glass (translucent + blurred surfaces). If we drop glass entirely when the preference is set, users with the preference see a *different system* than other users. That's two separate design systems in one, and Nito's identity disappears for users who trip the preference.

## Decision

When `prefers-reduced-transparency: reduce` is active:
- **Keep the glass visual language** (color, metallic edge, inner highlight)
- **Set `backdrop-filter: blur(0)`** (no blur — satisfies the preference)
- **Raise surface opacity** to ~0.95 (nearly opaque — no see-through)

Every glass token in `tokens/semantic.tokens.json → glass.*` ships two value sets per role:
```
glass.subtle          → default blur + opacity (normal state)
glass.subtle          → reduced-transparency blur=0 opacity≈0.95 (fallback)
```

Applied via CSS:
```css
.glass-subtle {
  background: var(--nito-locked-glass-subtle-bg);
  backdrop-filter: blur(var(--nito-locked-glass-subtle-blur));
}

@media (prefers-reduced-transparency: reduce) {
  .glass-subtle {
    background: var(--nito-locked-glass-subtle-bg-reduced);
    backdrop-filter: none;
  }
}
```

## Constraint this creates

**Every glass recipe must pass WCAG AA in both the normal AND the reduced state.** The reduced state is not "degraded" — it must pass contrast requirements like any other surface.

This means some glass recipes that work in the normal state may not survive the reduced-transparency tuning. Those recipes must be dropped or re-tuned so both states pass.

## Consequences

**Positive:**
- Users with the preference see the same Nito, just more opaque
- No separate "reduced" design system
- Identity preserved across accessibility preferences
- Consistent with `prefers-reduced-motion` philosophy (reduce, don't remove)

**Negative:**
- Every glass token must be designed to survive the reduced state
- Doubles the contrast verification work (every glass token verified in 4 states: light-normal, light-reduced, dark-normal, dark-reduced)
- Some glass recipes won't survive the reduced state and will be dropped

**Neutral:**
- The CSS is one additional `@media` block per glass role, boilerplate but mechanical

## Alternatives considered

1. **Drop glass entirely → use solid fallback** — rejected. Breaks identity for users with the preference.
2. **Flatten all glass to one neutral surface** — rejected. Loses depth hierarchy.
3. **Ignore the preference** — rejected. User harm.

## Sources

- User explicit decision (2026-12-18 Section B — "Keep glass + lower opacity")
- WCAG 2.1 — `prefers-reduced-transparency` media query
- BELLA — philosophy that identity shouldn't collapse for a11y preferences

## Contract

- `tokens/semantic.tokens.json → glass.*` ships dual value sets per role
- `scripts/contrast-pairs.mjs` verifies BOTH normal and reduced states pass AA
- `docs/design/glass-treatments.md` documents the dual-state constraint in DR6
- `docs/design/accessibility.md` DR10 enforces the behavior
