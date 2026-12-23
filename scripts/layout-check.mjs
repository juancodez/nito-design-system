#!/usr/bin/env node
/** Layout promises of docs/design/accessibility.md, over every story as it renders:
 *  DR7 touch targets are 44x44 on a 360px phone, DR12 nothing scrolls sideways from 1440 down to 320px (320 is 400% zoom),
 *  DR13 no text is cut when a reader widens the spacing (WCAG 1.4.12).
 *  Usage: npm run check:layout [-- <story id substring>]   Needs Storybook running. */
import { launch, listStories, openStory, pool, reloaded, states } from "./lib/storybook.mjs";

const PHONE = { width: 360, height: 800 };
const WIDTHS = [1440, 1024, 768, 320];
const SPACING = "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-block-end:2em!important}";

/** Text cut by a box that hides its overflow. A designed ellipsis and hidden-for-sight text are not cuts. */
const cutText = () => {
  const out = [];
  for (const el of document.querySelectorAll("#storybook-root *, [role=dialog] *, [role=alertdialog] *")) {
    const cs = getComputedStyle(el);
    if (!/hidden|clip/.test(cs.overflowY + cs.overflowX) || cs.textOverflow === "ellipsis" || el.clientHeight < 4 || !el.textContent.trim()) continue;
    if (el.matches("input,textarea,svg,svg *")) continue;
    const box = el.getBoundingClientRect();
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n; (n = walker.nextNode()); ) {
      if (!n.textContent.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      const r = range.getBoundingClientRect();
      const near = getComputedStyle(n.parentElement);
      if (near.textOverflow === "ellipsis" || n.parentElement.clientWidth < 4 || !r.width) continue;
      let scrolls = false; // what scrolls is reachable, not cut
      for (let p = n.parentElement; p && p !== el.parentElement; p = p.parentElement) scrolls ||= /auto|scroll/.test(getComputedStyle(p).overflow);
      if (scrolls) continue;
      if (r.right > box.right + 1 || r.left < box.left - 1 || r.bottom > box.bottom + 1 || r.top < box.top - 1) { out.push(n.textContent.trim().slice(0, 30)); break; }
    }
  }
  return [...new Set(out)];
};

/** Presses land where the browser says they land, so invisible extensions and labels count. */
const smallTargets = () => {
  const out = [];
  for (const el of document.querySelectorAll("a[href],button,input,textarea,select,[role=combobox],[role=option],[role=tab],[role=treeitem],[role=gridcell] button,summary")) {
    if (el.closest(":disabled,[aria-disabled=true],[inert]")) continue;
    const shown = el.matches("input") && el.offsetWidth < 4 ? el.closest("label") : el;
    if (!shown || !shown.checkVisibility({ visibilityProperty: true })) continue;
    if (el.matches("a") && (getComputedStyle(el).display === "inline" || el.dataset.hierarchy === "tertiary")) continue; // a link in running text is exempt (Link contract)
    shown.scrollIntoView({ block: "center", inline: "center" });
    const r = shown.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const mine = (x, y) => { const hit = document.elementFromPoint(x, y); return !!hit && (shown.contains(hit) || hit === el || hit.closest("label")?.control === el || (hit.closest("label") === shown)); };
    const [cx, cy] = [r.left + r.width / 2, r.top + r.height / 2];
    if (!mine(cx, cy)) continue; // covered by something else: not pressable now
    const reach = (dx, dy) => { let n = 0; while (n < 22 && mine(cx + dx * (n + 1), cy + dy * (n + 1))) n++; return n; };
    const w = Math.max(r.width, reach(-1, 0) + reach(1, 0) + 1), h = Math.max(r.height, reach(0, -1) + reach(0, 1) + 1);
    if (w < 43.5 || h < 43.5) out.push(`${shown.dataset.part ?? shown.tagName.toLowerCase()} "${(el.ariaLabel || shown.textContent || "").trim().slice(0, 24)}" ${Math.round(w)}x${Math.round(h)}`);
  }
  return [...new Set(out)];
};

const stories = await listStories();
const browser = await launch();
const failures = new Set();
let measured = 0;

await pool(browser, stories.flatMap((s, i) => ({ id: s.id, theme: i % 2 ? "dark" : "light" })), async (page, job) => {
  const { id, theme } = job;
  try {
    await page.setViewportSize(PHONE);
    await openStory(page, id, theme);
    for await (const state of states(page, id)) {
      for (const t of await page.evaluate(smallTargets)) failures.add(`${id} [${state}] target under 44px: ${t}`);
      await page.setViewportSize({ width: 320, height: 800 });
      const spacing = await page.addStyleTag({ content: SPACING });
      for (const t of await page.evaluate(cutText)) failures.add(`${id} [${state}] text cut with wider spacing: "${t}"`);
      await spacing.evaluate((n) => n.remove());
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 800 });
        const over = (await page.evaluate(() => document.documentElement.scrollWidth)) - width; // a phone widens its own innerWidth to fit
        measured++;
        if (over > 0) failures.add(`${id} [${state}] scrolls sideways by ${over}px at ${width}px`);
      }
      await page.setViewportSize(PHONE);
    }
  } catch (e) {
    if (reloaded(job, e)) throw e;
    failures.add(`${id} could not be measured: ${e.message.split("\n")[0]}`);
  }
}, { hasTouch: true, isMobile: true, reducedMotion: "reduce" });
await browser.close();

for (const f of [...failures].sort()) console.log("✖ " + f);
console.log(`\n${stories.length} stories, ${measured} layouts, ${failures.size} failures`);
process.exit(failures.size || !measured ? 1 : 0);
