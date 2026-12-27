---
name: run-benchmark
description: Measure how well coding agents build with Nito, and fix what makes them fail. Use when asked to run the benchmark, or after changing AGENTS.md, a skill or the component map.
---

# Benchmark Nito for agents

Agents get a task in plain words, build it with Nito, and are graded. The answer shows which of our documents work.

> **MANDATORY: never change a grader, a task or a threshold to raise a score.** Fix the document or the component that misled the agent.

> **MANDATORY: `run` starts paid agents.** Say how many before you start, and start only when the user asked for a run. The audit is free.

## 1. Measure

| Question | Command | Agents |
|---|---|---|
| Can agents find and read what they need? | `npm run bench` | none |
| Is the setup in order? | `npm run bench -- doctor` | one short check |
| Do agents build correctly with the skill? | `npm run bench -- run --profile small --concurrency 1 --label <name>` | 5 |
| Do our documents help, compared with none? | `npm run bench -- run --profile medium --contexts bare,skill --label <name>` | 20 |
| The full picture, with spread | `npm run bench -- run --profile full --label <name>` | 90 |

The benchmark lives in `../nito-bench`, results in its `runs/`. Run agents in the background, one at a time when memory is short.

## 2. Read before you conclude

For every cell below 90 or with a failed gate, open its folder `runs/<id>/cells/<cell>/<task>/rep1/`:

- `grades.json`: what was found, by dimension
- `files/`: the code. Is the finding true?
- `transcript.jsonl`: what the agent read, and the moment it went wrong

Then name the cause:

| Cause | Sign | Fix in |
|---|---|---|
| The agent did not know | It never opened the file that says it | AGENTS.md or the skill: say it earlier |
| It knew and did otherwise | It read the rule | The rule: make it shorter, or show code |
| Nito lacks something | It wrote its own part or style | [test-site-findings.md](../../../docs/test-site-findings.md), then `scaffold-component` |
| The benchmark is wrong | The code is right by our contract | Nothing in Nito. Write it down as a false finding |

An error in every cell at once is almost always the benchmark's setup.

## 3. Fix, then prove it

Change the source, run `npm run maps`, then the same profile again. One agent per task varies by several points: call it better only when the finding is gone, not when the number moved. After a change to the setup, `npm run bench -- grade --run runs/<id>` grades stored code again for free.

## Report

Add a row to [benchmark.md](../../../docs/benchmark.md): date, profile, score, gates, what changed. Keep the audit score and the agent score apart. List false findings with the reason, and say what was not measured.

Reports may contain the name and email of the account that ran them. Do not publish them unread.
