#!/usr/bin/env node
/** Uses the client portal the way a client would, and runs axe-core on every page along the way:
 *  both themes, at 1440, 1024, 768 and 320px. Usage: npm run check:portal   Needs npm run portal, or set PORTAL_URL.
 *  SHOTS=folder also saves a screenshot of each stop. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { launch, THEMES } from "./lib/storybook.mjs";

const url = process.env.PORTAL_URL ?? "http://localhost:5174/portal/";
const axeSource = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const browser = await launch();
const failures = [];
const review = new Set();
let audits = 0;

await Promise.all(
  THEMES.flatMap((theme) => [1440, 1024, 768, 320].map(async (width) => {
    const where = `${theme} ${width}px`;
    const context = await browser.newContext({ viewport: { width, height: 800 }, colorScheme: theme, reducedMotion: "reduce", hasTouch: width < 1000 });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    page.on("pageerror", (e) => failures.push(`${where} script error: ${e.message}`));
    page.on("console", (m) => m.type() === "error" && failures.push(`${where} console: ${m.text().slice(0, 200)}`));
    const button = (name) => page.getByRole("button", { name, exact: true });
    const toast = (text) => page.getByText(text, { exact: true }).waitFor();

    const stop = async (name) => {
      // Mid-scroll the sticky header half-covers controls, which axe reads as targets that are too small.
      await page.evaluate(() => scrollTo(0, 0));
      const result = await page.evaluate(() => window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }));
      audits++;
      for (const v of result.violations) failures.push(`${where} [${name}] ${v.id}: ${v.help}\n    ${v.nodes.slice(0, 2).map((n) => n.html.slice(0, 160)).join("\n    ")}`);
      for (const i of result.incomplete) review.add(i.id);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (overflow > 0) failures.push(`${where} [${name}] scrolls sideways by ${overflow}px`);
      if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${theme}-${width}-${name}.png` });
    };

    try {
      await page.goto(url);
      await page.waitForSelector("h1");
      await page.evaluate(axeSource);

      await page.getByLabel("Email").fill("ines");
      await button("Sign in").click();
      assert.equal(await page.evaluate(() => document.activeElement.type), "email", "a wrong email gets the focus back");
      await stop("sign-in");
      await page.getByLabel("Email").fill("ines@harbour.example");
      await page.keyboard.press("Enter");

      const heading = (name) => page.getByRole("heading", { level: 1, name, exact: true }).waitFor();
      await heading("Projects");
      assert.equal(await page.evaluate(() => document.activeElement.tagName), "H1", "a new page moves the focus to its heading");
      await stop("projects");
      await page.getByLabel("Search").fill("zzz");
      await stop("projects-none");
      await button("Clear filters").click();
      await page.getByRole("combobox", { name: "Status" }).click();
      await page.getByRole("option", { name: "Finished" }).click();
      assert.equal(await page.locator("main li").count(), 1);

      await page.getByRole("link", { name: "Review the drawings" }).click();
      await heading("Harbour signage");
      await stop("project");
      await button("Ask for changes").click();
      await button("Send feedback").click();
      await page.getByText("Write what you'd like changed.").waitFor();
      await page.getByRole("button", { name: "Remove Print" }).click();
      await stop("feedback");
      await page.getByLabel(/What should change/).fill("Sheet 4: arrow points the wrong way.");
      await button("Send feedback").click();
      await toast("Feedback sent");
      await page.getByRole("tab", { name: "Files" }).click();
      await page.getByRole("status").filter({ hasText: "Loading files" }).waitFor();
      await page.getByRole("table", { name: "Files in Harbour signage" }).waitFor();
      await stop("files");
      await button("Approve drawings").click();
      await stop("approve");
      await page.getByRole("dialog").getByRole("button", { name: "Approve drawings" }).click();
      await toast("Drawings approved");
      assert.equal(await page.getByRole("heading", { name: "Approve the pier drawings" }).count(), 0, "nothing left to approve");
      await page.goBack();
      await heading("Projects");
      assert.equal(await page.getByRole("link", { name: "Review the drawings" }).count(), 0);

      await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Invoices" }).click();
      await heading("Invoices");
      await stop("invoices");
      await page.getByRole("row", { name: /1031/ }).press("Enter");
      await stop("invoice");
      await page.getByLabel(/Something not right/).fill("We paid this on 10 December.");
      await button("Send question").click();
      await toast("Question sent");

      await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Settings" }).click();
      await heading("Settings");
      await page.getByRole("radio", { name: "Compact" }).check({ force: true });
      assert.equal(await page.evaluate(() => Number(getComputedStyle(document.documentElement).getPropertyValue("--nito-density"))), 0.8);
      await stop("settings-compact");
      await button("Save billing details").click();
      await toast("Billing details saved");
      await page.evaluate(() => (location.hash = "#/projects/nope"));
      await heading("Page not found");
      await stop("not-found");
    } catch (e) {
      failures.push(`${where} ${e.message.split("\n").slice(0, 3).join(" ")}`);
      if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${theme}-${width}-FAILED.png` });
    }
    await context.close();
  })),
);
await browser.close();

for (const f of failures) console.log("✖ " + f);
console.log(`${audits} audits, ${failures.length} failures${review.size ? `; needs review: ${[...review].join(", ")}` : ""}`);
process.exit(failures.length ? 1 : 0);
