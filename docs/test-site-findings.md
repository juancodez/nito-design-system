# What the test site showed

The client portal in [`apps/react-sandbox`](../apps/react-sandbox/) is a whole small product built only with Nito: sign-in, projects, approvals, files, feedback, invoices, settings. It uses all 26 components. The rule was no custom component, only layout, text and tokens. Everything that broke the rule or got in the way is listed here.

**Date:** 2026-12-23

## Fixed in Nito

| Found | Fix |
|---|---|
| DatePicker was taller than Select and Input beside it, because it took the page's line height and font size | Uses its own (0.2.1) |
| Tab content sat 8px inside the tabs and the page edge | TabPanel has no inline padding (0.2.1) |

## Missing, in order of need

1. **App header and navigation.** The biggest piece of custom CSS: a sidebar that becomes a top bar, with a current item and a count. Every product needs one.
2. **Controls that fill their field.** Input, TextArea, Select and DatePicker have their own widths. Every form had to set `--nito-input-inline-size`, `--nito-select-inline-size` and `--nito-datepicker-inline-size` to 100%. Inside a FormField, filling should be the default.
3. **Text styles.** Headings, lead text and small text were rebuilt from type tokens. A `Text` and `Heading` component, or documented classes, would stop each product from choosing differently.
4. **Layout helpers.** Stack, row and grid were written by hand, each multiplying its gap by density. It is easy to forget, and then density stops working there.
5. **Links that work with a router.** Link, Card and Breadcrumb render a plain `<a>`. That is fine with addresses after `#`, but Next.js or React Router would reload the page. They need a way to pass the router's own link.
6. **Tables on phones.** Five columns scroll sideways, and the status and total are out of view. Table needs a stacked form or a way to say which columns matter.
7. **A list of label and value pairs.** Used twice (project facts, invoice details).
8. **Toasts cover the page on phones.** Three in a row hide almost half the screen. Limit how many show at once.

## Not needed

Tooltip, Menu, Combobox, Pagination and Slider never came up. They can wait until a product asks.

## Worked without changes

Density across a whole app, both themes, focus handling in dialogs, form errors, card links, and the exclusive accordion. axe found no problem inside a component on any page.
