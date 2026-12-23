#!/usr/bin/env node
/** axe-core (WCAG 2.0–2.2 A + AA) over every story, in both themes, at rest and with popups open.
 *  Contrast axe cannot decide (text on glass) is measured by contrast-pairs.mjs.
 *  Usage: npm run check:a11y [-- <story id substring>]   Needs Storybook running. */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { launch, listStories, openStory, pool, reloaded, states, THEMES } from "./lib/storybook.mjs";

const axeSource = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const stories = await listStories();
const browser = await launch();
const failures = [];
const incomplete = {};
let audits = 0;

await pool(
  browser,
  stories.flatMap((s) => THEMES.map((theme) => ({ id: s.id, theme }))),
  async (page, job) => {
    const { id, theme } = job;
    try {
      await openStory(page, id, theme);
      await page.evaluate(axeSource);
      for await (const state of states(page, id)) {
        const result = await page.evaluate(async () => {
          // Storybook's own a11y panel may be mid-run on the first story; axe allows one run at a time.
          const run = (options, tries = 50) => window.axe.run(document, options).catch((e) => {
            if (!tries || !/already running/.test(e.message)) throw e;
            return new Promise((r) => setTimeout(r, 100)).then(() => run(options, tries - 1));
          });
          return run({
            runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
            // A story is a fragment, not a page.
            rules: { bypass: { enabled: false } },
          });
        });
        audits++;
        for (const v of result.violations)
          failures.push(`${id} [${theme}, ${state}] ${v.impact} ${v.id}: ${v.help}\n    ${v.nodes.slice(0, 2).map((n) => n.html.slice(0, 160)).join("\n    ")}`);
        for (const i of result.incomplete) (incomplete[i.id] ??= new Set()).add(id);
      }
    } catch (e) {
      if (reloaded(job, e)) throw e;
      failures.push(`${id} [${theme}] could not be audited: ${e.message.split("\n")[0]}`);
    }
  },
  { reducedMotion: "reduce" },
);
await browser.close();

for (const f of failures.sort()) console.log("✖ " + f);
console.log(`\n${stories.length} stories, ${audits} audits, ${failures.length} failures`);
for (const [rule, ids] of Object.entries(incomplete)) console.log(`  needs review — ${rule}: ${ids.size} stories${ids.size <= 5 ? ` (${[...ids].join(", ")})` : ""}`);
process.exit(failures.length || !audits ? 1 : 0);
