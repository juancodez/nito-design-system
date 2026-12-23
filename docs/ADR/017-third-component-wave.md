# ADR 017 — Third wave: the rest of a general-purpose set

**Status:** Accepted
**Date:** 2026-12-23
**Extends:** ADR 011, 015
**Amends:** ADR 016 decision 7, ADR 011 on Kbd, typography DR6
**Amended by:** [ADR 018](./018-fourth-component-wave-and-agents.md) on TimePicker, range and multiple choice

## Context

The client portal listed what it had to build by hand: navigation, text styles, layout helpers, label and value pairs, router links, tables on phones, too many toasts. CHIP covers more than we did. We compared its component list with ours and built what any product could use.

## Decisions

1. **25 components**, 51 in total.
   - Floating: Tooltip, Popover, Menu, Combobox.
   - Page: AppShell, NavList, Drawer, Pagination, Steps.
   - Choices: Slider, SegmentedControl, CheckboxGroup, FilterChip.
   - Text and layout: Text, Heading, Stack, Grid, DescriptionList, Kbd, CodeBlock, VisuallyHidden.
   - Status: Notice, Stat, StatusDot, Skeleton.
2. **New floating panels use the browser's top layer** (`popover="manual"`) and `useFloating`. They follow scrolling, flip, move sideways and never grow taller than the room they have. Select and DatePicker keep `useAnchoredPanel`, which measures once per open.
3. **One modal.** Dialog and Drawer share `useModal`.
4. **Router links go through `LinkProvider`.** Link, Card, Breadcrumb, NavItem and MenuItem use it. Without it they render `<a>`.
5. **Tables can stack** (`stacked`), decided by the space the table has, not by the screen.
6. **Toasts are limited** to four, and one on phones. Older ones wait.
7. **Gold fill still means selected or progress.** SegmentedControl, Steps and Slider use it. Menu and NavList do not.
8. **Code uses the reader's own monospace font.**

## Not built

- **CHIP's own screens**: chat, map, timeline, board, slides, tour, charts, connector tiles. They belong to one product.
- **Icon**: icons come from the product ([ADR 005](./005-icons-are-consumer-supplied.md)). **TextField**: that is Input.
- **TimePicker, RangeDatePicker, MultiSelect**: no product has asked. CheckboxGroup and FilterChip cover several choices.

## Consequences

- Browsers need the `popover` attribute: Chrome 114, Safari 17, Firefox 125.
- AppShell, Drawer and Menu have not been tested with a screen reader.
