#!/usr/bin/env node
/** axe-core over the landing page: both themes, at 1440, 1024, 768 and 320px, every example tab, the dialog and the component search.
 *  Usage: npm run check:www   Needs the page running (npm run www), or set WWW_URL. */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { launch, THEMES } from "./lib/storybook.mjs";

const url = process.env.WWW_URL ?? "http://localhost:5173/";
const axeSource = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const browser = await launch();
const failures = [];
const review = new Set();
let audits = 0;

await Promise.all(
  THEMES.flatMap((theme) => [1440, 1024, 768, 320].map(async (width) => {
    const where = `${theme} ${width}px`;
    const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme, reducedMotion: "reduce" });
    const page = await context.newPage();
    page.on("pageerror", (e) => failures.push(`${where} script error: ${e.message}`));
    await page.goto(url);
    await page.waitForSelector("h1");
    await page.evaluate(axeSource);
    const audit = async (state) => {
      await page.evaluate(() => scrollTo(0, 0)); // a button half under the sticky header counts as a small one, wherever the page stopped
      const result = await page.evaluate(() => window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }));
      audits++;
      for (const v of result.violations) failures.push(`${where} [${state}] ${v.id}: ${v.help}\n    ${v.nodes.slice(0, 2).map((n) => n.html.slice(0, 160)).join("\n    ")}`);
      for (const i of result.incomplete) review.add(i.id);
    };
    await audit("rest");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 0) failures.push(`${where} scrolls sideways by ${overflow}px`);
    for (const tab of ["Content", "Choices", "Files", "Feedback", "Actions", "Empty states"]) {
      await page.getByRole("tab", { name: tab }).click();
      await audit(tab);
    }
    await page.getByRole("tab", { name: "Feedback" }).click();
    await page.getByRole("button", { name: "Delete invoice" }).click();
    await audit("dialog");
    await page.keyboard.press("Escape");
    await page.keyboard.press("Control+k");
    await page.getByRole("combobox", { name: "Find a component" }).fill("modal");
    if (await page.getByRole("option", { name: "Dialog", exact: true }).count() !== 1) failures.push(`${where} the search does not find Dialog for "modal"`);
    await audit("find");
    await context.close();
  })),
);
await browser.close();

for (const f of failures) console.log("✖ " + f);
console.log(`${audits} audits, ${failures.length} failures${review.size ? `; needs review: ${[...review].join(", ")}` : ""}`);
process.exit(failures.length ? 1 : 0);
