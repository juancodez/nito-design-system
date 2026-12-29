#!/usr/bin/env node
/** Keyboard and focus behavior that axe cannot see, driven through real stories with real key presses.
 *  Usage: npm run check:behavior [-- <test name substring>]   Needs Storybook running. */
import assert from "node:assert/strict";
import { launch, listStories, openStory, pool } from "./lib/storybook.mjs";

const active = (page) => page.evaluate(() => {
  const e = document.activeElement;
  return { label: e.getAttribute("aria-label") ?? "", text: e.textContent.trim(), role: e.getAttribute("role") ?? e.tagName.toLowerCase(), inDialog: !!e.closest("[aria-modal=true]") };
});
const keys = async (page, ...list) => { for (const k of list) await page.keyboard.press(k); };

const tests = {
  "Dialog: typing in a controlled field keeps focus": ["primitives-dialog--with-controlled-form", async (page) => {
    await page.getByRole("button", { name: "Rename project" }).click();
    assert.equal((await active(page)).label, "Project name", "focus starts on the first field");
    await page.keyboard.type("Nito");
    assert.equal(await page.getByLabel("Project name").inputValue(), "Nito");
  }],
  "Dialog: Tab stays inside, Escape restores focus": ["primitives-dialog--with-controlled-form", async (page) => {
    await page.getByRole("button", { name: "Rename project" }).click();
    for (const key of ["Tab", "Shift+Tab"]) for (let i = 0; i < 7; i++) {
      await page.keyboard.press(key);
      assert.ok((await active(page)).inDialog, `${key} ${i + 1} left the dialog`);
    }
    await page.keyboard.press("Escape");
    assert.equal(await page.getByRole("dialog").count(), 0);
    assert.equal((await active(page)).text, "Rename project");
  }],
  "Dialog: Escape in an open Select closes only the Select": ["primitives-dialog--with-controlled-form", async (page) => {
    await page.getByRole("button", { name: "Rename project" }).click();
    await page.getByRole("combobox", { name: "Visibility" }).click();
    await page.keyboard.press("Escape");
    assert.equal(await page.getByRole("listbox").count(), 0);
    assert.equal(await page.getByRole("dialog").count(), 1);
  }],
  "Checkbox: uncontrolled toggles its tick": ["primitives-checkbox--uncontrolled", async (page) => {
    const tick = page.locator("svg").last();
    assert.equal(await tick.isVisible(), false);
    await keys(page, "Tab", "Space");
    assert.equal(await tick.isVisible(), true);
    await keys(page, "Space");
    assert.equal(await tick.isVisible(), false);
  }],
  "DatePicker: arrows move DOM focus, Enter commits, focus returns": ["primitives-datepicker--sunday-first-german", async (page) => {
    await keys(page, "Tab", "ArrowDown");
    assert.match((await active(page)).label, /20\. Dezember 2026/);
    await keys(page, "ArrowRight", "ArrowDown");
    assert.match((await active(page)).label, /28\. Dezember 2026/);
    await keys(page, "Home");
    assert.match((await active(page)).label, /^Sonntag/);
    await keys(page, "PageDown");
    assert.match((await active(page)).label, /27\. Januar 2027/);
    await keys(page, "Enter");
    assert.equal(await page.getByRole("grid").count(), 0);
    assert.equal((await active(page)).role, "combobox");
    assert.match((await active(page)).text, /2027/);
  }],
  "DatePicker: the calendar stays on a narrow screen": ["primitives-datepicker--default", async (page) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await keys(page, "Tab", "Enter");
    await page.getByRole("grid").waitFor();
    const { left, right } = await page.locator("[data-part=panel]").evaluate((n) => (n.getAnimations().forEach((a) => a.finish()), n.getBoundingClientRect().toJSON()));
    await page.setViewportSize({ width: 1280, height: 800 });
    assert.ok(left >= 0 && right <= 360, `panel spans ${left} to ${right}`);
  }],
  "DatePicker: Escape on a month button closes": ["primitives-datepicker--default", async (page) => {
    await keys(page, "Tab", "Enter", "Shift+Tab", "Enter");
    assert.equal((await active(page)).label, "Next month", "month button keeps focus after paging");
    await keys(page, "Escape");
    assert.equal(await page.getByRole("grid").count(), 0);
    assert.equal((await active(page)).role, "combobox");
  }],
  "DatePicker: out-of-range day cannot be committed": ["primitives-datepicker--with-min-max", async (page) => {
    await page.getByRole("combobox").click();
    const before = await page.getByRole("combobox").textContent();
    const blocked = page.locator("[role=gridcell][aria-disabled=true]").first();
    for (let i = 0; i < 12 && !(await blocked.count()); i++) await page.getByLabel("Next month").click();
    await blocked.click({ force: true });
    assert.equal(await page.getByRole("grid").count(), 1);
    assert.equal(await page.getByRole("combobox").textContent(), before);
  }],
  "Select: type-ahead, commit, close on Tab": ["primitives-select--long", async (page) => {
    await keys(page, "Tab", "ArrowDown");
    const wanted = (await page.getByRole("option").last().textContent()).trim();
    await page.keyboard.type(wanted.slice(0, 3));
    const highlighted = page.locator("[data-highlighted]");
    assert.ok((await highlighted.textContent()).startsWith(wanted.slice(0, 3)));
    assert.ok(await highlighted.evaluate((o) => {
      const a = o.getBoundingClientRect(), b = o.closest("[data-part=panel]").getBoundingClientRect();
      return a.top >= b.top - 1 && a.bottom <= b.bottom + 1;
    }), "highlighted option is scrolled into view");
    await keys(page, "Enter");
    assert.equal(await page.getByRole("listbox").count(), 0);
    assert.ok((await page.getByRole("combobox").textContent()).includes(wanted.slice(0, 3)));
    await keys(page, "Enter", "Tab");
    assert.equal(await page.getByRole("listbox").count(), 0);
  }],
  "Tabs: arrows select and wrap": ["primitives-tabs--default", async (page) => {
    const tabs = page.getByRole("tab");
    await tabs.first().focus();
    await keys(page, "ArrowRight");
    assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");
    await keys(page, "Home", "ArrowLeft");
    assert.equal(await page.locator("[role=tab]:not(:disabled)").last().getAttribute("aria-selected"), "true");
    assert.equal(await page.getByRole("tabpanel").count(), 1);
  }],
  "Table: clickable rows are reachable": ["primitives-table--clickable", async (page) => {
    const alerts = [];
    page.on("dialog", (d) => (alerts.push(d.message()), d.dismiss()));
    await keys(page, "Tab");
    assert.equal((await active(page)).role, "tr");
    await keys(page, "Enter", "Space");
    assert.equal(alerts.length, 2);
  }],
  "Table: scrolling region is a tab stop and its header sticks": ["primitives-table--sticky-scroll", async (page) => {
    await keys(page, "Tab");
    assert.deepEqual([(await active(page)).role, (await active(page)).label], ["region", "Log entries"]);
    const top = () => page.locator("th").first().evaluate((e) => Math.round(e.getBoundingClientRect().top));
    const before = await top();
    await keys(page, "End");
    await page.waitForFunction(() => document.activeElement.scrollTop > 50);
    assert.equal(await top(), before);
  }],
  "Toast: timer pauses while hovered, dismiss keeps focus": ["primitives-toast--interactive", async (page) => {
    await page.clock.install();
    await page.locator("#storybook-root button").first().click();
    const toast = page.locator("[data-part=toast]").first();
    await toast.hover();
    await page.clock.runFor(30_000);
    assert.equal(await toast.count(), 1, "still there while hovered");
    await page.mouse.move(0, 0);
    await page.clock.runFor(30_000);
    assert.equal(await toast.count(), 0, "expires once the pointer leaves");
    await page.locator("#storybook-root button").first().click();
    await page.getByLabel("Dismiss notification").first().press("Enter");
    assert.equal((await active(page)).label, "Notifications");
  }],
  "Button: loading does not submit its form": ["primitives-button--loading", async (page) => {
    const submitted = await page.evaluate(() => {
      const button = document.querySelector("#storybook-root button");
      const form = document.createElement("form");
      button.parentElement.insertBefore(form, button);
      form.append(button);
      button.type = "submit";
      let count = 0;
      form.addEventListener("submit", (e) => (e.preventDefault(), count++));
      button.click();
      return count;
    });
    assert.equal(submitted, 0);
  }],
  "FormField: radio group and select take the field label": ["patterns-fase-3--formularios-signup-multi", async (page) => {
    for (const control of await page.locator("[role=combobox],[role=radiogroup]").all()) {
      const name = await control.evaluate((e) => (e.getAttribute("aria-labelledby") ?? "").split(" ").map((id) => document.getElementById(id)?.textContent ?? "MISSING").join(" ").trim());
      assert.ok(name && !name.includes("MISSING"), "aria-labelledby resolves");
    }
  }],
  "Density: spacing scales, the 44px target does not": ["patterns-density--presets", async (page) => {
    const [compact, normal, spacious] = await page.locator("[data-density]").evaluateAll((all) => all.map((d) => {
      const button = d.querySelector("button"), cs = getComputedStyle(button);
      return { pad: parseFloat(cs.paddingInlineStart), height: button.getBoundingClientRect().height, font: cs.fontSize };
    }));
    assert.ok(Math.abs(compact.pad - normal.pad * 0.8) < 0.1 && Math.abs(spacious.pad - normal.pad * 1.25) < 0.1, "padding follows the preset");
    assert.ok([compact, normal, spacious].every((d) => d.height >= 44 && d.font === normal.font));
  }],
  "Link: external says so and is safe": ["primitives-link--in-text", async (page) => {
    const link = page.getByRole("link", { name: "WCAG 2.2 (opens in a new tab)" });
    assert.deepEqual([await link.getAttribute("target"), await link.getAttribute("rel")], ["_blank", "noopener"]);
  }],
  "Link: a router can draw it, and nothing reloads": ["primitives-link--with-router", async (page) => {
    await page.evaluate(() => { window.stillHere = true; });
    await page.getByRole("link", { name: "invoices" }).click();
    await page.getByText("You are at /invoices").waitFor();
    assert.equal(await page.evaluate(() => window.stillHere), true);
  }],
  "Card: a linked card is one link covering all of it": ["primitives-card--linked", async (page) => {
    assert.equal(await page.getByRole("link").count(), 2);
    const box = await page.locator("[data-linked]").first().boundingBox();
    await page.mouse.click(box.x + box.width - 8, box.y + box.height - 8);
    assert.equal(await page.evaluate(() => location.hash), "#lumen");
  }],
  "Tag: the remove button names and removes its tag": ["primitives-tag--removable", async (page) => {
    await page.getByRole("button", { name: "Remove Print" }).press("Enter");
    assert.deepEqual(await page.locator("[data-part=label]").allTextContents(), ["Branding", "Signage"]);
  }],
  "Avatar: a broken image falls back to initials": ["primitives-avatar--broken-image", async (page) => {
    await page.getByText("Y", { exact: true }).waitFor();
    assert.equal(await page.getByRole("img", { name: "Yuki" }).count(), 1);
  }],
  "Progress: value is spoken as shown": ["primitives-progress--outcomes", async (page) => {
    const bar = page.getByRole("progressbar", { name: "Files checked" });
    assert.deepEqual([await bar.getAttribute("aria-valuenow"), await bar.getAttribute("aria-valuetext")], ["2", "2 of 5 files"]);
  }],
  "TextArea: takes the field label, Enter adds a line": ["primitives-textarea--in-form-field", async (page) => {
    const field = page.getByRole("textbox", { name: /Message/ });
    await field.focus();
    await keys(page, "Control+End", "Enter");
    assert.match(await field.inputValue(), /\n$/);
    assert.equal(await field.evaluate((e) => e.required && !!document.getElementById(e.getAttribute("aria-describedby"))), true);
  }],
  "Breadcrumb: the last item is the current page, not a link": ["primitives-breadcrumb--default", async (page) => {
    assert.equal(await page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link").count(), 2);
    assert.equal(await page.locator("[aria-current=page]").textContent(), "Signage");
  }],
  "Accordion: keyboard opens, exclusive closes the rest": ["primitives-accordion--exclusive", async (page) => {
    const open = () => page.locator("details").evaluateAll((all) => all.map((d) => d.open));
    await keys(page, "Tab", "Tab", "Enter");
    await page.waitForFunction(() => document.querySelectorAll("details")[1].open);
    assert.deepEqual(await open(), [false, true, false]);
  }],
  "Tooltip: focus opens it, Escape hides it, touch does not open it": ["primitives-tooltip--adds-to-the-name", async (page) => {
    const tip = page.getByRole("tooltip"), button = page.getByRole("button");
    await keys(page, "Tab");
    assert.equal(await tip.count(), 1);
    assert.equal(await button.evaluate((b) => document.getElementById(b.getAttribute("aria-describedby"))?.textContent), "Also removes its 4 files");
    await keys(page, "Escape");
    assert.equal(await tip.count(), 0);
    assert.equal((await active(page)).label, "Delete project");
    await button.dispatchEvent("pointerover", { pointerType: "touch" });
    await page.waitForTimeout(500);
    assert.equal(await tip.count(), 0, "touch");
    await button.hover();
    await tip.waitFor();
    await tip.hover();
    await page.waitForTimeout(250);
    assert.equal(await tip.count(), 1, "stays while the pointer is on it");
    await page.mouse.move(0, 0);
    await tip.waitFor({ state: "detached" });
  }],
  "Tooltip: the same words are not read twice": ["primitives-tooltip--default", async (page) => {
    await keys(page, "Tab");
    assert.equal(await page.getByRole("tooltip").count(), 1);
    assert.equal(await page.getByRole("button").getAttribute("aria-describedby"), null);
  }],
  "Popover: focus goes in, Escape brings it back, leaving closes": ["primitives-popover--default", async (page) => {
    await keys(page, "Tab", "Enter");
    assert.equal((await active(page)).role, "input");
    await keys(page, "Escape");
    assert.equal(await page.getByRole("dialog").count(), 0);
    assert.equal((await active(page)).text, "Rename");
    await keys(page, "Enter");
    await page.mouse.click(4, 4);
    assert.equal(await page.getByRole("dialog").count(), 0, "press outside");
  }],
  "Popover: follows its button while a container scrolls": ["primitives-popover--in-scrolling-box", async (page) => {
    await page.getByRole("button", { name: "Details" }).click();
    const gap = () => page.evaluate(() => document.querySelector("[role=dialog]").getBoundingClientRect().top - document.querySelector("[aria-haspopup]").getBoundingClientRect().bottom);
    const before = await gap();
    await page.getByRole("region").evaluate((b) => b.scrollTo(0, 30));
    await page.waitForTimeout(100);
    assert.ok(Math.abs((await gap()) - before) < 1, `gap went from ${before} to ${await gap()}`);
  }],
  "Menu: arrows wrap, typing jumps, disabled is skipped, choosing returns focus": ["primitives-menu--default", async (page) => {
    await keys(page, "Tab", "ArrowDown");
    assert.deepEqual([(await active(page)).role, (await active(page)).text], ["menuitem", "Rename"]);
    await keys(page, "ArrowDown", "ArrowDown");
    assert.equal((await active(page)).text, "Delete project");
    await keys(page, "ArrowDown");
    assert.equal((await active(page)).text, "Rename");
    await keys(page, "s");
    assert.equal((await active(page)).text, "Show files");
    await keys(page, "End", "Enter");
    assert.equal(await page.getByRole("menu").count(), 0);
    assert.equal((await active(page)).label, "Project actions");
    await keys(page, "ArrowUp");
    assert.equal((await active(page)).text, "Delete project", "ArrowUp opens on the last item");
    await keys(page, "Escape");
    assert.equal((await active(page)).label, "Project actions");
  }],
  "Combobox: typing filters without accents, Enter commits, leaving restores": ["primitives-combobox--default", async (page) => {
    const field = page.getByRole("combobox", { name: "City" });
    await keys(page, "Tab");
    await page.keyboard.type("bogota");
    assert.deepEqual(await page.getByRole("option").allTextContents(), ["Bogotá"]);
    await keys(page, "Enter");
    assert.equal(await field.inputValue(), "Bogotá");
    await field.fill("zzz");
    assert.equal(await page.getByRole("status").textContent(), "No matches");
    await keys(page, "Tab");
    assert.equal(await field.inputValue(), "Bogotá");
    await field.fill("oslo");
    await keys(page, "Enter");
    assert.equal(await page.getByRole("listbox").count(), 1, "a disabled option cannot be chosen");
    await keys(page, "Escape");
    assert.equal(await field.inputValue(), "Bogotá");
    await field.fill("");
    await keys(page, "Tab");
    assert.equal(await field.inputValue(), "", "emptying clears the choice");
  }],
  "Combobox: the list fits on a short screen": ["primitives-combobox--default", async (page) => {
    await page.setViewportSize({ width: 480, height: 380 });
    await page.getByRole("combobox").click();
    const { top, bottom } = await page.locator("[data-part=panel]").evaluate((n) => n.getBoundingClientRect().toJSON());
    assert.ok(top >= 0 && bottom <= 380, `panel spans ${top} to ${bottom}`);
    await keys(page, "ArrowUp");
    assert.ok(await page.locator("[data-highlighted]").evaluate((o) => o.getBoundingClientRect().bottom <= o.parentElement.getBoundingClientRect().bottom + 1), "last option scrolls into view");
  }],
  "Drawer: Tab stays inside, Escape and the scrim close, focus returns": ["primitives-drawer--end", async (page) => {
    const opener = page.getByRole("button", { name: "Edit client" });
    await opener.click();
    assert.equal((await active(page)).role, "input", "starts in the content, not on Close");
    for (let i = 0; i < 6; i++) {
      await keys(page, "Tab");
      assert.ok((await active(page)).inDialog);
    }
    await keys(page, "Escape");
    assert.equal(await page.getByRole("dialog").count(), 0);
    assert.equal((await active(page)).text, "Edit client");
    await opener.click();
    await page.mouse.click(4, 400);
    assert.equal(await page.getByRole("dialog").count(), 0);
  }],
  "AppShell: the skip link comes first and leads to the page": ["primitives-appshell--sidebar", async (page) => {
    await keys(page, "Tab");
    assert.equal((await active(page)).text, "Skip to content");
    await keys(page, "Enter");
    assert.equal((await active(page)).role, "main");
    assert.equal(await page.locator("[aria-current=page]").count(), 1);
  }],
  "Pagination: reaching the end keeps focus": ["primitives-pagination--near-the-end", async (page) => {
    await page.getByRole("button", { name: "Next page" }).press("Enter");
    assert.equal(await page.getByRole("button", { name: "Next page" }).isDisabled(), true);
    assert.equal((await active(page)).label, "Page 12");
    assert.equal(await page.locator("[aria-current=page]").textContent(), "12");
  }],
  "Slider: keys move it and the unit is spoken": ["primitives-slider--default", async (page) => {
    const slider = page.getByRole("slider", { name: "Budget" });
    await keys(page, "Tab", "ArrowRight");
    assert.deepEqual([await slider.inputValue(), await slider.getAttribute("aria-valuetext")], ["4500", "€4,500"]);
    assert.equal(await page.locator("output").textContent(), "€4,500");
    await keys(page, "Home");
    assert.equal(await slider.inputValue(), "500");
  }],
  "SegmentedControl: one tab stop, arrows choose": ["primitives-segmentedcontrol--default", async (page) => {
    await keys(page, "Tab", "ArrowRight");
    assert.equal(await page.getByRole("radio", { name: "Year" }).isChecked(), true);
    await keys(page, "Tab");
    assert.notEqual((await active(page)).role, "input");
  }],
  "CheckboxGroup: takes the field label and toggles one at a time": ["primitives-checkboxgroup--default", async (page) => {
    const group = page.getByRole("group", { name: "What do you need?" });
    await group.getByRole("checkbox", { name: "Print" }).press("Space");
    assert.deepEqual(await group.getByRole("checkbox").evaluateAll((all) => all.map((c) => c.checked)), [true, true, false, false]);
  }],
  "FilterChip: says whether it is on": ["primitives-filterchip--default", async (page) => {
    await keys(page, "Tab", "Space");
    assert.equal(await page.getByRole("button", { name: /In progress/ }).getAttribute("aria-pressed"), "false");
  }],
  "CodeBlock: copies, and says so": ["primitives-codeblock--long-line", async (page) => {
    await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { value: { writeText: async (t) => { window.copied = t; } } }));
    await page.getByRole("button", { name: "Copy" }).click();
    await page.getByRole("status").getByText("Copied").waitFor({ state: "attached" });
    assert.match(await page.evaluate(() => window.copied), /^git clone .*my-design-system$/);
  }],
  "Table: stacked keeps its rows and headers for screen readers": ["primitives-table--stacked", async (page) => {
    assert.equal(await page.getByRole("columnheader").count(), 4);
    assert.equal(await page.getByRole("row").count(), 4);
    const cell = page.getByRole("cell", { name: "Acme Corp" });
    assert.ok((await cell.textContent()).startsWith("Customer"));
    assert.equal(await cell.locator("[data-part=cell-label]").isVisible(), true);
  }],
  "Toast: a phone shows one at a time, the older one comes back": ["primitives-toast--interactive", async (page) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.getByRole("button", { name: "Persistent" }).click();
    await page.getByRole("button", { name: "Danger" }).click();
    assert.deepEqual(await page.locator("[data-part=title]").allTextContents(), ["Delete failed"]);
    await page.getByLabel("Dismiss notification").click();
    assert.deepEqual(await page.locator("[data-part=title]").allTextContents(), ["Persistent"]);
  }],
  "AlertDialog: focus starts on cancel, the backdrop does nothing, Escape cancels": ["primitives-alertdialog--danger", async (page) => {
    await page.getByRole("button", { name: "Delete client" }).click();
    assert.equal((await active(page)).text, "Cancel");
    await page.mouse.click(5, 5);
    assert.equal(await page.getByRole("alertdialog").count(), 1);
    await keys(page, "Escape");
    assert.equal(await page.getByRole("alertdialog").count(), 0);
    assert.equal((await active(page)).text, "Delete client");
  }],
  "AlertDialog: cannot be left while the action runs": ["primitives-alertdialog--loading", async (page) => {
    await page.locator("#storybook-root button").click();
    await keys(page, "Escape");
    assert.equal(await page.getByRole("alertdialog").count(), 1);
    assert.equal(await page.getByRole("button", { name: "Cancel" }).isDisabled(), true);
  }],
  "CommandPalette: filters by keyword, skips disabled, runs, gives focus back": ["primitives-commandpalette--default", async (page) => {
    const opener = page.getByRole("button", { name: "Search commands" });
    await opener.click();
    assert.equal((await active(page)).label, "Commands");
    await keys(page, "ArrowUp");
    assert.equal(await page.locator("[data-highlighted]").textContent(), "Delete client", "wraps");
    await keys(page, "ArrowUp");
    assert.equal(await page.locator("[data-highlighted]").textContent(), "Go to settings", "skips the disabled one");
    await page.keyboard.type("bill");
    assert.equal(await page.getByRole("option").count(), 1);
    await keys(page, "Enter");
    await page.getByText("Last run: Create invoice").waitFor();
    assert.equal(await page.getByRole("dialog").count(), 0);
    assert.equal((await active(page)).text, "Search commands");
    await opener.click();
    await page.keyboard.type("zzz");
    assert.equal(await page.getByRole("status").textContent(), "No command with that name");
  }],
  "DateRangePicker: two ends in either order, closing early keeps the old range": ["primitives-daterangepicker--chosen", async (page) => {
    const field = page.getByRole("combobox");
    const before = await field.textContent();
    await field.click();
    assert.equal(await page.locator("[role=gridcell][aria-selected=true]").count(), 9);
    await keys(page, "ArrowRight", "Enter", "Escape");
    assert.equal(await field.textContent(), before);
    await keys(page, "Enter", "ArrowRight", "Enter", "ArrowLeft", "ArrowLeft", "Enter");
    assert.equal(await page.getByRole("grid").count(), 0);
    assert.match(await field.textContent(), /Dec 20.*22, 2026/);
    assert.equal((await active(page)).role, "combobox");
  }],
  "FileInput: refuses wrong types with a reason, lists and removes files": ["primitives-fileinput--default", async (page) => {
    const input = page.locator("input[type=file]");
    assert.equal(await input.evaluate((n) => n.ariaLabelledByElements.map((l) => l.textContent.trim()).join(": ")), "Contract: Choose a file or drop it here");
    const file = (name, mimeType) => ({ name, mimeType, buffer: Buffer.from("x") });
    await input.setInputFiles(file("photo.png", "image/png"));
    assert.match(await page.locator("[data-part=refused]").textContent(), /photo\.png/);
    assert.equal(await input.evaluate((n) => n.files.length), 0, "the form would not send it");
    await input.setInputFiles(file("offer.pdf", "application/pdf"));
    assert.equal(await page.locator("[data-part=refused]").count(), 0);
    assert.equal(await input.evaluate((n) => n.files[0].name), "offer.pdf");
    await page.getByRole("button", { name: "Remove offer.pdf" }).click();
    assert.equal(await page.locator("[data-part=file]").count(), 0);
    assert.equal(await input.evaluate((n) => n.files.length === 0 && n === document.activeElement), true);
  }],
  "MultiSelect: stays open, Backspace and the tag's button take off": ["primitives-multiselect--default", async (page) => {
    const tags = page.getByRole("list", { name: "Chosen" }).getByRole("listitem");
    await keys(page, "Tab");
    await page.keyboard.type("uber");
    await keys(page, "Enter");
    await page.getByRole("combobox").fill("");
    await keys(page, "ArrowDown", "Enter");
    assert.equal(await page.getByRole("listbox").count(), 1, "stays open");
    assert.deepEqual(await tags.allTextContents(), ["Übersetzung", "Animation"]);
    await keys(page, "Backspace");
    assert.deepEqual(await tags.allTextContents(), ["Übersetzung"]);
    await keys(page, "Escape");
    await page.getByRole("button", { name: "Remove Übersetzung" }).click();
    assert.equal(await tags.count(), 0);
    assert.equal((await active(page)).role, "combobox");
  }],
  "NumberInput: steps, limits, empty": ["primitives-numberinput--default", async (page) => {
    const field = page.getByRole("spinbutton");
    await page.getByRole("button", { name: "Increase" }).click();
    assert.equal(await field.inputValue(), "9");
    assert.equal(await page.getByRole("status").textContent(), "9");
    await field.fill("99");
    await keys(page, "Tab");
    assert.equal(await field.inputValue(), "40");
    assert.equal(await page.getByRole("button", { name: "Increase" }).isDisabled(), true);
    await field.fill("");
    await field.blur();
    assert.equal(await field.inputValue(), "");
  }],
  "NumberInput: decimals stay exact": ["primitives-numberinput--decimals", async (page) => {
    for (let i = 0; i < 3; i++) await page.getByRole("button", { name: "Increase" }).click();
    assert.equal(await page.getByRole("spinbutton").inputValue(), "1.8");
  }],
  "PasswordInput: the button shows and hides": ["primitives-passwordinput--new-password", async (page) => {
    const field = page.locator("input");
    await keys(page, "Tab", "Tab", "Enter");
    assert.equal(await field.getAttribute("type"), "text");
    assert.equal(await page.getByRole("button", { name: "Show password", pressed: true }).count(), 1);
    await keys(page, "Enter");
    assert.equal(await field.getAttribute("type"), "password");
  }],
  "SearchField: Escape and the button clear, the cursor stays": ["primitives-searchfield--filters-a-list", async (page) => {
    const field = page.getByRole("searchbox");
    await field.fill("blue");
    assert.equal(await page.getByRole("status").textContent(), "1 client");
    await keys(page, "Escape");
    assert.equal(await field.inputValue(), "");
    await field.fill("blue");
    await page.getByRole("button", { name: "Clear search" }).click();
    assert.equal(await field.inputValue(), "");
    assert.equal(await field.evaluate((n) => n === document.activeElement), true);
  }],
  "TimePicker: offers its steps, typing filters": ["primitives-timepicker--default", async (page) => {
    await keys(page, "Tab", "ArrowDown");
    assert.equal(await page.getByRole("option").count(), 17);
    await page.keyboard.type("14");
    assert.deepEqual(await page.getByRole("option").allTextContents(), ["14:00", "14:30"]);
    await keys(page, "ArrowDown", "Enter");
    assert.equal(await page.getByRole("combobox").inputValue(), "14:30");
  }],
  "Toolbar: one Tab stop, arrows wrap and skip disabled, comes back to the last tool": ["primitives-toolbar--horizontal", async (page) => {
    await keys(page, "Tab", "ArrowRight", "ArrowRight", "ArrowRight");
    assert.equal((await active(page)).label, "Delete");
    await keys(page, "Tab");
    assert.equal((await active(page)).role, "body");
    await keys(page, "Shift+Tab");
    assert.equal((await active(page)).label, "Delete");
    await keys(page, "ArrowRight");
    assert.equal((await active(page)).label, "Show as grid");
  }],
  "Tree: arrows open, enter, leave and close; letters jump; Enter selects": ["primitives-tree--closed", async (page) => {
    const at = () => page.evaluate(() => document.activeElement.dataset.id);
    await keys(page, "Tab", "ArrowRight", "ArrowRight");
    assert.equal(await at(), "acme");
    await keys(page, "ArrowDown");
    assert.equal(await at(), "blue");
    await keys(page, "ArrowLeft");
    assert.equal(await at(), "contracts");
    await keys(page, "ArrowLeft");
    assert.equal(await page.getByRole("treeitem").count(), 3);
    await keys(page, "r", "Enter");
    assert.equal(await at(), "readme");
    assert.equal(await page.getByRole("treeitem", { name: "Read me.txt" }).getAttribute("aria-selected"), "true");
  }],
  "Tree: arrows are mirrored right to left": ["primitives-tree--right-to-left", async (page) => {
    await keys(page, "Tab", "ArrowLeft");
    assert.equal(await page.evaluate(() => document.activeElement.dataset.id), "b");
  }],
  "Names from other libraries: each does what Nito's name does": ["foundations-names-from-other-libraries--same-result", async (page) => {
    const pairs = await page.locator("[data-pair]").evaluateAll((all) => all.map((pair) => {
      const html = (part) => pair.querySelector(part).innerHTML.replace(/:r[0-9a-z]+:/g, "id");
      return { name: pair.dataset.pair, old: html("[data-old]"), nito: html("[data-nito]") };
    }));
    assert.equal(pairs.length, 13);
    for (const { name, old, nito } of pairs) assert.equal(old, nito, name);
  }],
};

const filter = process.argv[2] ?? "";
const known = new Set((await listStories("")).map((s) => s.id));
const browser = await launch();
let failed = 0;
const chosen = Object.entries(tests).filter(([name]) => name.includes(filter));
await pool(browser, chosen.map(([name, [id, run]]) => ({ theme: "dark", name, id, run })), async (page, { name, id, run }) => {
  // A page of its own, so one test's leftovers cannot reach the next.
  const own = await page.context().newPage();
  own.setDefaultTimeout(5000);
  try {
    assert.ok(known.has(id), `story ${id} does not exist`);
    await openStory(own, id);
    await run(own);
    console.log(`✔ ${name}`);
  } catch (e) {
    failed++;
    console.log(`✖ ${name}\n    ${e.message.split("\n").slice(0, 6).join("\n    ")}`);
  }
  await own.close();
}, { reducedMotion: "reduce" });
await browser.close();
console.log(`\n${chosen.length} tests, ${failed} failures`);
process.exit(failed || !chosen.length ? 1 : 0);
