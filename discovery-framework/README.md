# Discovery Framework

A reusable questionnaire for building any design system from scratch. Used first for Nito, then forkable for future systems.

**Why this exists:** Diana Wolosin's "step zero: inventory first." Cristian's "contracts before components." Elisa's "communication is infrastructure." Every reference agreed — you don't start by picking a color, you start by asking *why* this system exists and what it must communicate.

This framework asks those questions, layer by layer. Each layer produces concrete decisions that feed the next.

---

## How to use it

1. **Open the layer you're working on** (e.g. `Layer-1-Brand-Discovery.md`)
2. **Answer the questions in order** — some unlock the next
3. **Write the answers in a `.answers.md` file beside the layer file** (e.g. `Layer-1-Brand.answers.md`)
4. **Produce the output** — each layer names the file(s) it generates (e.g. Layer 1 produces `contracts/brand.md`)
5. **Lock it in with an ADR** — major decisions get `docs/ADR/NNN-<slug>.md`
6. **Move to the next layer**

---

## The 6 layers

| Layer | Questionnaire | Produces | Blocks |
|---|---|---|---|
| 1 | Brand Discovery | `contracts/brand.md` + ADR 001 | Everything else |
| 2 | Token Discovery | `tokens/primitives.tokens.json` + `tokens/semantic.tokens.json` + ADRs | Components |
| 3 | Component Discovery | Inventory list + prioritization matrix + ADR | Component contracts |
| 4 | API Discovery (per component) | `components/<Name>/<Name>.contract.json` | Code |
| 5 | Context Discovery | `docs/quality.md` + `docs/taste.md` + skills | AI-readiness |
| 6 | Governance Discovery | SEMVER rules, deprecation flow, contribution model | v1 release |

---

## Rules for answering

- **Decisions, not descriptions.** "We want it to feel modern" is not a decision. "Border radius is 12px because round communicates approachability" is.
- **Justify from the previous layer.** A token choice justifies back to a brand value. A component choice justifies back to a token constraint.
- **Write "unknown" where unknown.** Diana: "A gap is a finding, not a blank to fill."
- **One meeting = one layer.** Don't jump ahead. Every rushed layer costs 10x later.
- **Short answers beat long answers.** If it's more than 3 sentences, you haven't decided yet.

---

## When to fork this framework

Use it as-is for Nito. For a future DS:
1. Copy `discovery-framework/` to the new repo
2. Rename nothing — the questions are system-agnostic
3. Delete layer answers that don't apply
4. Keep the layer order — it survived a lot of bad DS builds

---

## Sources

This framework synthesizes:
- Cristian Morales' 5-layer architecture + 7-phase build plan
- Diana Wolosin's "inventory first" + context engineering discipline
- Elisa Castro's maturity model + governance process
- Ariakit's hook-first engineering patterns
- Carbon's capability matrix + hard rule format
- SD-Design-System's flat contract approach
- weave-ds-template's "modular context, loaded on demand"
- chip's 12 rules for local-first tooling

See `references/Patterns-Design-Systems.md` for the full pattern inventory.
