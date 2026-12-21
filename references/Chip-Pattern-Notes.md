# CHIP — Patterns for Nito's future local bridge

**Source:** `references/chip/` (emcdanie/chip)

**What CHIP is:** a local bridge for the BELLA design system. Reads the real repo, runs BELLA's gate scripts, indexes Notion + docs, answers questions with a local LLM (Ollama). Nothing leaves the machine.

**Why it matters for Nito:** CHIP is the shape Nito's future tool should take — a local companion that makes the DS navigable for both designers and agents without a cloud dependency.

---

## Architecture patterns

```
bin/            terminal commands (chip ask / sync / audit / status)
server/         local server on :3100, binds to localhost only
server/providers/ pluggable LLM providers (local Ollama, Claude headless, Jev decider)
app/            React UI: Health + Atlas (Anatomy, Try a change, Facts, Notes)
data/           local indexed data: bella.json + notion/ + embeddings
scripts/        sync-bella, sync-notion, checkpoint, on-system-guard
docs/           incl. archived v0 bridge UI
```

**Key architectural moves:**
- `data/bella.json` is the DS snapshot — single source of truth
- Embeddings via `nomic-embed-text` for semantic search over the DS + docs
- Chat via `qwen3:8b` — small local model, warmed on server start
- Server binds to `localhost` only — security by design
- `on-system-guard.mjs` script proves `app/src` uses only DS parts and tokens

---

## The 12 rules (worth borrowing for Nito)

1. **BELLA only** — Tokens and components, never a new look made inside a page.
2. **Show before asking** — Pictures first, options named, decision inside the tool.
3. **Look before saying done** — Check 1440, 1024, 768, 320 widths, light + dark.
4. **Measured, never typed** — Every number from its source, or "Not measured".
5. **Private stays private** — Public repo: no keys, no client data.
6. **Nothing leaves without the maintainer's yes** — No auto-push, auto-merge, auto-publish.
7. **Don't break a running job** — Read runs before restarting.
8. **Plain words** — Failing, Needs work, Healthy. No branch names in UI.
9. **One look** — One dot, one drawer, one card style everywhere.
10. **Decisions are written down** — If something's said twice, the rule was missing.
11. **Add nothing that wasn't asked for** — Delete what you replace. List every new file.
12. **Keep the cost down** — Short sessions, cheapest model that has passed that job.

---

## The command pattern (clean DX)

```
chip ask "…"       # streaming answers with sources
chip sync          # BELLA + Notion + search index
chip audit         # 10 AI-readiness stations + failures
chip status        # models, index size, last sync
```

Flat command surface. Each command does one thing. Verbs only.

---

## Lineage (people worth studying)

CHIP credits these people as its intellectual ancestors — all relevant to Nito:

- **Maggie Appleton** — daemon model for LLM systems
- **Projects By IF** — trust patterns catalogue
- **Shape of AI / Emily Campbell** — AI interaction pattern vocabulary
- **Hardik Pandya** — three-layer contract for LLM design systems
- **Nathan Curtis** — mechanical specs (specs-cli, 99.25% Figma compression)
- **Romina Kavčič** — DS as infrastructure / MAPE-K loop
- **Vitaly Friedman** — expert-user dashboards, readiness patterns
- **Brad Frost** — atomic design + command-center pattern
- **TJ Pitre** — tokens as the primary contract
- **Mark Cianfrani** — designer as agent-operator

---

## For Nito's future "Nito Bridge" tool

When we build the equivalent of CHIP for Nito:
- Read `contracts/` + `tokens/` + `docs/` as the sources
- Local-first via Ollama (qwen3:8b + nomic-embed-text proven stack)
- Flat command surface (`nito ask / sync / audit / status`)
- Health + Atlas pattern for the UI
- `on-system-guard` script to enforce token/component use in consumer apps
- Public repo: separate private work into gitignored folders
