# How agents score with Nito

Results of [Open Design System Bench](https://github.com/christophhdesign/open-design-system-bench) 1.6.0, newest first. How to run and read it: the [`run-benchmark` skill](../.claude/skills/run-benchmark/SKILL.md). Why it is set up this way: [ADR 019](./ADR/019-tested-with-agents.md).

An agent gets a task such as "add a settings section with four switches", builds it, and is graded from 0 to 100. A task passes its gate only when nothing important fails. Every run here used Sonnet and one agent per task, so a few points up or down mean nothing.

## Agent runs

| Date | What the agents had | Tasks | Score | Gates passed |
|---|---|---|---|---|
| 2026-12-27 | The same, and the component map shows what hooks return | the 2 that had failed | 100 | 2 of 2 |
| 2026-12-27 | `nito-ui` skill: look in `tsconfig.json` first, page frame from tokens | 5 | 94.7 | 3 of 5 |
| 2026-12-27 | Nothing, only the installed package | 5 | 77.2 | 1 of 5 |
| 2026-12-23 | `nito-ui` skill with the component list in its folder | 5 | 91.1 | 3 of 5 |
| 2026-12-23 | First `nito-ui` skill | 5 | 57.3 | 0 of 5 |

The runs of 2026-12-23 were graded again on 2026-12-27, after we fixed the path error in the benchmark's Windows setup. Without that fix they read 82.2 and 49.4.

## Free audit

| Date | Score | Weakest parts |
|---|---|---|
| 2027-01-02 | 72.9 | the same. It does not read composition rules, so the work of ADR 020 cannot move it |
| 2026-12-27 | 72.9 | Deprecation 40, vocabulary 60.7, tokens 70 |
| 2026-12-23 | 71.7 | the same |

We do not chase these three. Nito has nothing deprecated yet, and [ADR 018](./ADR/018-fourth-component-wave-and-agents.md) explains why props keep their names and `variables.css` holds final values.

## What the runs taught us

| Found | Cause | Fix |
|---|---|---|
| Agents wrote their own buttons although Nito was there | They looked only in `package.json`, where a source alias does not appear | The skill and `AGENTS.md` say to look in `tsconfig.json` first |
| Page widths and padding in `px` and `rem` | No example showed the tokens for them | A page frame in `nito-ui` |
| Two agents called `add()` on `useToast()` | The component map named the type it returns, but not what is in it | The map lists types that a hook returns |
| 34 type errors with React 19 | Nito was only checked against the types of React 18 | Fixed in the shared hooks, Menu, Popover and Tooltip |

## Findings we judge false

| Finding | Why |
|---|---|
| `<Switch>Email</Switch>` has no accessible name | Its children are its label. The grader accepts that only for Checkbox and Radio |

## Not measured

- The spread between agents: one agent per task.
- Other models, the harder tasks, and `AGENTS.md` without the skill.
