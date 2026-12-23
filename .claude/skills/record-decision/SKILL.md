---
name: record-decision
description: Record a Nito design or architecture decision as an ADR. Use when a choice changes how Nito works from now on (an axis, token group, component boundary), or when asked for an ADR.
---

# Record a decision

> **MANDATORY: record what was decided, not what you prefer.** If the user has not decided, give them the options and stop.

## Does it need an ADR?

Yes, if someone could later do the opposite in good faith. No, if it is a fix or a detail of one component: that goes in its changelog.

One decision per record. If someone could accept one half and reject the other, write two. A release of many components may share one record.

## Before writing

- List `docs/ADR/` by title and open only the ones this touches.
- Look in [Patterns-of-DS-and-References.md](../../../references/Patterns-of-DS-and-References.md): a reference may have answered it already.

## Write `docs/ADR/NNN-kebab-title.md`

Next free number. The title states the decision: "Icons are consumer supplied", not "Icons". [ADR 005](../../../docs/ADR/005-icons-are-consumer-supplied.md) and [ADR 016](../../../docs/ADR/016-documented-rules-are-checked.md) show the shape.

- **Status, Date, Extends, Amends.** Accepted only when it is true in the code.
- **Context:** facts with a source: a number, a file, a finding. Mark assumptions as such.
- **Decisions:** numbered, present tense, each one something you could break.
- **Consequences:** at least one real cost. Name the check that enforces it, or write "Review".

Records are never deleted. If this replaces part of another, say so in both.

## Then

1. Add an entry to the pattern log: Decision, Sources, Why, Where in Nito. Only name sources you read.
2. Update the document people follow: `docs/quality.md`, a design record or a contract.
3. If a rule can be checked by a script, propose the check.
4. Add it to today's entry in [Roadmap.md](../../../Roadmap.md).
