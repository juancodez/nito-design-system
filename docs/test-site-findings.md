# What the test site showed

The client portal in [`apps/react-sandbox`](../apps/react-sandbox/) is a whole small product built only with Nito: sign-in, projects, approvals, files, feedback, invoices, settings. The rule was no custom component, only layout, text and tokens. Everything that broke the rule or got in the way is listed here. The first version was built with 26 components; the gaps below led to 25 more ([ADR 017](./ADR/017-third-component-wave.md)), and the portal now uses them.

**Date:** 2026-12-23

## Fixed in Nito

| Found | Fix |
|---|---|
| DatePicker was taller than Select and Input beside it, because it took the page's line height and font size | Uses its own (0.2.1) |
| Every form had to widen its controls by hand | Input, TextArea, Select and DatePicker fill their FormField (0.3.0) |
| Tab content sat 8px inside the tabs and the page edge | TabPanel has no inline padding (0.2.1) |

## Was missing, now in Nito

| Gap | Answer |
|---|---|
| App header and navigation | AppShell, NavList |
| Text styles | Text, Heading |
| Layout helpers that follow density | Stack, Grid |
| Links that work with a router | `LinkProvider` |
| Tables on phones | Table `stacked` |
| Label and value pairs | DescriptionList |
| Toasts covering the page | Four at once, one on phones |
| Text for screen readers only | VisuallyHidden |

## Found while moving the portal over

| Found | Fix |
|---|---|
| The skip link changed the address, which a router after `#` reads as a page | It moves the focus and leaves the address alone |
| A count in the navigation could not say what it counts | NavItem takes text for screen readers in `count` |
| A list could open taller than a short screen | Floating panels stop at the edge and scroll |

## Still written by hand

The filter toolbar, the settings sections and the sign-in page are layout in the portal's own CSS. One product is not enough to know their general form.

## Worked without changes

Density across a whole app, both themes, focus handling in dialogs, form errors, card links, and the exclusive accordion. axe found no problem inside a component on any page.
