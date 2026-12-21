# Layer 1 — Brand Discovery

> "A design system that doesn't know what it stands for picks colors from Dribbble." — the honest summary of every DS that decayed.

**Goal:** Produce enough decisions that every token, component, and rule downstream can justify itself by pointing back to a line in `contracts/brand.md`.

**Time budget:** 2 hours max. If it takes longer, you're deciding, not discovering. Decisions come in Layer 2+.

**Blocks:** every other layer. Don't skip.

**Produces:**
- `contracts/brand.md` — the brand contract
- `docs/ADR/001-brand-decisions.md` — the first ADR

---

## Section A — Core identity (3 questions)

### A1. What is this design system *for*?
One sentence. The product(s) it will dress, or the kind of product it must serve.

> Example (Carbon): "To unify every IBM product under one consistent voice and interaction model."
> Example (Material): "To give Android and the Google ecosystem a shared visual grammar."

**Answer:** _[fill]_

### A2. Who uses it?
Both the **makers** (designers + engineers inside the system) and the **users** (people hitting the UI it builds). Name both.

**Answer — Makers:** _[fill]_
**Answer — End users:** _[fill]_

### A3. What problem does it solve that generic components can't?
If the answer is "nothing specific," you don't need a DS, you need Tailwind. If there's a real answer, write it.

**Answer:** _[fill]_

---

## Section B — Personality (5 spectrums)

For each spectrum, pick a position (1 ↔ 5) and justify with one sentence.

### B1. Warm ↔ Clean
```
1 — Warm (rounded, soft, generous spacing, playful)
3 — Balanced
5 — Clean (precise, sharp, dense, minimal)
```
**Position:** _[1–5]_
**Why:** _[one sentence]_

### B2. Calm ↔ Energetic
```
1 — Calm (muted, slow transitions, low saturation)
3 — Balanced
5 — Energetic (saturated accents, fast feedback, high contrast)
```
**Position:** _[1–5]_
**Why:** _[one sentence]_

### B3. Serious ↔ Playful
```
1 — Serious (restrained, data-dense, professional)
3 — Balanced
5 — Playful (illustrated, loose, expressive)
```
**Position:** _[1–5]_
**Why:** _[one sentence]_

### B4. Formal ↔ Casual
```
1 — Formal (title case, structured, hierarchical)
3 — Balanced
5 — Casual (sentence case, conversational, flat)
```
**Position:** _[1–5]_
**Why:** _[one sentence]_

### B5. Approachable ↔ Expert
```
1 — Approachable (big hit areas, clear defaults, few options)
3 — Balanced
5 — Expert (dense controls, many knobs, keyboard-first)
```
**Position:** _[1–5]_
**Why:** _[one sentence]_

---

## Section C — Visual direction (3 questions)

### C1. What visual metaphor drives the system?
A short phrase that compresses the whole look. Examples:
- Carbon → "steel + light"
- Material → "paper + ink"
- Radix → "unopinionated primitive"
- iOS → "physical glass + motion"

**Answer:** _[phrase]_
**Reference artifact:** _[link/file — a video, screenshot, or url that embodies it]_

### C2. Three adjectives for the surface
These become token names, so they must be concrete.
Bad: "nice", "modern", "clean"
Good: "frosted", "layered", "luminous", "dense", "typographic"

**Answer:** _[three words]_

### C3. What is this system NOT?
Three "nots" that rule out directions. Writing what you reject sharpens what remains.

**Answer:**
1. _[not this]_
2. _[not this]_
3. _[not this]_

---

## Section D — Context of use (2 questions)

### D1. What platforms does v1 cover?
Pick explicitly. Later platforms are ADRs, not v1 scope.

- [ ] Web (React)
- [ ] Web (framework-agnostic / Web Components)
- [ ] iOS
- [ ] Android
- [ ] React Native
- [ ] Figma (component library)

### D2. What constraints are already fixed?
Things already chosen that the DS must respect.

- **Framework:** _[e.g. React 18+, must not introduce breaking RSC issues]_
- **Theme:** _[light / dark / both from day one?]_
- **Accessibility target:** _[WCAG AA / AAA / ADA]_
- **Browser support:** _[modern evergreen / IE11 / specific]_
- **Existing design artifacts:** _[Figma files, moodboards]_

---

## Section E — Decisions this layer unlocks

Fill these ONLY after A–D are answered.

### E1. First three ADRs to write

Based on the answers above, name three decisions that are now ready to lock in as ADRs. Example seeds:
- "Border radius scale uses 4/8/12/16 to reinforce warmth without being bubbly."
- "Dark mode ships from day one because our target users live in low-light workflows."
- "Glass surface tokens live at the semantic layer because they are a brand-level decision, not a component detail."

**ADR 001:** _[name]_
**ADR 002:** _[name]_
**ADR 003:** _[name]_

### E2. One sentence Nito could put on the homepage

Not a tagline. A promise. If you can't write it in one sentence, Layer 1 isn't done.

**Answer:** _[one sentence]_

---

## Section F — What to produce next

Once E is filled, this layer is done. Move to:

1. **Write `contracts/brand.md`** — port the answers into the brand contract file
2. **Write `docs/ADR/001-brand-decisions.md`** — lock the first ADR
3. **Open `Layer-2-Token-Discovery.md`** — tokens derive from this layer

---

## Reference — how other systems answered Layer 1

| System | A1 (purpose) | B1–B5 (personality) | C1 (metaphor) |
|---|---|---|---|
| Carbon (IBM) | Unify every IBM product | Clean + Calm + Serious + Formal + Expert | Steel + light |
| Material (Google) | Shared grammar across Google products | Balanced across all | Paper + ink |
| Radix | Unopinionated accessible primitives | Clean + Calm + Serious + Casual + Expert | Headless |
| Shadcn | Copy-paste-friendly React components | Clean + Calm + Serious + Casual + Expert | Flat utility |
| Apple HIG | iOS experience consistency | Balanced + Balanced + Serious + Casual + Approachable | Physical glass + motion |

**Nito should NOT copy any of these directly. The point of answering the questions is to arrive at Nito's own position.**
