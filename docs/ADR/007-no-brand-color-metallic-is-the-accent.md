# ADR 007 — No brand color — metallic edges are the accent

- **Status:** Accepted
- **Date:** 2026-12-18
- **Deciders:** Juan Gomez-Vara
- **Layer:** 2 (Tokens) — Section C

---

## Context

Most design systems ship a "brand" or "primary" color — a single accent that drives primary actions, selected states, links, focus rings, and emphasis across the system. Examples: Carbon's IBM Blue, Material's purple, Radix's amber (default), Shadcn's neutral (user-configurable).

Nito's identity is **liquid glass with metallic edges**. The glass is translucent, the metallic edge is the mark that makes a surface read as "Nito." A traditional brand color inserted here would compete with the metallic treatment for emphasis — two signature elements in the same slot.

The glass-liquid reference (`docs/design/reference/button-exemples.mp4`) shows no additional brand color. The accent IS the metallic highlight on the glass edge.

## Decision

**Nito ships no brand accent color.**

- There is no `--nito-brand-primary`, no `--nito-accent`, no "signature hue."
- Emphasis is carried by **metallic edges** (chrome + gold — see ADR 008, pending) + **glass hierarchy** (subtle / medium / strong glass roles).
- Primary actions use a **gold metallic edge** on a chrome-edged glass surface.
- Focus rings use a **chrome metallic edge** (or a high-contrast neutral for consumer-tinted modes).
- Selected states use **gold edge** + brighter glass highlight.

**Consequence for status colors:** Danger / warning / success / info are status tokens (per Section C4), used for their semantic purpose only. They are not brand colors and do not drive primary emphasis.

## Consequences

**Positive:**
- Nito is instantly recognizable — the glass + metallic combo is the signature, not an arbitrary hex code
- No brand color means no brand color conflicts for consumers whose product has its own brand
- Metallic treatment is harder to copy than a hex code — defensible identity
- Emphasis is carried by the identity itself, not stacked on top of it

**Negative:**
- Consumers accustomed to "set your brand color and go" face a mental shift
- Products wanting to layer their own brand accent on top of Nito must be explicit about where
- The metallic edge treatment is more complex than a solid color — more design and verification work

**Neutral:**
- Status colors still exist for their semantic purpose (danger/warning/success/info) — they are feedback, not identity
- A future ADR may add an optional "consumer brand slot" if real adoption friction emerges (`--nito-brand-accent` as a 🔓 open token, metallics stay 🔒 locked)

## Alternatives considered

1. **Pick a locked brand accent (e.g. electric blue)** — rejected. Dilutes the metallic signature; forces a color choice that may clash with consumer brands.
2. **Consumer-choose brand slot + locked metallics** — rejected for v1. Opens a surface area we don't understand yet. Future ADR candidate if friction emerges.
3. **Multiple brand accents consumers mix** — rejected. Adds complexity without identity gain.

## Sources

- User explicit direction (2026-12-18 Section C — "Like the video" = glass + metallic combo only)
- `docs/design/reference/button-exemples.mp4` — the canonical identity reference, no brand color present
- Precedent: Radix (ships neutral; consumers set brand) — rejected pattern because Nito's metallic edges are more opinionated than Radix's neutrality

## Contract

- `tokens/primitives.tokens.json → color.brand` — **does not exist**
- `tokens/semantic.tokens.json → metallic.chrome.*` + `metallic.gold.*` — the real accents
- `docs/design/metallic-treatments.md` — specifies how metallic edges carry emphasis
- `docs/design/visual-hierarchy.md` — DR3 (primary → secondary → tertiary) maps to gold-edged / chrome-edged / no-edge, not to color variants
- `AGENTS.md` — clarify: "Nito has no brand color. The metallic edge is the signature."
