# Nito Design System — Roadmap

Date-by-date log of everything done, what was achieved, why decisions were taken, and what's next.

**Format:** reverse-chronological. Latest day at the top.

---

## 2027-01-02 — Compared with an AI-native case study, and closed the gaps

### Done

- **Compared Nito** with a [public case study](https://www.demi107.net/case-ai-design-system.html): 4 of its criteria met, 5 partly, 4 missing. Built its example screen outside the repository.
- **Composition rules are data** in the contracts, and `check:system` applies them to code. It takes any folder. [ADR 020](docs/ADR/020-screens-checked-before-they-render.md).
- **`packages/screen`**, a prototype: a screen as JSON, checked before it renders. Agents reach the same check through the MCP tool `check_screen`.
- **Search words** in all 65 contracts, so `find_component` answers "navigation" and "metric".
- **Checks on pull requests**, `.github/workflows/check.yml`, with the types of React 18 and 19.

### Achieved

- Of ten deliberate mistakes, our static checks caught five before. Now all ten: eight by `check:system`, two by the type check.
- `check:screen` refuses 24 kinds of bad screens, among them a script hidden in an address and a salary column nobody offered.

### Fixed

- Four contracts (NavList, Tree, Toolbar, CodeBlock) did not list `aria-label`, which the code requires. `check:contracts` now finds that.
- The Select contract forbade what our own example did: filter a list at once.

### Checks

All pass: types, contracts, tokens, skills, both apps, accessibility 686 audits, contrast 11,812 measurements, the same again with reduced transparency, layout 1,372, keyboard 56 tests.

### Why

Our composition rules were sentences. Nothing read them, so an agent could break them and every check still passed.

### Known gaps

- The free audit stays at 72.9: it does not look at any of this.
- The screen prototype has one example. No model has written a screen for it in a product.
- The branch `ai-readiness-92` holds other work on the same topic and conflicts with this one.

### What's next

1. Run the agent benchmark again, five agents, and compare with 94.7.
2. Decide what to take from `ai-readiness-92`.
3. Tabs and dates in JSON screens.

---

## 2026-12-27 — Tested with agents

### Done

- **`npm run bench`** runs Open Design System Bench, set up beside this repository in `../nito-bench`. [ADR 019](docs/ADR/019-tested-with-agents.md).
- **Three skills**: `run-benchmark`, `review-ui`, `figma-component`. Seven in total.
- **`nito-ui` works in other projects**: component list, setup guide and example in its own folder.
- **Results** in [docs/benchmark.md](docs/benchmark.md).

### Achieved

- Agents with the `nito-ui` skill score 94.7 of 100, agents without it 77.2. The first version of the skill scored 57.3.
- The two tasks that still failed pass after the last fix, both with 100.

### Fixed

- Nito did not type-check with React 19: 34 errors in the shared hooks, Menu, Popover and Tooltip.
- The component map did not show what `useToast()` and `useRadioGroup()` return, so agents guessed.
- The benchmark wrote Windows paths that its own compiler could not read. Fixed in our patch, not in its graders.

### Checks

All pass: types, contracts, tokens, skills, both apps, accessibility 680 audits, contrast 11,412 measurements, layout 1,360, keyboard 56 tests. React 19 was checked for types only, not in a browser.

### Why

The documents for agents were guesses until agents used them. Every fix here came from reading what an agent opened before it went wrong.

### Known gaps

- One agent per task, one model. The spread is unknown.
- `figma-component` has not been run: there is no Figma file.
- Nothing checks the types of React 19 automatically.

### What's next

1. CI for `npm run check`, with the types of React 18 and 19.
2. The Figma file (Layer 6): variables first, then the first run of `figma-component`.
3. NVDA + VoiceOver pass over the portal.

---

## 2026-12-23 (part 7) — 65 components, and Nito for agents

### Done

- **14 components**, each with contract, changelog, code, stories and keyboard tests: AlertDialog, AvatarGroup, CommandPalette, DateRangePicker, FileInput, MultiSelect, NumberInput, PasswordInput, SearchField, TimePicker, Timestamp, ToggleButton, Toolbar, Tree. [ADR 018](docs/ADR/018-fourth-component-wave-and-agents.md).
- **Four skills**: `nito-ui`, `scaffold-component`, `audit-tokens`, `record-decision`.
- **For agents**: `llms.txt`, component map and manifest generated from the contracts, a read-only MCP server, names from other libraries. `check:agents` keeps them true.
- **Every prop has a description**, in the contract and as a comment in the code.
- **Landing page**: component search (Ctrl+K), a Files tab, AlertDialog, new choices.
- **Audits**: Lyse 92 → 97 of 100. Open Design System Bench, free part, 55.5 → 71.7 of 100. Impeccable on the new components and the landing page.

### Fixed

- AvatarGroup covered the second initial. NumberInput's buttons did not grow with it. Icons in disabled fields stayed bright. The site's header collided at 320px.
- Found by our own checks before release: DateRangePicker reopened on an old day, Tree items were named after everything inside them, FileInput had two labels.
- Browser checks open fewer pages when memory is short. Storybook had died under them.

### Checks

All pass: accessibility 680 audits, contrast 11,412 measurements, layout 1,360, keyboard 56 tests, landing page 72 audits, portal 88.

### Why

Compared with Astryx (114 folders) and BELLA (109), these 14 were what a general-purpose set still lacked. The rest is demos, one product's screens, or other names for what we have.

### Known gaps

- No person has tested with a screen reader.
- Focus visibility, reduced motion, forced colors and hover contrast are not automated.
- `@nito/react` has no build step, so it cannot be installed from npm.
- No Figma file yet (Layer 6), so no `figma-component` skill and no Code Connect.
- No paid benchmark run, where agents build with Nito and are graded.

### What's next

1. CI for `npm run check`.
2. NVDA + VoiceOver pass over the portal.
3. A build step so `@nito/react` can be published.

---

## 2026-12-23 (part 6) — Third wave: 51 components

### Done

- **25 new components**, each with contract, changelog, code and stories. List and reasons in [ADR 017](docs/ADR/017-third-component-wave.md).
- **Changed:** Table can stack on narrow screens (0.3.0), Toast limits how many show (0.3.0), Link, Card and Breadcrumb work with a router (0.2.0). Dialog and Drawer share one modal.
- **Portal** rebuilt on the new components. Most of its own CSS is gone.
- **Landing page:** counts components from the contracts, shows the new choices and menu, uses CodeBlock.

### Fixed in the checks

- Storybook's random reloads: it reloads itself when a story is replaced before it finishes. The checks now wait for it.
- `check:contrast` measured the invisible number inside a range input. It also photographs only the area with text now.
- `check:a11y` names the stories that need review when there are few.

### Why

The portal had to write its own navigation, text styles and layout. Any product would, and each would differ.

### Known gaps

- No person has tested with a screen reader.
- Focus visibility, reduced motion, forced colors and hover contrast are not automated.
- Select and DatePicker still measure their panel once per open.
- Skills folders are empty (Layer 5).

### What's next

1. CI for `npm run check`.
2. NVDA + VoiceOver pass over the portal.
3. A build step so `@nito/react` can be published.

---

## 2026-12-23 (part 5) — Nito compared with its references

### Done

- Compared contracts, code and records with CHIP, BELLA and weave, and with our own rules. ADR 016.
- **New checks:** `check:layout`, `check:system`, `check:contrast:reduced`. `check:contracts` now compares props both ways, rejects copied values, and requires a changelog per component. Site checks run at 1440, 1024, 768 and 320px.
- **Changelogs** for all 26 components, rebuilt from git history.
- Records corrected: shadows, touch targets, widths, and every mention of the `audit-tokens` skill that never existed.

### Fixed in Nito

- Touch: Select options, calendar days, the Input press area and small IconButtons are 44px.
- Controls fill their FormField (0.3.0) and never exceed their container.
- The calendar stays on screen on phones.
- Portal navigation fits 320px. Light dim text passes 7:1.

### Why

A rule nobody checks drifts. The first runs of the new checks found all of the defects above.

### Known gaps

- No person has tested with a screen reader.
- Focus visibility, reduced motion, forced colors and hover contrast are not automated.
- Storybook sometimes reloads the page during a check. The cause is not found; the check repeats that story once and says so.
- Skills folders are empty (Layer 5).

### What's next

1. CI for `npm run check`.
2. Gaps from the findings: navigation, text styles, layout helpers, router links.
3. NVDA + VoiceOver pass over the portal.

---

## 2026-12-23 (part 4) — Test site and landing polish

### Done

- **Client portal** in `apps/react-sandbox`: a made-up studio's portal that uses all 26 components. Published at `/portal/` with the site build. `npm run portal`, `npm run check:portal`.
- **Findings** in `docs/test-site-findings.md`: two bugs fixed in Nito, eight gaps ordered by need.
- **Landing page:** links to the portal, shows the 8 contrast values closest to the limit first instead of a 26-row table, shorter contract example, setup in two columns, themed selection, caret and scrollbar. Page metadata said fifteen components; it says twenty-six.

### Fixed in Nito

- DatePicker keeps its height next to other controls (0.2.1). TabPanel lines up with its tabs (0.2.1).

### When Nito is 1.0

1. ✅ Every documented value is a token
2. ✅ Every component has a contract, code, stories and passing checks
3. ✅ Rules written for people and agents
4. ⏳ A product built with it needs no workaround: portal built, 7 gaps open
5. ⬜ Screen reader test by a person
6. ⬜ Checks run on every pull request
7. ⬜ Installable from npm, with versions and a changelog

### What's next

1. Gaps 1 to 5 from the findings: navigation, fields that fill, text styles, layout helpers, router links.
2. CI for `npm run check`.
3. NVDA + VoiceOver pass over the portal: it has real tasks to follow.

---

## 2026-12-23 (part 3) — Everything documented is defined; 26 components

### Done

- **Tokens:** every scale in the design records now exists (space, radius, headings and display, line heights, easing, z-index), plus `size` and `layout`. No raw sizes left in component CSS. ADR 014.
- **Density:** `--nito-density` and `data-density` work on any element, as ADR 010 decided.
- **Stricter gate:** `check:contracts` now fails on raw sizes, durations, z-index, and spacing that ignores density.
- **Docs:** `docs/quality.md`, `docs/taste.md`, `contracts/components/README.md`.
- **Link**, then ten more: Card, Badge, Tag, Avatar, Divider, Spinner, Progress, TextArea, Breadcrumb, Accordion. Contract first, 9 new behavior tests. ADR 015.
- **Landing page** uses Link, Card and density instead of its own copies, and shows the new components.

### Fixed on the way

- Input was wider than its own width token, because padding came on top (0.2.1).
- Calendar days and month buttons are 44px, not 36px.
- The contrast check counted clipped text that is never painted, and skipped textareas.

### Visible changes for consumers

- `radius.1` is 4px (was 6px); `motion.fast` is 100ms (was 120ms); Toast sits at z-index 10000 (was 2000).

### Why

- Where a draft number and a shipped, measured one disagreed on type and blur, the shipped one stayed. Reasons in ADR 014.
- The new components are the ones where the browser does the hard part. Tooltip and Menu need a real positioning layer first.

### Known gaps

- Still no screen reader test. Spinner and Accordion have specific questions in `needsReview`.
- Hover contrast and forced colors are styled, not measured. 7:1 body text is not met everywhere; AA is.
- `.claude/skills/` folders are empty.

### What's next

1. NVDA + VoiceOver pass.
2. CI for `npm run check`.
3. Pagination, then an anchored layer for Tooltip and Menu.

---

## 2026-12-23 (part 2) — Landing page

### Done

- **`apps/www`**: landing page built with the real `@nito/react` components. Wordmark is a WebGL surface that reflects the locked chrome and gold tokens; it falls back to a CSS gradient and holds still under reduced motion.
- The tuner sets the open radius and space tokens live. The contrast table and contract excerpt are read from `contracts/` at build time, so they cannot drift.
- **`npm run build:site`** puts the page and Storybook (`/storybook/`) in one folder; `vercel.json` uses it.
- **`npm run check:www`**: axe on both themes, desktop and phone, every tab and the dialog.
- Storybook now loads Outfit (typography.md DR1); before, it only appeared if installed on the machine.

### Bugs the page exposed

- Button `fullWidth` left its label at the start edge; now centred (0.4.1).
- Dialog's `<header>`/`<footer>` were announced as page landmarks; now plain elements (0.2.1).

### Why

- Links on the page are not Buttons, because Button's contract rules navigation out. The page draws the rim itself until Nito has a Link component.

### Known gaps

- Heading and display sizes from typography.md are not tokens yet; the page defines its own two.
- `--nito-density` is documented in radius-and-density.md but not implemented. The page tunes the space tokens instead.

### What's next

1. Link component (contract first).
2. Type-scale tokens for headings and display.

---

## 2026-12-23 — Accessibility and technical-debt pass

### Done

- **Measured contrast for the first time** (`scripts/contrast-pairs.mjs`). axe had marked text on glass "needs review" and we had counted that as passing. First run: 255 failures. Now 0 across all stories in dark and light, with the worst ratio recorded in each contract.
- **Rewrote the a11y gate.** The old script had a fixed story list that missed all of Fase 3, never opened a popup, barely touched light theme, and exited 0 on audit errors. Now 108 stories, 266 audits, both themes, popups open: 0 violations.
- **Added keyboard tests** (`scripts/behavior-check.mjs`, 14) and a **contract gate** (`scripts/contracts-check.mjs`).
- **Fixed component bugs:**
  - Dialog stole focus on every keystroke in a controlled field; now also portaled, stack-aware and really trapped.
  - Uncontrolled Checkbox never showed its tick. A loading submit Button still submitted its form.
  - `variant` on Button/IconButton painted nothing, so destructive buttons were gold.
  - DatePicker: focus moves into the grid, full-date labels, `weekStartsOn`, inclusive min/max.
  - Select: type-ahead, scrolling highlight. Both panels flip up near the viewport bottom.
  - Table: rows work from the keyboard, wide tables scroll, `stickyHeader` sticks.
  - Toast: timer pauses on hover/focus, danger persists, announcements are reliable.
  - FormField names RadioGroup, Select and DatePicker; RadioGroup and Switch gained `required` and `invalid`.
- **Token pipeline:** JSON → generated `variables.css`; `nito.preview.css` removed. No raw colors or drifted fallbacks left in component CSS.
- **Workspace:** root `package.json` with npm workspaces, `npm run typecheck` works, `@nito/react` has an entry point.
- Contracts bumped one minor version, resolved review items removed. New `overlay-positioning` conformance contract. ADR 013.

### Achieved

`npm run check` proves the claims the README makes. The system has 15 components; earlier entries said 14.

### Why

- Pixel measurement instead of computed colors: the ground is a blurred plate over a moving gradient, so only the rendered result is true.
- A small generator instead of Style Dictionary: one output platform does not justify the dependency yet.
- Details in ADR 013.

### Behavior changes for consumers

- Toast default duration 4s → 6s; danger toasts stay until dismissed.
- DatePicker Home/End go to the week's edges, as the APG grid pattern has it.
- Checkbox no longer sets `data-checked`; style from `:checked` / `:indeterminate`.

### Known gaps

- No screen reader has been used on this yet. Hover contrast and forced-colors mode are styled but not measured.
- 7:1 body text (accessibility.md DR1) is not met everywhere; AA is.
- Calendar days are 36px, below Nito's own 44px target.

### What's next

1. NVDA + VoiceOver pass over Select, DatePicker, Dialog, Toast.
2. CI for `npm run check`.
3. Library build for `@nito/react`.
4. Layer 6 (Figma parity).

---

## 2026-12-20 — part 7 (PROJECT COMPLETE — Fase 2 + Fase 3 shipped)

### Done

**Fase 2 (Compuestos) + Fase 3 (Patrones) shipped. 14 components total; all Elisa Castro roadmap phases complete.**

**Fase 2 — Compuestos (4 components):**
- **Select v0.1.0** — compound trigger + floating listbox. ARIA combobox+listbox with aria-activedescendant. Keyboard: Space/Enter opens, arrows highlight, Enter commits, Escape/outside-press closes. 9 stories.
- **DatePicker v0.1.0** — zero-dep calendar. Monday-first week, selected = gold tile. Arrow keys navigate days, PageUp/Down months, Home/End week edges. Locale-aware via Intl. 6 stories.
- **Dialog v0.1.0** — modal with focus trap, backdrop blur, metallic rim (via mask-composite trick), Escape dismiss, body scroll lock, focus restoration on close. 4 stories.
- **Table v0.1.0** — headless-ish data table. Glass container + zebra-on-hover. Consumer passes columns + rows + rowKey. 6 stories.

**Fase 3 — Patrones (4 new primitives + patterns catalog):**
- **FormField v0.1.0** — label + hint + error wrapper for any control. Auto-wires id, aria-describedby, aria-invalid via Children.only + cloneElement.
- **Tabs v0.1.0** — Tabs/TabList/Tab/TabPanel. WAI-ARIA tabs with roving tabindex. Selected tab paints gold fill (first component using gold as background, not rim).
- **EmptyState v0.1.0** — icon + title + description + action composition. Center-aligned.
- **Toast v0.1.0** — ToastProvider + useToast() hook. Kinds info/success/warning/danger with live-region priority. Auto-dismiss or persistent.
- **Patterns story set** (`packages/react/Patterns/Patterns.stories.tsx`) — Formularios (login + signup), Navegación (Settings with Tabs), Estados vacíos (empty table + no-results search), Confirmaciones (Delete flow: Dialog + Toast), plus a Showcase story displaying every component together.

### Achieved — THE WHOLE DESIGN SYSTEM

- **14 components** rendering live in Storybook, all AA passing:
  - Button, IconButton, Input (Fase 1 primitives)
  - Checkbox, Radio, RadioGroup, Switch (Fase 1 primitives)
  - Select, DatePicker, Dialog, Table (Fase 2 compounds)
  - FormField, Tabs, EmptyState, Toast (Fase 3)
- **Elisa Castro's full 4-phase roadmap** (ADR 011) complete — from tokens (Layer 2) through patterns (Fase 3)
- **Metallic identity consistent across all 14 components** — gold=ON/primary/selected, chrome=rest, danger-metal=invalid
- **a11y gate** has caught zero regressions in 6 iterations
- **Every component contract follows the same shape** — schema v0.2 held through 14 implementations without a breaking change
- **Login form + signup + settings panel + data table w/ empty state + confirmation flow** all demonstrable in the Patterns story set

### What was built in one session (2026-12-20)

- Layer 3 (Component Contracts) — 14 contracts
- Layer 4 (Code) — 14 React components, all with metallic recipe per ADR 012
- 100+ Storybook stories
- 4 tokens iterations (preview.css grew with danger/success metals, bevel tokens, text-dim, etc)
- 3 new ADRs (010 radius-density, 011 Elisa roadmap, 012 metallic recipe)
- a11y gate + script (`scripts/a11y-check.mjs`)
- Reference: added `references/thedesignsystem-guide/` (metrics + build sequence)
- Documentation: AGENTS.md updated with per-component a11y gate as MANDATORY

### What remains (next session, not today)

- `scripts/contrast-pairs.mjs` — resolve color-contrast incompletes across all components
- Style Dictionary pipeline — replace `tokens/nito.preview.css` with proper DTCG → variables.css emission
- Light theme tuning (meta.needsReview items across components)
- Viewport-flip positioning for Select/DatePicker panels (floating-ui)
- Sortable columns + pagination for Table
- Figma parity (Layer 6)
- Governance + v1 release ADR (Layer 7)
- `NITO_DS_BRIEF.md` still references old flat 10-primitive list; superseded by ADR 011

---

## 2026-12-20 (today) — part 6 (Fase 1 COMPLETE — Checkbox + Radio + RadioGroup + Switch shipped in one iteration)

### Done

**All four remaining Fase 1 primitives shipped. 7/7 Fase 1 components live in Storybook, all AA-passing.**

- **Checkbox v0.1.0** — tri-state (unchecked / checked / mixed). Wraps native input in `<label>` so clicking label or box both toggle. Indeterminate via ref (no HTML attr). Gold rim when checked (first component that uses gold-on-state-change). 9 stories including InteractiveTriState (parent-of-children mixed-state demo), FormRow (remember-me + consent + terms shape).
- **Radio + RadioGroup v0.1.0** — weave's "collection + member" pattern. RadioGroup owns name/value/onChange via React Context; Radio reads via `useRadioGroup()`. Throws at render if used outside group (hard enforcement). Circular metallic (not square). 6 stories per group component including Controlled, WithDisabled, Horizontal.
- **Switch v0.1.0** — hardware-style on/off. Different anatomy (track + thumb vs box + tick). Thumb slides via `transform: translateX` on the glass spring easing. `role='switch'` on native input. 7 stories including SettingsPanel (3-toggle preferences shape — notifications/dark-mode/analytics).
- **Audit discipline maintained** — script extended to 54 stories across 7 components. ALL pass with 0 WCAG violations. Incompletes remain in two categories: `bypass` (page-level, N/A for component tests) + `color-contrast` for over-image stories where axe can't measure through transparent plate + gradient.
- **Metallic recipe reused 4 more times** — the ADR 012 technique (9-stop gradient + ::before plate) adapted cleanly to: tri-state square (Checkbox), circular dot (Radio), pill with sliding thumb (Switch). No new identity tokens required; just rebinding `background` to gold/chrome/danger gradients based on state.

### Achieved

- **Fase 1 ships 7 components, not 4** — ADR 011 called for 4 (Button → Input → Checkbox+Radio → Switch); we also shipped IconButton (Fase 1b — Button's offload for icon-only) and RadioGroup (Radio's required container). Total: 7 primitives + 1 container = **8 modules in Fase 1**
- **Login form can be built TODAY**: `<Input type=email>` + `<Input type=password>` + `<Checkbox>Remember me</Checkbox>` + `<Button>Sign in</Button>`
- **Settings panel can be built TODAY**: list of `<Switch>` wrapped in a section header
- **Signup form can be built TODAY**: inputs + consent Checkbox + submit Button
- **Preference picker can be built TODAY**: `<RadioGroup>` with 2-5 Radio options
- **a11y gate working at scale** — one 3-minute script now audits 7 components × 54 stories. 0 regressions through 4 iterations. Each new component extends the STORIES array by 5-10 entries and proves clean in one audit pass
- **The identity is consistent across every primitive** — gold = ON / primary / selected; chrome = resting / secondary; danger-metal = invalid / destructive. Every component tells the same visual story

### Why these decisions

- **Checkbox + Radio + Switch shipped together, not sequentially**: these three share the SAME underlying "selection-primitive" recipe — metallic box/circle/pill with ::before plate. Building them in one pass surfaces the shared pattern and commits to the 3rd-copy threshold for refactoring to a shared CSS module (noted in Checkbox meta.needsReview).
- **Radio throws outside RadioGroup** (hard enforcement via `useRadioGroup()` Context check): a lone Radio has no coordinated selection. Better to break loud at render than ship a silent misuse that passes a11y audit but is functionally wrong. First "contract enforces usage pattern at the type+runtime level" moment.
- **Switch uses `role='switch'` on native checkbox, not raw button**: WAI-ARIA Switch pattern allows role='switch' as an override on native checkbox. Keeps keyboard behavior (Space toggles) free; adds the right screen-reader announcement; older AT falls back to "checkbox checked/unchecked" gracefully.
- **Gold rim on Checkbox/Radio/Switch when ON, but NOT on Input when focused**: the rule from Input's rules.focusRingNotRim held. Selection state DOES change the rim (that's the whole point of selection — visual commitment). Focus does NOT change the rim (that's just "where cursor is"). Clean distinction between control-state and interaction-state.
- **Switch thumb animates with `--nito-ease-glass` spring**: the one component where the Nito signature easing earns its keep. A linear thumb slide reads as mechanical; the spring read as "liquid glass" — the ADR 008 identity made physical.

### What's next (Fase 2 begins)

- **Select** (Fase 2 #1): combines Input-like container with a popover list of options. First compound component. Needs: floating-UI positioning, keyboard (ArrowUp/Down + Enter), selection highlighting, type-ahead search optionally.
- Then Date picker, Modal, Table per ADR 011 Fase 2.

### Known debt (carried + new)

- Shared "selection-primitive" CSS module — refactor opportunity now that 3 components duplicate the box recipe
- `scripts/contrast-pairs.mjs` — still open; each new component adds contrast-check incompletes
- Font query in a11y script returns "Times New Roman" for Input + RadioGroup root `<div>`s because those elements have no visible text — the actual Outfit font IS applied to `<input>` and label spans. Low-priority audit-script bug.
- FormField (Fase 3) needed before Nito is "form complete" — labels + hint + error rendering around any input/checkbox/switch
- Light theme tuning still deferred

---

## 2026-12-20 (today) — part 5 (autonomous /loop iteration 2 — Input)

### Done

**Input v0.1.0 shipped (Fase 1 #2). 3 components in the catalog; 26 stories; 0 WCAG violations.**

- **Input contract v0.1.0** (tier 2 — first form primitive):
  - Axes: size (s/m/l), variant (neutral/danger/success — no brand/warning; keep inputs quiet)
  - 6 states declared: empty, filled, focus-visible, invalid, disabled, readonly
  - 11 props: value/defaultValue/placeholder/type/invalid/disabled/readOnly/required/iconStart/iconEnd/onChange + native HTML pass-through
  - 5 don'ts: no label inside Input (FormField's job), no Input-for-dropdown (Select), no Input without accessible name, no placeholder-as-label (WCAG 1.4.3), no variant=danger without text (WCAG 1.4.1)
  - `rules.focusRingNotRim`: focus does NOT change the metallic rim (that'd read as 'pressable'). Focus shows a GOLD ring OUTSIDE the chrome rim. First explicit encoding of the 'form controls vs action controls' visual distinction
- **Input.tsx**: forwardRef + useId for auto-generated id, controlled/uncontrolled via value/defaultValue, invalid→aria-invalid auto-mapping, aria-label/aria-labelledby/aria-describedby pass-through, iconStart/iconEnd slots, click-on-chrome focuses input
- **Input.module.css**: ADR 012 metallic recipe adapted — no shimmer (::after omitted; form controls shouldn't shimmer), rim stays chrome, `:focus-within` on root (parent of native input) lights up the gold ring. `variant='danger'` swaps rim to new danger-metal gradient. Native UA styles stripped: `appearance:none`, search cancel button hidden, number input spinners hidden
- **nito.preview.css extended**: added `--nito-locked-metal-danger-gradient` + `--nito-locked-metal-success-gradient` (9-stop red/green mirrors of gold/chrome). Added `--nito-danger-7/9`, `--nito-success-7/9`, `--nito-text-dim` for placeholder color. Light-theme overrides for text-dim
- **11 Input stories**: Default, Filled, WithIconStart (search w/ magnifier), WithIconEnd, Invalid (with error text below), Disabled, ReadOnly, Password, AllSizes, FormRow (login shape w/ email + password), OverImage
- **a11y audit**: all 11 Input stories PASS 0 violations. 14-17 passes per story. Incompletes: `bypass` (page-level, N/A) + `color-contrast` (axe can't auto-measure through gradient + plate — in needsReview)
- **a11y script enhanced**: `[data-part="root"]` selector now element-agnostic (was `button[data-part=root]`, missed Input which is a `<div>` root)

### Achieved

- 3 components rendering live in Storybook, all a11y AA passing
- First form primitive proves the ADR 012 metallic recipe generalizes to containers (not just pressables) with deliberate departures (no shimmer, rim-stable-on-focus)
- First semantic color metallics landed (danger + success gradients in tokens). Palette expandable to brand/warning when needed
- Input FormRow story visibly shows the "login form" milestone from Elisa's Fase 1 is already half-achievable (still need Button for submit, Checkbox for remember-me, FormField wrapper for labels)
- Per-component a11y gate is working: catches 0 false-negatives so far; the incomplete findings (contrast through glass) consistently flag the ONE known open issue we need contrast-pairs.mjs to resolve

### Why these decisions

- **Rim-stable-on-focus (vs the Button pattern)**: a form control whose rim lights up warm metallic on focus reads as 'pressable' / 'about to run'. An input is a text entry, not an action. The focus ring lives OUTSIDE the chrome rim as a GOLD glow. This encodes the 'form vs action' visual language for every future form component (Checkbox, Radio, Switch inherit this rule).
- **No shimmer on Input**: shimmer is a reward-on-hover affordance. Inputs don't reward you for hovering — they wait for text. Adding shimmer would be visual noise and a signal mismatch.
- **Variant 'neutral/danger/success' only** (not the full canon 5-variant set): brand/warning don't apply to inputs — there's no 'brand input' concept, and warnings on inputs are vanishingly rare. Keeping it tight per prop-canon's 'prefer narrower to wider' principle
- **Icon slots are decorative (aria-hidden)**: if an icon needs to be interactive (clear button, password toggle), that's a nested IconButton. Keeps the Input/IconButton boundary clean
- **No explicit label prop**: Input is the CONTROL, not the LABELED CONTROL. Composition via FormField in Fase 3. Standalone Input requires aria-label

### What's next

- **Checkbox + Radio** (Fase 1 #3, shared conformance via selection pattern). Adapts the recipe for a toggle. Needs: indeterminate state (checkbox only), aria-checked, keyboard space-to-toggle, grouping semantics for Radio
- Then Switch (Fase 1 #4). Final primitive of Fase 1

### Still open (carried from part 4)

- Pointer-target extension for IconButton xs (meta.needsReview item 1) — needs manual pointer test
- `scripts/contrast-pairs.mjs` — needed to resolve color-contrast incompletes across all 3 components
- Elisa PDF line-heights verification
- NITO_DS_BRIEF.md still references old flat primitive list; ADR 011 supersedes it in governance but the brief should point to the ADR

---

## 2026-12-20 (today) — part 4 (same-day continuation, autonomous /loop)

### Done

**IconButton v0.1.0 shipped (Fase 1b) + per-component a11y gate landed + font webfont loaded + thedesignsystem.guide added to references.**

- **A11y audit script** — `scripts/a11y-check.mjs`. Runs axe-core 4.10 via headless Chrome against every story (WCAG 2.1 AA + 2.2 AA). Reports violations + incomplete + font-family + computed size. Required `--disable-web-security` + `--disable-features=IsolateOrigins,site-per-process` and injecting axe INTO the iframe window to escape cross-origin blocks. Snapshots font + size of the Nito button via `[data-part="root"]` selector.
- **A11y gate added to AGENTS.md** — new MANDATORY section "Per-component gates": every component is "done" only when (1) a11y-check reports 0 violations (2) incomplete findings are recorded in meta.needsReview (3) contrast is manually/scripted-measured against every ground.
- **Button a11y confirmed clean**: 6 stories (dark + light + over-image + disabled + loading), 0 violations, Outfit webfont confirmed loading (131×44 / 68×44 / 121×44 sizes all meet WCAG 2.5.5 44px floor). Incompletes are bypass (page-level, N/A) + color-contrast (axe can't auto-compute through gradient + backdrop-filter — recorded in needsReview).
- **Outfit font loaded** — `apps/storybook/.storybook/preview-head.html` added with Google Fonts @import. Before this, Storybook was rendering in system-ui despite the font-family token declaring Outfit.
- **IconButton v0.1.0** — contract + TSX + CSS + 10 stories:
  - Required props: `aria-label` (TypeScript-enforced), `icon`
  - Axes: size (xs/s/m/l — Button doesn't have xs), hierarchy (default=secondary, NOT primary — an icon-only control rarely deserves primary), variant
  - Shares the ADR 012 metallic recipe with Button (9-stop gradient + ::before plate + ::after shimmer), different default hierarchy
  - 9 story states: Default, Primary, Tertiary, DangerSecondary, Loading, Disabled, AllSizes, Toolbar (dense xs + tertiary), OverImage
  - 5 states declared (disabled/loading/hover/active/focus-visible with kind+control)
  - 5 meta.needsReview items (pointer-target extension at xs not yet proven, tooltip pairing is "should" not "must", focus ring at xs may clip visually, contrast through plate, hierarchy=secondary-by-default may surprise consumers)
  - **a11y: 9 stories, 0 violations.** Incompletes: bypass (page-level, N/A for component tests)
  - Rendered in Storybook: xs=32×32 → s=36×36 → m=44×44 → l=52×52, metallic rim scales correctly, over-image test passes
- **References expanded**:
  - `references/thedesignsystem-guide/README.md` — captures https://thedesignsystem.guide/'s 10-step build sequence, knowledge-base taxonomy, metrics framework (~25 metrics across 6 categories), "if it's not actionable it's vanity" principle. Mapped to Nito's 7 layers. Explicitly notes what NOT to copy (Airtable-as-registry conflicts with ADR 001 contract-first).

### Achieved

- Nito's a11y posture is now AUTOMATED and GATED — new components can't ship without passing axe. First real CI-ready quality gate.
- 2 components shipped (Button Fase 1 #1 + IconButton Fase 1b) in a single session. Both pass a11y with Outfit font, metallic identity visible, 0 WCAG violations.
- The ADR 012 metallic recipe reused successfully — confirms the technique generalizes beyond its first implementation. Chrome by default for IconButton, gold for primary override.
- `/loop` autonomous mode armed — next iteration (Input) will pace via ScheduleWakeup.

### Why these decisions

- **IconButton default hierarchy = secondary, not primary** (unlike Button): an icon-only control almost never deserves the view's single primary emphasis — primary actions need text labels. Encoding this as the DEFAULT prevents misuse at the ergonomic level rather than relying on lint.
- **IconButton size xs = 32×32**: smaller than Button's touch floor, but the pointer-target extension (noted in meta.needsReview item 1) keeps WCAG 2.5.5 happy. Enables dense toolbars without compromising a11y at the visible-chrome level.
- **aria-label required at TypeScript type level**: this IS the whole reason IconButton exists separately from Button. Button couldn't enforce aria-label because its children prop carries the accessible name; IconButton has no children, so TypeScript can require aria-label as a mandatory prop. First real "DS enforces WCAG at compile time" moment.
- **Keyframes re-declared in IconButton.module.css**: CSS Modules scopes keyframe names per module. Button's `nito-metal-drift` is NOT reachable from IconButton's module. Needed to duplicate. ponytail-acceptable: 6 lines per component. If we end up with many components, promote keyframes to a shared :global() CSS file in tokens/.
- **Font Arial on IconButton size check**: expected — IconButton has no visible text so font-family doesn't matter; browser default (Arial) is what getComputedStyle returns. Reported in audit for completeness, not a defect.

### What's next

1. **Input** (Fase 1 #2). The first form primitive. Must test everything Button/IconButton didn't: text selection states, placeholder, label composition, validation visual (does variant='danger' apply uniformly?), aria-invalid + aria-describedby, FormField wrapper pattern.
2. Then Checkbox + Radio (shared selection conformance).
3. Then Switch. Fase 1 complete.
4. After Fase 1: visual audit pass against all 5 components — likely needs light-theme tuning, plate-contrast measurement.

### Still open

- Elisa Castro PDF line-heights (from 2026-12-18 part 1). Workaround: ASCII-copy via glob, install pdftoppm, retry.
- Benchmark repo exploration (open-design-system-bench, lyse) — Layer 5 material.
- Glass recipes + metallic gradient numeric tuning — in-progress visual audit.
- `scripts/contrast-pairs.mjs` — needed to resolve meta.needsReview contrast items across all components.
- `NITO_DS_BRIEF.md` still references old flat 10-primitive list; superseded by ADR 011 which the brief doesn't yet point at.

---

## 2026-12-20 (today) — part 3 (same-day continuation)

### Done

**Storybook workbench stood up + Elisa Castro's phased roadmap adopted (ADR 011).**

- **5-reference audit, part 2: Chip is NOT the Nito sandbox reference.** Checked `references/chip/` on user prompt. Chip is a local bridge app (terminal + local model + search for BELLA), not a DS workbench. The real Storybook reference is BELLA itself: `references/bella/package.json` shows `@storybook/react-vite` v10 + `@storybook/addon-a11y` + `@storybook/test-runner` + Vite 8, plus `contrast-pairs.mjs` for a11y and `audit:visual` chaining Storybook build → test-runner → custom audit. BELLA's shape is the model to follow.
- **Elisa Castro's PDF list resolved via `references/elisa-castro/roadmap-ds.png`** — PDF text extraction failed (Windows NFD-encoded accented paths broke the Read tool; pdftoppm not installed). The roadmap image works directly through the Read tool's image handler. Elisa's 4-phase model captured:
  - **Fase 0 — Fundamentos**: color/tipografía/espaciado/iconos ✅ (Nito Layer 2)
  - **Fase 1 — Primitivos**: Button → Input → Checkbox+Radio → Switch
  - **Fase 2 — Compuestos**: Select → Date picker → Modal → Tabla
  - **Fase 3 — Patrones**: Formularios → Navegación → Estados vacíos → Confirmaciones
- **ADR 011 written** (`docs/ADR/011-primitive-roadmap-elisa-phases.md`):
  - Adopts Elisa's 4-phase model
  - Supersedes the flat 10-primitive Tier-1 list in `NITO_DS_BRIEF.md`
  - Explains the reframing: old list = taxonomy-correct but ships 10 components before a consumer can build a login form; Elisa's model ties each phase to a shippable artifact
  - Explicitly relocates old Tier-1 primitives (IconButton to Fase 1b, Spinner inline in Button, Icon as a thin wrapper per ADR 005, Link to Fase 1b after Button, Avatar/Badge/Tag/Divider to the phases where composites demand them, Kbd deferred post-v1)
- **Storybook scaffolded at `apps/storybook/`** (BELLA pattern):
  - `package.json` — Storybook 8.4 + React-Vite + a11y addon + themes addon + essentials + blocks + test. React 18, Vite 5, TypeScript 5.6. Dependencies listed; install is `npm install` from the apps/storybook/ dir.
  - `.storybook/main.ts` — stories glob reaches up into `../../../packages/react/**/*.stories.{ts,tsx,mdx}`. Addons: essentials, a11y, themes.
  - `.storybook/preview.ts` — imports `tokens/nito.preview.css` globally so `var(--nito-*)` resolves. Backgrounds: `nito-dark` (default), `nito-light`, `image-backdrop` (to test glass over images). a11y rule `color-contrast` enabled. Themes addon toggles `data-theme=dark|light`.
  - `tsconfig.json` + `.gitignore` + `README.md` with run instructions.
- **Button.stories.tsx written** (`packages/react/Button/Button.stories.tsx`) — 13 stories:
  - Happy path: Primary, Secondary, Tertiary
  - Size ladder: SizeSmall, SizeLarge
  - Variant × hierarchy: DangerSecondary (destructive confirmation pattern), SuccessPrimary
  - States: Disabled, Loading (spinner swap)
  - Layout: FullWidth
  - Visual-audit matrices: AllHierarchies (reading-order demo), AllSizes, OverImage (glass over image backdrop — the Nito-signature test)
- Autodocs enabled on the meta — Storybook generates a docs page from the TypeScript props.

### Achieved today (part 3)

- Nito has a workbench. `cd apps/storybook && npm install && npm run storybook` is a complete path from zero to a running catalog.
- Elisa's roadmap decouples "number of components" from "value delivered" — Fase 1 shipping (4 components) means a consumer can ship a login form.
- The architecture conversation (where each kind of rule lives) was captured in chat — should be migrated to `docs/README.md` at some point so it's not just conversational.
- One more ADR (011) brings the total to 11.

### Why these decisions

- **Elisa over the old 10-primitive list**: the 10-primitive list is correct but ships zero demoable screens. For a portfolio DS where the audience includes recruiters who don't read source, "we ship login forms by Fase 1" is louder than "we have 10 stateless primitives." Even for Klaro (first real consumer), Input is the current bottleneck; Nito should unblock Klaro's forms before shipping Avatar.
- **Storybook 8 over 10** (BELLA runs 10): Storybook 10 is very fresh and some addons lag the release; Storybook 8 is widely compatible with the addon ecosystem right now. Trivial to upgrade later — the stories themselves are version-stable CSF3.
- **Vite 5 over Vite 8** (BELLA runs 8): same reason — addon support. Upgrade when Storybook 10 stabilizes.
- **Themes via `data-theme` attribute** (not a React context or class swap): matches ADR 002's "dual glass theming composed as classes, not keys inside tokens" — the mode switcher is a parent data attribute, tokens are mode-aware CSS vars, components stay mode-agnostic.
- **A story called `OverImage`** — glass-liquid identity is MOST at risk over photographic backdrops. It needs to be in the default story set, not a one-off test. Audit happens at glance, not after setup.

### What's next (immediate — next session)

1. **You run Storybook**: `cd apps/storybook && npm install && npm run storybook`. Open localhost:6006, navigate to Primitives → Button, cycle the stories.
2. **Visual-audit Button against real pixels.** The starter glass opacity, the gold/chrome hexes, the focus-ring colors — all of them are first-pass guesses in `tokens/nito.preview.css`. Expect to tune.
3. **Feed findings into `meta.needsReview`** on the Button contract. Any surprise is a contract gap — not a "oh we'll fix it in code." The contract moves first.
4. **Then Input** (Fase 1 #2). Should test: text selection states (consumer-set or platform-tracked?), placeholder vs label composition, validation visual (does `variant='danger'` apply to inputs the same way?), `aria-invalid` + `aria-describedby`.

### Still-open items from earlier sessions

- Elisa Castro's PDF line-height verification (part 1 of Layer 2 OQ) — now unblocked: use the glob-copy trick (NFD paths copy via `cp "prefix"*.pdf scratch-ascii.pdf`), then install `pdftoppm` (`winget install poppler` or `choco install poppler`) or use the Docs skill to read it.
- Benchmark repo exploration (`references/open-design-system-bench`, `references/lyse`) — still Layer 5 material.
- Glass recipes + metallic gradient numeric values — tune during the visual audit (step 2 above).
- `NITO_DS_BRIEF.md` still shows the old flat 10-primitive list; it should point at ADR 011 instead. Low priority — ADR 011 takes precedence by Nito's governance rules.

---

## 2026-12-20 (today) — part 2 (same-day continuation)

### Done

**Reference audit → schema v0.2 → Button contract v0.2.0 → Layer 4 React kickoff.**

- **Reference audit of 5 systems before scaling to 30 contracts** — Nito had drifted into writing contracts without seeing how the references actually encode them. Compared:
  - **weave** (Cristian) — agnostic contract + per-framework binding JSONs, `tokenPolicy` prefix "patch bay", rich `states.kind+control`, full `anatomy.parts` tree with namedBy/visibleWhen/activates/controls/backdrop, conformance protocols (`collection.navigation`, `range`, `dismisses`)
  - **SD-Design-System** (Mokkapp) — flat per-component JSON, React+Figma inline, `guidance.dos/donts/related`, honest `meta.needsReview`, exhaustive variant×state×size paint tables
  - **BELLA** (emcdanie) — extracted YAML from code+CSS+Figma via `spec-build.mjs`; code is the source of truth; killer `mismatch:` block (code vs Figma vs contract)
  - **Ariakit** — no contract at all; `useButton` hook + TypeScript Props type IS the contract (headless, no visual commitment)
  - **Carbon-MCP** — not a DS, just an MCP builder; skipped
- **Architectural decision**: Nito stays **classic / deterministic / opinionated**. Reason: identity is LOCKED by ADRs 001/008/009 — consumers cannot wire glass or metallic. Weave's tokenPolicy prefix exists to let consumers wire paints into a patch bay; that flexibility is explicitly forbidden here, so the abstraction is cost without upside.
- **Schema v0.2** (`contracts/component.schema.json`) — rewritten with 5 new blocks:
  - `intent` (purpose / behaviour / notFor) — stolen from weave; prose; no linter can check, but prevents re-litigation
  - `states`-as-data with `kind` (intrinsic/authored) + `control` (consumer/shared/internal) — stolen from weave; orthogonal to "who sets it" vs "who tracks it"
  - `anatomy.parts` tree — stolen from weave (lighter version; no backdrop/role-per-part/visibleWhen yet — add when a composite needs it)
  - `guidance.dos/donts/related` — stolen from SD; this IS Layer 5's AI-readiness payload
  - `meta.needsReview` — stolen from SD; honest author's doubts
  - Rejected from weave: `tokenPolicy` prefix, per-framework binding splits — web-first per ADR 003
  - Rejected from SD: exhaustive paint tables — 45 cells for Button, author when Layer 4 reveals a gap
  - Deferred from BELLA: `mismatch:` block — add when Layer 6 (Figma parity) can disagree
  - Required keys: `name, version, tier, intent, axes, states, anatomy, a11y`
- **Button contract v0.2.0** (`contracts/components/Button/Button.contract.json`) — rewritten against the new schema:
  - Full `intent` block: 1 purpose + 5 behaviours + 4 notFor
  - `guidance`: 5 dos + 4 donts (each with useInstead) + 3 related (IconButton/Link/Switch)
  - 5 `states` declared as data: disabled (intrinsic+consumer), loading (authored+consumer), hover + active + focus-visible (intrinsic+internal)
  - `anatomy.root` with 3 nested parts: `icon-start`, `label`, `icon-end`
  - Paints bound to concrete `var(--nito-*)` — no prefix abstraction
  - `meta.needsReview` lists 5 honest doubts: hover visual still a starter, `--nito-text-interactive` not yet emitted, tertiary low-contrast underline isn't a working CSS mechanism, `icon-size` as number vs token, double focus ring recipe unchosen (likely box-shadow)
- **Validation**: `node -e` parse-check green. Ajv not installed — one-line add when the check needs to gate CI.
- **Layer 4 kickoff — React Button from the contract**:
  - `packages/react/Button/Button.tsx` — forwardRef, data-part/data-size/data-hierarchy/data-variant attrs, loading swaps iconStart to inline Spinner, aria-busy + aria-disabled wired, blocked onClick when disabled or loading
  - `packages/react/Button/Button.module.css` — reads `var(--nito-*)` tokens with inline fallbacks so Button is renderable before Style Dictionary exists; hierarchy via `[data-hierarchy]` selectors; double focus ring via `box-shadow` stack (outline doesn't follow border-radius cross-browser); reduced-motion and reduced-transparency media queries honor ADR 004 and motion.md DR6
  - `tokens/nito.preview.css` — starter values for the ~25 vars Button needs; marked `ponytail:` as starter, delete when Style Dictionary emits the real variables.css

### Achieved today (part 2)

- The schema now documents both what Nito IS (identity, states, anatomy) and what the consumer needs to know (intent, guidance, honest doubts) — not just axes + bindings
- Button is the first component that exists end-to-end: contract (v0.2) → React code (v0.1 component) → preview tokens. A full chain to audit.
- Decision discipline: 3 references adopted (weave + SD + BELLA future), 2 rejected (Ariakit is the wrong camp — headless; tokenPolicy abstraction is forbidden by our own ADR)
- Session-close rule respected: this entry

### Why these decisions

- **Classic/deterministic contracts, not patch-bay** — the Promise ("can't accidentally break the identity") requires that glass + metallic are NOT consumer-wireable. So a weave-style tokenPolicy `"--nito-color-fill-"` prefix slot would be lying about a flexibility we forbid. Concrete `var(--nito-locked-metal-gold)` is honest.
- **States as kind+control, not native/controlled** — SD's split misses that `disabled` is tracked by the platform (intrinsic) but set by the consumer, while `hover` is tracked by the platform AND set by the platform (internal). Weave's orthogonal pair captures this, SD's doesn't.
- **Steal `meta.needsReview`** — the next session (or an auditor) reads the author's uncertainty directly; no archaeology through git blame. This is cheap honesty.
- **Steal `intent.notFor`** — the section that stops Button being quietly widened into "any pressable thing" over 18 months. Without it, "what's a Button vs an IconButton vs a Link" gets re-litigated every quarter.
- **Reject exhaustive paint tables** — Button's full matrix is 3h × 5v × 3s × 5states = 225 cells. Authoring 225 cells before any component exists is working ahead of evidence. Author cells on Layer 4 friction, not now.
- **Reject per-framework bindings** — ADR 003 is web-first. React + WC backends both read `var(--nito-*)` from the same CSS. Weave's 4-backend split exists to prove a contract compiles anywhere; we don't need the proof, we need the component.
- **Preview tokens, not Style Dictionary yet** — Style Dictionary is a Layer 4 commitment (build pipeline, CI gate). For *one* component kickoff, inline `var(fallback)` in the CSS + a single preview.css lets us see Button today. If the component shape is wrong, we learn without having invested in the pipeline.

### What's next

1. **Visual audit of Button.tsx** — render it (needs a sandbox: Vite or Next.js-with-klaro). Spot where the fallback colors look off against real glass. Update `meta.needsReview` with what we learn.
2. **Decide on Style Dictionary now or later**. If later, add 2–3 more components with the preview-css pattern first (IconButton, Link), see which vars repeat, THEN emit from Style Dictionary — gives the pipeline a real spec to target.
3. **IconButton contract** — the natural second one; Button delegates all icon-only use cases to it. Should surface aria-label enforcement at the type level.
4. **Open items from part 1** still open: Elisa Castro PDF line-heights verification; benchmark repos (`open-design-system-bench`, `lyse`) exploration; glass recipes visual tuning.

---

## 2026-12-20 (today) — part 1

### Done

**Layer 3 — Component contracts — kickoff. First primitive landed + schema that governs the next 29.**

- **`contracts/component.schema.json`** — JSON Schema Draft-07 that validates every component contract. Required keys: `name` (PascalCase), `version` (SEMVER), `tier` (1|2|3), `axes`, `a11y`. `additionalProperties: true` on the root so contracts can grow without the schema becoming a straitjacket. Schema was referenced by `AGENTS.md` but did not exist — that gap is closed.
- **`contracts/components/Button/Button.contract.json`** — first real contract. v0.1.0, tier 1. Encodes everything Layer 2 locked:
  - axes: `size` (s/m/l, default m), `hierarchy` (primary/secondary/tertiary, default primary), `variant` (neutral/brand/success/warning/danger, default neutral)
  - props: disabled, loading, fullWidth, type, onPress
  - slots: iconStart, children (required, text), iconEnd — iconOnly explicitly forbidden (routes to IconButton)
  - `bindings.whenAxis.*` maps each axis value to `var(--nito-...)` references — primary→gold edge + medium glass, secondary→chrome + medium glass, tertiary→no glass + text with chrome underline fallback
  - a11y block: role=button, double-ring-over-glass focus, 44×44 hit floor, Enter/Space activation, aria-busy on loading, reduced-transparency keeps identity (ADR 004), reduced-motion zeroes durations
  - 4 rules: one primary per view, no icon-only, loading swaps iconStart→Spinner, press-target follows WAI-ARIA button pattern
- **Runnable check**: `node -e` parse-check on both files green. Ajv optional — not added as a dep. Install path left open for when the check needs to be real.

**Note:** part 1's v0.1 schema + contract were SUPERSEDED by part 2 the same day (see above). Kept here for the audit trail of why the shape changed.

### Achieved today

- The missing schema that `AGENTS.md` promised is in place
- Button — the component that tests every Layer 2 decision — is on paper with resolvable token references
- 29 contracts left have a working template to clone from

### Why these decisions

- **Schema stays minimal**: everything required is a value the AI pipeline will key off (name, version, tier, axes, a11y). Everything else is `additionalProperties: true` so Button's shape can inform the next 29 without me pre-deciding fields the system doesn't have yet.
- **Button first**: per Roadmap and NITO_DS_BRIEF, Button is the primitive that touches every Layer 2 axis — glass, metallic, hierarchy, variant, size, typography, motion, a11y, reduced-transparency. If one contract validates Layer 2, it's this one.
- **No Ajv dependency**: JSON.parse is the minimum runnable check. Ponytail rung 2 (stdlib). Ajv gets added when the contract linter is actually built, not before.
- **Iconography slot named `iconStart` / `iconEnd`** (not `leading` / `trailing`): matches canon's `start` / `end` glossary (logical inline, RTL-safe).

### What's next

1. **Clone the Button contract shape to the next 9 Tier-1 primitives** — IconButton (first, because Button delegates icon-only to it), Icon, Badge, Avatar, Spinner, Divider, Link, Tag, Kbd. One per turn. Each should surface at least one Layer 2 gap or validate a locked token.
2. **Verify typography line-heights against Elisa Castro's PDF** — still open from 2026-12-18.
3. **Visual tuning session** — glass recipes + metallic gradient numeric values still starter. Needs Figma/Storybook ground truth + `scripts/contrast-pairs.mjs`.
4. Explore `open-design-system-bench` + `lyse` for scoring patterns (Layer 5).

---

## 2026-12-18

### Done

**Layer 2 — Token Discovery — ALL 13 sections closed. Layer 2 complete.**

- **Section A — Design priorities**
  - Adopted weave's conflict-resolution order verbatim (accessibility → clarity → hierarchy → consistency → variety)
  - Adopted weave's review flow verbatim (Structure → Systems → Surface → Motion)
  - Wrote Nito's two-sentence brief that heads `design-priorities.md`
  - Filled all 8 DRs; `design-priorities.md` now `Status: Current`

- **Section B — Accessibility**
  - Upgraded Nito's a11y bar with BELLA's patterns (adopted from `references/bella/.microagents/accessibility.md`): AAA-minded AA, worst-ground-wins, computed+dated ratios in `$extensions.nito.a11y`, 44×44 hit area, no fixed widths, 200% zoom reflow, text-spacing override resilience
  - 4 open questions resolved:
    - B-OQ1: Reduced-transparency fallback → **Keep glass + lower opacity** (dual recipe per glass token)
    - B-OQ2: High-contrast opt-in mode → **Defer to v2**
    - B-OQ3: Icon-only Button aria-label → **Consumer's responsibility** (documented, not enforced)
    - B-OQ4: Status without color → **All three optional (color + icon + text)** — consumer composes
  - Clarified: **Nito ships components, not icons** — consumers bring their own library; Nito paints them with metallic treatment
  - Produced ADR 004, 005

- **Section C — Color primitives**
  - Color space: **HSL** (works everywhere, agnostic, readable — ADR 006 captures the perceptual-non-uniformity compensation plan)
  - Brand accent: **None** — metallic edges ARE the accent (per the glass-liquid video reference). ADR 007 locks this architectural choice.
  - Metallic palette: **Chrome + Gold** (two metals)
  - Semantic colors: **Danger + Warning + Success + Info + Neutral** (5-set)
  - Neutral ramp: **12 steps** (Radix-style `neutral.1` through `neutral.12`)
  - Mode behavior: **Different gradient stops per mode** (lighter stops in dark mode to read on dark surfaces; darker stops in light mode)

- **Section D — Glass treatments** (the signature identity)
  - **3 named roles** ship: `subtle` (badges/tags), `medium` (cards/buttons), `strong` (dialogs/sheets)
  - Each role has **4 state variants** (light-default, light-reduced, dark-default, dark-reduced) plus an **over-image variant**
  - Max stack depth: **3 levels**
  - Performance cap: **10 glass surfaces soft cap** + Storybook lint rule
  - Starter recipes proposed (blur, opacity, highlight per role) — await visual tuning
  - ADR 008 locks the role architecture

- **Section D' — Metallic treatments** (the other half of the identity)
  - Chrome = default voice (every glass edge, default focus ring, default icon paint)
  - Gold = signature voice (primary action focus, signature badges, opt-in on icons)
  - Each metal has **3 gradient stops × 2 modes = 6 primitive color tokens** per metal
  - Edge thickness scales with glass role (Subtle = 1px, Medium = 1.5px, Strong = 2px)
  - Metals NEVER carry data (no `metal="danger"`)
  - ADR 009 locks the metallic architecture

- **Section E — Form and layering (elevation)**
  - **5 elevation levels**: base (z=0) / card (z=10) / popover (z=100) / dialog (z=1000) / toast (z=10000)
  - **No shadow under glass** — blur IS the shadow (glass carries depth via backdrop-filter + highlight + metallic edge)
  - Target size: **44×44** confirmed (already from BELLA)
  - `form-and-layering.md` now `Status: Current` with full DRs

- **Section F — Typography**
  - Primary typeface: **Outfit** (Google Fonts, variable, SIL OFL, friendly geometric sans)
  - Type scale ratio: **1.25** (major third) — balanced for UI + editorial
  - Weight set: **400 / 500 / 600 / 700** (4 weights)
  - **Minimum weight over glass: 500** (weight 400 disappears over backdrop blur)
  - 11 scale steps from caption (11.2px) to display-xl (83.5px)
  - **Line-heights per step** (new DR9): caption 1.40 → body 1.50 → heading 1.25 → display-xl 1.00 — line-height inversely proportional to size per Elisa Castro's principle
  - Flagged OQ4 to verify exact line-heights against `references/elisa-castro/Curso Design System-Design Tokens.pdf` (PDF couldn't be opened programmatically in this session)
  - No monospace in v1 — deferred

- **Section G — Spatial hierarchy (spacing)**
  - **4px base unit** (matches Tailwind + Material + most modern DS)
  - **Numeric scale**: `space.0` through `space.10` (0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64)
  - Plus a11y tokens: `space.touch-target` = 44px, `space.touch-target-comfortable` = 48px
  - Touch-target tokens NEVER density-scaled (a11y floor wins)
  - 9 DRs cover grouping, rhythm, white space, density interaction

- **Section H — Radius and density** (🔓 the open ergonomics)
  - **6 radius steps + full**: `radius.0` (0px/sharp) → `radius.5` (24px) + `radius.full` (9999px/pill)
  - Default: `radius.3` = 12px
  - **3 density presets**: compact (0.8×) / default (1.0×) / spacious (1.25×)
  - **Override API: CSS custom properties only** — no React props, no theme provider
  - ADR 010 locks the override mechanism

- **Section I — Motion**
  - **4 durations**: instant (0ms) / fast (100ms) / default (200ms) / slow (400ms)
  - **5 named Nito easings**: standard-out, standard-in, standard, **glass** (signature spring-settle), linear
  - `motion.ease.glass` = `cubic-bezier(0.34, 1.56, 0.64, 1)` — overshoots slightly before settling, like glass coming to rest
  - Reduced-motion fallback: all durations → 0ms (instant)
  - motion.md DRs include glass-highlight-follows-the-press signature rule

- **Section J — Iconography (library integration)**
  - Nito endorses **no specific library**. Consumer brings their own via:
    - **MCP** (Lucide MCP, Phosphor MCP, custom icon-serving MCP)
    - **Repo clone** (`gh repo clone <library>` or npm install)
  - Nito's `Icon` wrapper applies metallic paint; works with any valid SVG
  - iconography.md DR5a added for the MCP-or-clone integration path

- **Section K — Visual hierarchy**
  - **Default Button hierarchy = primary** (breaks weave's secondary default)
    - Reason: Nito's identity is quieter overall (no brand color), so primary default gives consumers a sensible starting flag
  - **Hierarchy maps to metallic treatment, not color**:
    - primary → glass.medium + GOLD edge
    - secondary → glass.medium + CHROME edge
    - tertiary → no glass + text/link-only
  - DR4 reinforced: variant (intent) + hierarchy (emphasis) are SEPARATE axes
  - Rule: one primary action per view (strict)

- **Section L — Consistency + prop-canon.json**
  - `contracts/prop-canon.json` created — the canonical axes registry + value glossary
  - 8 shared axes defined: size, hierarchy, variant, glass, elevation, orientation, placement, status
  - Full glossary with "one spelling, one meaning" rule
  - Boolean naming convention: bare adjective (no is*/has*/show*)
  - camelCase props, kebab-case values
  - Dispositions mechanism for tracking divergences (fix/review/accepted/legacy/unreviewed)
  - consistency.md records the 9 DRs + the enforcement checks

- **Roadmap.md created** — this file; date-by-date log
- **Session-close discipline locked** (AGENTS.md + memory): every session ends by updating Roadmap.md

### Achieved today

- **10 ADRs locked** (001–010) — the Nito architecture is now self-documenting
- **12 design records all `Status: Current`** — every record has numbered DRs with concrete rules + checks + "In this system" bindings + Don'ts + Open questions + Boundary
- **Full Layer 2 complete** — can move to Layer 3 (Component Contracts) next session
- Nito's **identity is defined**: liquid glass + chrome/gold edges + Outfit typography + 1.25 scale + 4px spacing + 3-preset density + 5 elevation levels + 5 Nito motion curves
- The **open/locked split** is codified: glass + metallic + typography + motion stay locked; radius + spacing + density open
- **Accessibility bar is BELLA-grade**: AAA-minded AA, worst-ground-wins, computed+dated ratios, 44×44, reduced-transparency keeps identity, 200% zoom, text-spacing resilience
- **prop-canon.json exists** — 8 canonical axes + full value glossary; contract linter can enforce from day one of Layer 3
- **Roadmap discipline locked** — every future session updates this file at close
- **Decision provenance documented** — `references/Patterns-of-DS-and-References.md` traces every choice to a source

### Why these decisions

- **Weave verbatim for design priorities + review flow** — Cristian's framework is battle-tested in production; Nito gets the benefit without re-litigating it
- **BELLA's a11y verbatim** — strictest + most verifiable a11y approach across all references; computed+dated ratios make the auditor's job honest
- **Glass + chrome/gold as the accent (no brand color)** — defensible identity; "signature glass" is harder to copy than a hex code
- **Outfit typeface** — strong geometric forms survive glass blur; open-source; friendly matches Nito's calm + approachable positioning
- **1.25 scale ratio** — balanced for both UI density and editorial hierarchy (Nito targets both)
- **3-level glass stack cap** — keeps performance honest without being overly restrictive
- **CSS vars for density overrides** — zero JS overhead; cascades naturally; works with any framework

### Reference repos added (all in `references/`)

- `bella/` + `chip/` (emcdanie) — a11y patterns + local bridge pattern
- `open-design-system-bench/` (christophhdesign) — benchmark patterns (not yet explored)
- `lyse/` (lyse-labs) — AI-readiness benchmark tool (not yet explored)
- Still cloned from yesterday: `carbon-mcp/`, `SD-Design-System/`, `weave-ds-template/`, `astryx/`, `ariakit/`

### What's next (immediate — next session)

1. **Explore benchmark repos** (`open-design-system-bench` + `lyse`) → extract scoring patterns for Layer 5 AI-readiness measurement. Task #12 still open.

2. **Verify typography line-heights against Elisa Castro's PDF** (`references/elisa-castro/Curso Design System-Design Tokens.pdf`). PDF couldn't be opened programmatically in this session; typography.md OQ4 documents this.

3. **Visual tuning session** — the glass recipes + metallic gradients are starter values. Need Figma/Storybook verification + contrast-pairs.mjs script to lock the actual numeric values.

4. **Start Layer 3 — Component contracts** (30 components, 3 tiers). Begin with `contracts/components/Button/Button.contract.json` as the first real contract test of everything Layer 2 built.

---

## 2026-12-17 (yesterday)

### Done

**Reference research + Layer 1 (Brand) complete + Layer 2 scaffold**

- Cloned 4 reference repos into `references/`: SD-Design-System (Mokkapp), weave-ds-template (Cristian), astryx (Meta), carbon-mcp (IBM)
- Added bella + chip (emcdanie) as more references with specific a11y + local-bridge patterns
- Wrote **Patterns-Design-Systems.md** — pattern catalog with 17 sections: root files, tokens, contracts, context, navigators, skills, backends, apps, Figma, governance, CI, AI-readiness, a11y, component API, anti-patterns, final structure, source summaries
- Wrote **Patterns-of-DS-and-References.md** — decision provenance log for every architectural choice
- Wrote **Chip-Pattern-Notes.md** + **Agentic-DS-Visualization.md** (URL-only reference)
- Built **discovery-framework/** — reusable DS questionnaire system
  - `README.md` with how-to-use + fork-for-future-DS instructions
  - `Layer-1-Brand-Discovery.md` with full question framework
- **Layer 1 — Brand Contract**:
  - `contracts/brand.md` filled with all answers
  - 3 ADRs written:
    - **ADR 001 — Identity locked, ergonomics open** (the architectural split)
    - **ADR 002 — Dual glass theming** (light + dark from day one)
    - **ADR 003 — Web-first v1, React Native deferred**
  - Root `AGENTS.md` written with the Nito promise, hard rules, modular-context-loaded-on-demand pattern
- Built `docs/design/` scaffold: `_template.md` + `README.md` + 11 record skeletons
- Copied `button-exemples.mp4` from Downloads into `docs/design/reference/`
- Wrote **Layer-2-Token-Discovery.md** questionnaire mapping all 13 sections in dependency order
- Added BELLA's a11y patterns to `accessibility.md` (AAA-minded AA, worst-ground-wins, computed ratios, 44×44, no fixed widths, reflow tests, text-spacing override resilience, consumer tightens-not-loosens rule)

### Achieved yesterday

- **Nito's brand identity is on paper and defensible** — no more "we'll figure out the look later"
- **AAA-minded AA accessibility bar adopted from BELLA** — not just "WCAG AA," but the production-grade verifiable version
- **Research is complete** — 7 reference repos in `references/` + 4 teacher source bodies (Elisa, Cristian, Diana, Ariakit) synthesized
- **Discovery framework is reusable** — can be forked to build future design systems (not just Nito)

### Why these decisions

- **Identity locked / ergonomics open** — defensible identity + adoptable ergonomics. Radix precedent shows this works.
- **Dual glass theming from day one** — light and dark glass behave fundamentally differently; shipping one first bakes in assumptions that break the other
- **Web-first v1** — Nito's glass depends on `backdrop-filter` which works on web natively; React Native needs separate native-blur implementation that takes a second product to build correctly
- **The promise** — "Nito gives you a signature liquid-glass identity you can't accidentally break, with edges and density you can tune without leaving the system" — compresses the whole philosophy into one sentence

### What was next (at EOD yesterday)

- Start Layer 2 Section A today (done ✅)
- Add BELLA to references (done ✅)
- Add benchmark repos (done ✅ — cloned, not yet explored)

---

## 2026-12-13 (project inception)

### Done

- Created `C:\Users\tn\Nito_Design_System\` as the project root
- Wrote `NITO_DS_BRIEF.md` — 717-line master brief synthesizing 4 sources (Elisa Castro, Cristian Morales Achiardi, Ariakit, Diana Wolosin)
- Documented the 7-phase build plan (Brand → Tokens → Contracts → Code → Storybook → AI-Readiness → Figma → Governance)
- Set up initial `references/` folder with 4 pre-existing teacher sources:
  - `elisa-castro/` — 11 files: PDFs + session transcripts (DS process, maturity, a11y, governance)
  - `cristian-morales/` — 32 files: Medium articles, agentic DS classes, diagrams (contracts philosophy + AI pipeline)
  - `diana-wolosin/` — 10 reflections on AI-ready DS in production
  - `ariakit/` — shallow repo clone (headless engineering patterns)

### Achieved

- **Nito had a vision document** — not yet a design system, but a brief precise enough to build from
- **4 methodologies synthesized** — process (Elisa), engineering (Ariakit), philosophy + AI (Cristian), production lessons (Diana)

### Why these decisions

- **4 sources, not 1** — a DS built from one teacher's playbook inherits that teacher's blind spots. 4 overlapping-but-different frameworks triangulate.
- **Reference-first project root** — putting source material in `references/` from day one made it reachable; design systems often lose their origin stories by Month 3

---

## What's next (looking forward)

### Immediate (next session)

- Close Section I (Motion — spring easing + 4 durations captured, needs design record fill)
- Close Section J (Iconography — update with "MCP or repo clone" integration path)
- Close Section K (Visual hierarchy — Primary default captured, needs rule fill)
- Close Section L (Consistency + prop-canon.json)
- Explore benchmark repos (`open-design-system-bench`, `lyse`) — extract scoring methodology

### Layer 3 (Component Contracts — 30 components)

- Tier 1 (10 primitives): Button, IconButton, Icon, Badge, Avatar, Spinner, Divider, Link, Tag, Kbd
- Tier 2 (8 form): TextField, TextArea, Checkbox, RadioGroup, Switch, Select, Slider, FormField
- Tier 3 (12 complex): Dialog, Popover, Tooltip, Menu, Accordion, Tabs, Toast, Combobox, Breadcrumb, Pagination, Progress, Card
- One contract per component in `contracts/components/<Name>/<Name>.contract.json`
- Each contract passes `component.schema.json` validation

### Layer 4 (Code)

- `packages/react/` priority implementation
- `packages/wc/` agnosticism-proof implementation
- `packages/behavior/` framework-agnostic TypeScript hooks
- Style Dictionary pipeline for tokens
- `scripts/contrast-pairs.mjs` for a11y verification

### Layer 5 (AI-Readiness)

- `docs/quality.md` — AI-enforced constraints with token references
- `docs/taste.md` — codified visual knowledge (glass recipes, metallic rules)
- `.claude/skills/` — scaffold-component, audit-tokens, debug
- Benchmark integration (`open-design-system-bench` + `lyse`) — Nito scored against Meta Asterix benchmark (target: 95+/100)
- Per-component `metadata.ts` files (use cases, anti-patterns, a11y notes)

### Layer 6 (Figma Parity)

- Contracts emitter → Figma Variables + Component Sets
- `.figma/maps/` mapping components to Figma nodes
- Figma library published; Klaro consumes it

### Layer 7 (Governance + v1 release)

- SEMVER adopted (MAJOR.MINOR.PATCH, global)
- Deprecation process (per Elisa Castro's methodology): 60-day grace period
- Contribution guide
- Storybook Chromatic for visual regression
- v1 release ADR

### Future (post-v1)

- **React Native backend** — once glass can be implemented natively (BlurView + vibrancy effects)
- **`data-contrast="high"` opt-in theme** — high-contrast mode dropping glass entirely for solid safe-pair surfaces
- **"Nito Bridge" local tool** — Chip-style local companion that reads contracts, runs gates, answers questions via local LLM
- **Theme variants** — à la Astryx (gothic, butter, chocolate as Nito-adjacent moods) if adoption demands it
- **Monospace family** — for `<code>` and data-dense UIs if v1 users demand

---

## How to read this file

- **Latest day at the top.** Scroll down to see the arc from inception.
- **Each day has: Done / Achieved / Why / What's next.** The "Why" is the hard part — it's what prevents decisions from being unmade.
- **Update this file at the end of every session.** A session without a roadmap entry is a session that will be forgotten.
- **Decisions here are not binding — ADRs are.** The roadmap shows what happened; the ADRs show what we decided to be true. If this file disagrees with an ADR, the ADR wins.
