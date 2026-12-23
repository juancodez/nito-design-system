# ADR 015 — Second wave: Link and ten small components

**Status:** Accepted
**Date:** 2026-12-23
**Extends:** ADR 011

## Context

ADR 011 ordered components by what a consumer can build, and parked Badge, Tag, Avatar, Divider and Link until something needed them. The landing page needed Link and Card. Table stories drew their own status pill. Button and IconButton each carried a copy of the spinner.

## Decisions

1. **Ship Link, Card, Badge, Tag, Avatar, Divider, Spinner, Progress, TextArea, Breadcrumb and Accordion.** They were chosen because the platform does the hard part, so none needs new positioning or focus logic.
2. **Reuse before drawing.** Link wears Button's stylesheet, TextArea wears Input's, Card and Accordion share one still surface, and there is one spinner glyph.
3. **Accordion is `<details>`.** It works without JavaScript and with find-in-page.
4. **Surfaces that hold text stand still.** Only controls and Table drift.

## Not in this wave

Built later, except TextField: [ADR 017](./017-third-component-wave.md).

- **Tooltip, Popover, Menu, Combobox** need an anchored layer that follows scroll and handles all four sides. `useAnchoredPanel` measures once and only flips up.
- **Pagination, Slider** are next in line.
- **TextField** is what Input already is. **Kbd** stays deferred (ADR 011).
