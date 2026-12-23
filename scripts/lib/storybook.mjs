/** Shared by the browser checks: finds every story, visits it, and puts it in its interesting states. */
import { availableParallelism, freemem } from "node:os";
import { chromium } from "playwright-core";

export const BASE = process.env.STORYBOOK_URL ?? "http://localhost:6006";
export const THEMES = ["dark", "light"];

export async function launch() {
  // Installed Chrome by default; set CHROME_PATH where only another Chromium exists.
  const options = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" };
  return chromium.launch(options);
}

/** Read from Storybook itself, so a new story can never be forgotten. Optional CLI filter: substring of the id. */
export async function listStories(filter = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "") {
  const res = await fetch(`${BASE}/index.json`).catch(() => null);
  if (!res?.ok) {
    console.error(res ? `Storybook has a broken index:\n${await res.text()}` : `Storybook is not reachable at ${BASE}. Start it with: npm run storybook`);
    process.exit(2);
  }
  return Object.values((await res.json()).entries).filter((e) => e.type === "story" && e.id.includes(filter));
}

/** Loads the preview once per page, then switches stories in place — a reload per story takes seconds. */
export async function openStory(page, id, theme = "dark") {
  if (page.nitoTheme !== theme) {
    await page.goto(`${BASE}/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`);
    await page.waitForSelector("#storybook-root > *", { state: "attached", timeout: 30_000 }); // cold Vite start
    page.nitoTheme = theme;
  } else {
    await page.evaluate(
      (storyId) =>
        new Promise((resolve, reject) => {
          const channel = window.__STORYBOOK_ADDONS_CHANNEL__;
          const done = (fn) => (arg) => (clearTimeout(timer), fn(arg));
          const timer = setTimeout(() => reject(new Error("story did not render in 10s")), 10_000);
          channel.once("storyRendered", done(resolve));
          channel.once("storyThrewException", done(reject));
          channel.emit("setCurrentStory", { storyId, viewMode: "story" });
        }),
      id,
    );
  }
  // Drawn is not finished. Storybook reloads the whole page when a story is swapped before it finishes.
  await page.waitForFunction(() => window.__STORYBOOK_PREVIEW__?.currentRender?.isPending() === false);
  await page.mouse.move(0, 0);
  await page.evaluate(() => document.fonts.ready);
  if (await page.locator("body.sb-show-errordisplay").count()) throw new Error("story failed to render");
}

/** Yields "rest", then "open" when the story has a closed popup, dialog or toast to reveal. */
export async function* states(page, id) {
  yield "rest";
  const popup = page.locator("[aria-haspopup][aria-expanded=false]:not(:disabled)").first();
  if (await popup.count()) {
    await popup.click();
  } else if (/primitives-toast|confirmaciones/.test(id)) {
    // Hold auto-dismiss: on a busy machine a toast could leave, and move the others, while being measured.
    await page.evaluate(() => {
      window.nitoSetTimeout = window.setTimeout;
      window.setTimeout = (fn, ms, ...args) => (ms >= 4000 ? 0 : window.nitoSetTimeout(fn, ms, ...args));
    });
    for (const button of await page.locator("#storybook-root button").all()) {
      if (await page.locator("[role=dialog]").count()) break;
      await button.click();
    }
    await page.evaluate(() => { window.setTimeout = window.nitoSetTimeout; });
  } else if (/primitives-tooltip/.test(id)) {
    await page.keyboard.press("Tab"); // keyboard focus opens it at once
  } else if (/primitives-(dialog|drawer|alertdialog|commandpalette)/.test(id) && !(await page.locator("[role=dialog], [role=alertdialog]").count())) {
    await page.locator("#storybook-root button").first().click();
  } else return;
  await page.waitForTimeout(350); // entrance animation
  yield "open";
}

/** True once per job when Storybook reloaded the page mid-check. That says nothing about the story, so
 *  the caller rethrows, pool() repeats the job on a fresh load, and a second time counts as a failure. */
export const reloaded = (job, e) => !job.repeated && /context was destroyed|interrupted by another navigation|reading 'once'|already running/.test(e.message);

/** Runs `work(page, job)` over all jobs, a few pages in parallel (fewer when memory is short: a starved Storybook dies), each page staying in one theme. */
export async function pool(browser, jobs, work, contextOptions = {}, size = Math.max(2, Math.min(10, availableParallelism() - 2, Math.floor(freemem() / 250e6)))) {
  const queues = Object.groupBy(jobs, (j) => j.theme);
  await Promise.all(
    Array.from({ length: size }, async (_, worker) => {
      const queue = queues[THEMES[worker % THEMES.length]] ?? [];
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...contextOptions });
      const page = await context.newPage();
      for (let job; (job = queue.shift()); )
        try {
          await work(page, job);
        } catch (e) {
          if (!reloaded(job, e)) throw e;
          console.log(`Storybook reloaded during ${job.id}; repeating it.`);
          job.repeated = true;
          page.nitoTheme = null;
          queue.unshift(job);
        }
      await context.close();
    }),
  );
}
