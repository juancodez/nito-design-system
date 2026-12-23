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
