# Changelog

What changed for people who use Nito. Each component also has its own `CHANGELOG.md` in `contracts/components/<Name>/`. Reasons are in `docs/ADR/`.

Nito is not on npm yet. From 0.3.0 the site offers it as a package.

## 0.3.0 — 2026-12-29

### Added

- `@nito/react` has a build: JavaScript, types and one stylesheet. After the site is deployed, `npx shadcn@latest add https://nito-design-system.vercel.app/r/nito.json` installs it.
- `npm run codemod -- <folder>` gives props their Nito name.
- `--nito-color-*`, the raw colors behind the semantic tokens. No color changed.
- The component map and `llms.txt` name the parts that come with a component: AccordionItem, MenuItem, MenuSeparator, Tab, TabList, TabPanel, ToolbarSeparator and others.

### Deprecated

- These names from other libraries now work, and editors mark them: `color` and `severity` (write `variant`), `spacing` (`gap`), `alignItems` (`align`), `justifyContent` (`justify`), `isInvalid` (`invalid`). Which component takes which is in its own changelog.

### Changed

- Token files are called `primitives.tokens.json` and `semantic.tokens.json`.
- `useRadioGroup` is no longer exported. It was internal.
- Glass and shadows use `color-mix()`: Chrome 111, Safari 16.2, Firefox 113 or later.

### Migration

- Run `npm run codemod -- src --dry` to see what it would rename, then without `--dry`.
- Before, `color` on a Button did nothing. Now it colors it.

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
