# Taste — what looks like Nito

The part a check cannot decide, tied to tokens. Hard rules live in [quality.md](./quality.md).

## Metal

- **Metal is an edge, not a fill.** It shows as a rim of `--nito-locked-edge-*` around a plate. Fills are the exception: a selected tab or day, a progress bar (`--nito-locked-metal-gold-fill`).
- **Gold is rare.** It marks the one primary action, focus on it, and what is selected. If a screen has gold in four places, three are wrong.
- **Chrome is the default** for everything else.
- **Controls drift, surfaces stand still.** Something you press may shimmer. Something you read may not.

## Glass

- **Pick the plate by what sits on it.** A short label: `--nito-glass-plate-medium`. Paragraphs, data or a mix of components: `--nito-glass-plate-strong`.
- **Small colored labels bring their own ground.** Badge puts its tint on the strong plate, so it reads the same anywhere.

| Say | Don't say |
|---|---|
| `calc(var(--nito-space-4) * var(--nito-density))` between fields | "generous spacing" |
| `var(--nito-space-1)` from title to description, `var(--nito-space-4)` to the body | "group related things" |
| `var(--nito-shadow-rest)`, `var(--nito-shadow-hover)` on hover | "a soft shadow" |

## Type

- Weight before size. A `--nito-type-body` title at 600 over dim text at 500 is often enough.
- Three or four sizes per screen.
- `--nito-text-dim` for supporting text. Never lower opacity: contrast then depends on what is behind.
- Sentence case. Uppercase only in table headers.
- Display sizes get `letter-spacing: -0.02em`, body none.

## Shape

- `--nito-radius-3` for anything with a rim, `--nito-radius-2` for parts inside it, `--nito-radius-full` for pills.
- An inner corner is the outer radius minus the edge, or the rim swells at the corners.

## Motion

- One small move per action: a 1px lift, a 180° chevron. Use `--nito-ease-glass` for things that settle, `--nito-ease-standard-out` for the rest.
- Nothing on the page moves to attract attention.

## Words

- Buttons say what will happen: "Delete invoice", not "OK".
- Errors say what to do: "Write a sentence or two."
- Badges use one or two words, always the same ones for the same state.
