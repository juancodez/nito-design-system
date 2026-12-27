# Changelog

What changed for people who use Nito. Each component also has its own `CHANGELOG.md` in `contracts/components/<Name>/`. Reasons are in `docs/ADR/`.

Nito is not on npm yet, so versions mark states of the repository.

## Unreleased

### Added

- Skills `review-ui`, `run-benchmark` and `figma-component`.
- `npm run bench` tests Nito with coding agents.
- The `nito-ui` skill carries the component list, a setup guide and an example, so its folder works in another project.

### Fixed

- Nito type-checks in projects with React 19. Menu, Popover and Tooltip read the ref of their trigger where React 19 keeps it.

## 0.2.0 — 2026-12-23

### Added

- 14 components, 65 in total: AlertDialog, AvatarGroup, CommandPalette, DateRangePicker, FileInput, MultiSelect, NumberInput, PasswordInput, SearchField, TimePicker, Timestamp, ToggleButton, Toolbar, Tree.
- Input: `action`, a button inside the field.
- For agents: `llms.txt`, an MCP server (`.mcp.json`), skills in `.claude/skills/`, and generated maps in `.ai/maps/`.

### Changed

- Icons in a disabled Input are dimmed like its text.

### Migration

Nothing breaks. You can simplify:

- A confirmation built from Dialog can become AlertDialog.
- An Input with `type="password"`, `"search"` or `"number"` still works. PasswordInput, SearchField and NumberInput add the button people expect.

## 0.1.0 — 2026-12-23

- 51 components, tokens for dark and light, contracts, Storybook, the landing page and the client portal.
