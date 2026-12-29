# <Concern name>

- **Status:** Draft | Current
- **Owns:** <what this record governs — one sentence>
- **Contracts:** <links to component contracts that carry this record's principles, or "pending">

---

## Intent

<Two or three sentences: what a person should perceive when they look at a Nito screen through this lens. What this record is trying to deliver.>

---

## Principles

Numbered as `DR1 ... DRn`. Citable from anywhere in the system as `<record>/DRn` (e.g. `typography/DR3`).

- **DR1 — <Short title>.** <One or two sentences. State the rule.>
- **DR2 — <Short title>.** <...>
- **DR3 — <Short title>.** <...>

---

## Checks

How to verify each principle on a real design. Write these so an agent can run them, not only a person squinting at a canvas.

| Principle | Target | How to check |
|---|---|---|
| DR1 | <e.g. body text ≥ 4.5:1 contrast> | <e.g. axe-core audit; agent runs `pnpm audit:contrast`> |
| DR2 | <...> | <...> |

### Review targets

Starting points. Evidence from real use can override them, except accessibility minimums.

| Check | Target | Owner |
|---|---|---|
| <check name> | <value or range> | <this record or another> |

---

## In this system

Which contracts, tokens, or gates carry each principle. "Nothing yet" is a valid answer — pair it with an open question below.

| Principle | Carried by |
|---|---|
| DR1 | `contracts/components/.../contract.json → ...` |
| DR2 | `tokens/semantic.tokens.json → ...` |
| DR3 | `docs/design/.../...md` |

---

## Don't

- <Anti-pattern this record exists to prevent.>
- <...>
- <...>

---

## Open questions

Unresolved on purpose. Writing them down beats guessing.

- **OQ1 — <Short title>.** <The question. What we would need to answer it.>
- **OQ2 — <...>**

---

## Boundary

What this record LEAVES to other owners. Avoid double-counting across records.

- <What this record does not decide. Point to the record that does.>
