# ADR 019 — Nito is tested with agents

**Status:** Accepted
**Date:** 2026-12-27
**Extends:** ADR 016, 018

## Context

ADR 018 gave agents skills, maps and an MCP server, and noted that no agent had been tested with them. The first runs of Open Design System Bench, on 2026-12-23, showed why that matters: agents that had the skill still built their own buttons, because `@nito/react` was not in `package.json` and they concluded that Nito was not there.

The benchmark was set up by hand in a temporary folder. On Windows it also wrote Nito's path into the test project with single backslashes, so every correct answer failed to compile.

## Decisions

1. **`npm run bench` runs the benchmark**, from a pinned version. Its audit is free. Its `run` command starts paid agents and is never part of `npm run check`.
2. **It lives beside this repository**, in `../nito-bench`. Inside, agents that are tested without our documents could find them one folder up.
3. **We patch how it runs, never how it grades.** `scripts/bench/windows.patch` holds the path, link and process fixes.
4. **Three more skills**: `run-benchmark`, `review-ui` for finished screens, `figma-component` for Layer 6.
5. **Results are kept in `docs/benchmark.md`**, with the findings we judge false and why.

## Consequences

- The pinned version has to be raised by hand, and scores from before and after cannot be compared.
- One agent per task varies by several points. Small differences mean nothing.
- `figma-component` has not been run: Nito has no Figma file yet.
- Enforced by: `check:agents` for the skills. The scores: Review.
