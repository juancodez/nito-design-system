# The Design System Guide

- **URL:** https://thedesignsystem.guide/
- **Added to Nito references:** 2026-12-20
- **Why we care:** Practical implementation hub with a clear step-by-step sequence (start-here), a comprehensive metrics framework, and a Figma-centric knowledge base. Fills gaps our other references leave: Elisa gives us the component roadmap; this guide gives us the overarching process + metrics + governance checklist.

---

## The "Start Here" sequence

The guide's recommended order to build a design system (10 steps):

1. **Where to Start** — orientation
2. **Design Audit** — evaluate existing practices and inconsistencies
3. **Foundations** — core structural components and organizational framework
4. **Design Tokens** — implementation + application methodology
5. **Collaboration** — team workflows and coordination practices
6. **Documentation** — instructional materials and guidance
7. **Metrics** — effectiveness and adoption measurement
8. **Design System Tools** — supporting software selection
9. **Accessibility** — _(coming soon on the site)_
10. **Governance** — _(coming soon on the site)_

**How this maps to Nito's layers:**

| Nito Layer | Guide step | Status |
|---|---|---|
| L1 Brand | — (prerequisite of Design Audit) | ✅ done |
| L2 Tokens | 4 (Design Tokens) | ✅ done |
| L3 Contracts | — (guide treats this inside "Foundations") | 🟡 in progress |
| L4 Code | — (implementation of Foundations) | 🟡 Button done |
| L5 AI-Readiness | — (guide has no AI-ready analogue; Nito-specific) | ⏸ |
| L6 Figma | 3 (Foundations) + Documentation | ⏸ |
| L7 Governance | 10 (Governance) + Metrics | ⏸ |

**Nito-specific divergences:** the guide treats Audit as step 2; Nito can skip it because Nito is greenfield (no legacy DS to audit). The guide also treats Tokens as step 4 (after Foundations); Nito reversed this because the brand+ADRs made the token decisions obvious, and the token taxonomy IS the foundation.

---

## Knowledge-base taxonomy

How the guide carves up DS knowledge:

- **Components & Figma** — creation checklists, file organization, plugins, variables, linting
- **Web Components & Technical** — Web Components fundamentals for DS, implementation patterns
- **Documentation & Tools** — Storybook, GitHub, glossary
- **Governance & Process** — governance best practices, contribution workflows, feedback management, consistency vs. flexibility
- **Metrics & Analysis** — the full metrics framework (see below)
- **Industry & Reference** — "Top 15 DS in 2024", podcasts

**Gaps vs. Nito's needs:** no explicit AI-readiness, no contract-first component methodology (the guide assumes Figma-first).

---

## Metrics framework (the most valuable extract)

Save this for Nito Layer 7 / governance. Direct categories:

**Business metrics**
- Time to Value
- ROI
- Brand Consistency Improvement (reduction in visual inconsistencies)
- Company Scalability (team capacity gain)

**Product metrics**
- Adoption Rate (% of products using the DS)
- Component Usage (reuse across products/teams)
- Total Components (growth of reusable elements)
- Component Detachments (signals missing use cases)
- "Snowflakes" (components used infrequently — candidates for deprecation)

**Development metrics**
- Design-to-Development Time
- Code Complexity reduction
- Linter Warnings (lower is better)
- Average Task Completion Time (before/after)

**Quality metrics**
- UI Consistency (reduction in visual bugs)
- Design Debt decrease
- Technical Debt / refactoring cost
- Accessibility Score
- Support Tickets (decline in UI-related)

**Efficiency metrics**
- Design Review Time
- Prototype Speed
- System-wide Changes effort

**Adoption metrics**
- Participation in Office Hours
- Contributions (collaborative input)
- Satisfaction Survey (by department)

**Guide's north-star principle** (quote):
> "If it's not an actionable metric, it's a vanity metric."

**Tools the guide references:**
- Omlet.dev (component analytics)
- Componly (adoption measurement)
- Airtable template + Figma Community file for metrics list

**How Nito should use this**: when we reach Layer 7, pick 6–8 metrics across those categories (not all 25+). Priority picks: Adoption Rate, Component Usage, Component Detachments, Accessibility Score, Design-to-Development Time, Snowflakes count. Those 6 answer the question "is Nito healthy" without becoming a dashboard-chore.

---

## Subpage URLs (for future deep-dives)

| URL | Covers |
|---|---|
| https://thedesignsystem.guide/start-here | The 10-step sequence (above) |
| https://thedesignsystem.guide/knowledge-base | Taxonomy index (above) |
| https://thedesignsystem.guide/design-system-metrics | Full metrics framework (above) |
| https://thedesignsystem.guide/design-system-research-interview-questions | Research methodology — useful for consuming projects' UX research input |
| https://thedesignsystem.guide/design-system-interviews | Podcast interviews with DS practitioners |
| https://thedesignsystem.guide/resources | Tool recommendations |
| https://thedesignsystem.guide/bookmarks | Curated external references |

---

## Related references in Nito

- [[references/elisa-castro]] — gives the component ROADMAP (phased primitives)
- [[references/weave-ds-template]] — gives the contract ARCHITECTURE
- [[references/bella]] — gives the extraction PATTERN (code → spec)
- **This guide** — gives the overall PROCESS + metrics vocabulary

Each reference covers a different slice. None overlaps. That's why all four are kept.

---

## What NOT to copy from the guide

- The Airtable-as-DS-registry pattern. Nito keeps its registry in version-controlled JSON (`contracts/prop-canon.json`), not an external SaaS. Airtable is fine for consumer tracking; it is NOT fine as a source of truth for axes and values.
- Figma-first mental model. Nito is contract-first (ADR 001). Figma is a consumer of the contract (Layer 6), not the starting point.
