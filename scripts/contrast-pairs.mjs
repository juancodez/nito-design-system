#!/usr/bin/env node
/** Measures contrast as rendered: hides the ink, screenshots what is really behind each text and icon
 *  (glass over moving metal included) and takes the WORST pixel. Reading text ≥ 7 (4.5 when large); text on
 *  controls, status colors and placeholders ≥ 4.5 (3 when large); icons ≥ 3. accessibility/DR1.
 *  Disabled controls are exempt (WCAG 1.4.3). Also checks focus-ring tokens against their grounds.
 *  Usage: npm run check:contrast [-- <story id substring>] [--write]
 *  --reduced measures what people who ask for reduced transparency see (ADR 004).
 *  --write records the result in each contract's $extensions.nito.a11y. Needs Storybook running. */
import { readFileSync, writeFileSync } from "node:fs";
import { launch, listStories, openStory, pool, reloaded, states, THEMES } from "./lib/storybook.mjs";

// The rim drifts on an 8s loop; sample both ends and the middle.
const PHASES = [0, 2000, 4000];
const REDUCED = process.argv.includes("--reduced");

const collectInk = () => {
  // Entrance animations change opacity; measure the settled state.
  document.getAnimations().forEach((a) => a.effect.getComputedTiming().iterations !== Infinity && a.finish());
  const out = [];
  const visible = (el, r) => {
    if (r.width < 2 || r.height < 2 || r.top < 0 || r.left < 0 || r.bottom > innerHeight || r.right > innerWidth) return false;
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return hit && (hit.contains(el) || el.contains(hit) || !!hit.closest("label,button")?.contains(el));
  };
  const opacity = (el) => { let o = 1; for (; el; el = el.parentElement) o *= +getComputedStyle(el).opacity; return o; };
  // AAA for what people read, AA for what they press and for color that carries a status (accessibility/DR1).
  const accents = new Set(["success-9", "warning-9", "danger-9", "info-9", "text-accent", "text-on-gold"].map((t) => {
    const probe = document.body.appendChild(document.createElement("i"));
    probe.style.color = `var(--nito-${t}, red)`;
    const { color } = getComputedStyle(probe);
    probe.remove();
    return color;
  }));
  const minimum = (el, color, kind, large) => {
    if (kind === "icon") return 3;
    const accent = kind === "placeholder" || accents.has(color) || el.closest("a,button,summary,[role=option],[role=tab],[role=treeitem]");
    return accent ? (large ? 3 : 4.5) : large ? 4.5 : 7;
  };
  const push = (el, r, color, kind, text) => {
    if (el.closest(":disabled,[aria-disabled=true],[data-disabled]") || !visible(el, r)) return;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden") return;
    const size = parseFloat(cs.fontSize);
    const large = size >= 24 || (size >= 18.66 && +cs.fontWeight >= 700);
    out.push({ rect: [r.left, r.top, r.width, r.height], color, opacity: opacity(el), min: minimum(el, color, kind, large), kind, text: text.trim().slice(0, 40) });
  };
  // Only what is painted: ellipsized and visually hidden text reaches past its own box.
  const clipped = (el, r) => {
    let [l, t, right, b] = [r.left, r.top, r.right, r.bottom];
    for (; el && el !== document.body; el = el.parentElement) {
      if (getComputedStyle(el).overflowX === "visible") continue;
      const c = el.getBoundingClientRect();
      [l, t, right, b] = [Math.max(l, c.left), Math.max(t, c.top), Math.min(right, c.right), Math.min(b, c.bottom)];
    }
    return new DOMRect(l, t, Math.max(right - l, 0), Math.max(b - t, 0));
  };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walker.nextNode()); ) {
    if (!n.textContent.trim() || n.parentElement.closest("script,style,.sb-wrapper,.sb-preparing-story,.sb-preparing-docs")) continue;
    const range = document.createRange();
    range.selectNodeContents(n);
    push(n.parentElement, clipped(n.parentElement, range.getBoundingClientRect()), getComputedStyle(n.parentElement).color, "text", n.textContent);
  }
  for (const i of document.querySelectorAll("input[data-part=field]:not([type=range]),textarea[data-part=field]")) {
    const color = getComputedStyle(i, i.value ? null : "::placeholder").color;
    const cs = getComputedStyle(i), r = i.getBoundingClientRect();
    // Content box only: the padding reaches over the metal rim, where no text is ever drawn.
    const box = new DOMRect(r.x + parseFloat(cs.paddingLeft), r.y + parseFloat(cs.paddingTop), i.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), i.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom));
    if (i.value || i.placeholder) push(i, box, color, i.value ? "text" : "placeholder", i.value || i.placeholder);
  }
  for (const s of document.querySelectorAll("svg")) push(s, (s.querySelector("path,rect,circle,line,polyline") && !s.children[1] ? s.firstElementChild : s).getBoundingClientRect(), getComputedStyle(s).color, "icon", s.closest("[aria-label]")?.ariaLabel ?? "icon");
  return out;
};

const measure = async ({ png, ink, clip }) => {
  const bmp = await createImageBitmap(await (await fetch("data:image/png;base64," + png)).blob());
  const ctx = new OffscreenCanvas(bmp.width, bmp.height).getContext("2d");
  ctx.drawImage(bmp, 0, 0);
  const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return ink.map((t) => {
    const [x, y, w, h] = t.rect.map((n, i) => Math.round(n) - (i === 0 ? clip.x : i === 1 ? clip.y : 0));
    const px = ctx.getImageData(x, y, Math.max(w, 1), Math.max(h, 1)).data;
    const c = t.color.match(/[\d.]+/g).map(Number);
    const a = (c[3] ?? 1) * t.opacity;
    let worst = 99;
    for (let i = 0; i < px.length; i += 4) {
      const bg = lum(px[i], px[i + 1], px[i + 2]);
      const fg = lum(...[0, 1, 2].map((k) => c[k] * a + px[i + k] * (1 - a)));
      worst = Math.min(worst, (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05));
    }
    return worst;
  });
};

const stories = await listStories();
const browser = await launch();
const failures = new Map();
const worst = {}; // component → theme → { text, icon }
let measured = 0;

await pool(browser, stories.flatMap((s) => THEMES.map((theme) => ({ ...s, theme }))), async (page, job) => {
  const { id, title, theme } = job;
  const component = title.split("/")[1];
  try {
    if (REDUCED && !page.nitoReduced) {
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-transparency", value: "reduce" }] });
      page.nitoReduced = true;
    }
    await openStory(page, id, theme);
    for await (const state of states(page, id)) {
      const ink = await page.evaluate(collectInk);
      if (!ink.length) continue;
      // Photograph only where there is ink: the same pixels, a fraction of the work.
      const edge = (side, size) => [Math.floor(Math.min(...ink.map((t) => t.rect[side]))) - 1, Math.ceil(Math.max(...ink.map((t) => t.rect[side] + t.rect[size]))) + 1];
      const [[left, right], [top, bottom]] = [edge(0, 2), edge(1, 3)];
      const clip = { x: Math.max(0, left), y: Math.max(0, top) };
      Object.assign(clip, { width: Math.min(1280, right) - clip.x, height: Math.min(1200, bottom) - clip.y });
      const hide = await page.addStyleTag({
        content: `*,*::before,*::after,*::placeholder{color:transparent!important;-webkit-text-fill-color:transparent!important;caret-color:transparent!important;text-decoration-color:transparent!important;transition:none!important}svg{visibility:hidden!important}textarea{resize:none!important}` /* the resize grip is a control, not ground */,
      });
      const drifts = await page.evaluate(() => document.getAnimations().some((a) => a.effect.getComputedTiming().iterations === Infinity));
      for (const phase of drifts ? PHASES : [0]) {
        await page.evaluate((t) => document.getAnimations().forEach((a) => {
          if (a.effect.getComputedTiming().iterations === Infinity) { a.pause(); a.currentTime = t; } else a.finish();
        }), phase);
        const png = (await page.screenshot({ clip })).toString("base64");
        const ratios = await page.evaluate(measure, { png, ink, clip });
        ratios.forEach((ratio, i) => {
          measured++;
          const t = ink[i];
          const slot = ((worst[component] ??= {})[theme] ??= {});
          const kind = t.kind === "icon" ? "icon" : "text";
          slot[kind] = Math.min(slot[kind] ?? 99, ratio);
          if (ratio < t.min) {
            const key = `${id} [${theme}, ${state}] ${t.kind} "${t.text}" ${t.color}`;
            failures.set(key, Math.min(failures.get(key) ?? 99, ratio));
          }
        });
      }
      await hide.evaluate((n) => n.remove());
      await page.evaluate(() => document.getAnimations().forEach((a) => a.play()));
    }
  } catch (e) {
    if (reloaded(job, e)) throw e;
    failures.set(`${id} [${theme}] could not be measured: ${e.message.split("\n")[0]}`, 0);
  }
}, { viewport: { width: 1280, height: 1200 } }); // tall enough for every story: off-screen ink is skipped

// Focus rings are drawn against the page or a floating panel: WCAG 1.4.11 / 2.4.13 ask for 3:1.
const page = await browser.newPage();
await openStory(page, stories[0].id);
for (const theme of THEMES) {
  const rows = await page.evaluate((theme) => {
    document.documentElement.dataset.theme = theme;
    const cs = getComputedStyle(document.documentElement);
    const rgb = (v) => { const c = new OffscreenCanvas(1, 1).getContext("2d"); c.fillStyle = cs.getPropertyValue("--nito-bg-canvas"); c.fillRect(0, 0, 1, 1); c.fillStyle = cs.getPropertyValue(v); c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data]; };
    const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    return ["--nito-focus-gold-inner", "--nito-focus-chrome-inner", "--nito-danger-9"].flatMap((ring) =>
      ["--nito-bg-canvas", "--nito-glass-plate-strong"].map((ground) => {
        const [a, b] = [lum(rgb(ring)), lum(rgb(ground))];
        return [`${ring} on ${ground}`, (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)];
      }));
  }, theme);
  for (const [name, ratio] of rows) if (ratio < 3) failures.set(`focus ring [${theme}] ${name}`, ratio);
}
await browser.close();

for (const [k, r] of [...failures].sort((a, b) => a[1] - b[1])) console.log(`✖ ${r.toFixed(2)}  ${k}`);
console.log("\nWorst measured ratio   dark text / icon     light text / icon");
const f = (n) => (n === undefined ? "–" : (Math.floor(n * 100) / 100).toFixed(2)).padStart(6);
for (const [c, t] of Object.entries(worst).sort()) console.log(`  ${c.padEnd(20)} ${f(t.dark?.text)} / ${f(t.dark?.icon)}      ${f(t.light?.text)} / ${f(t.light?.icon)}`);
console.log(`\n${measured} measurements, ${failures.size} failures`);

if (process.argv.includes("--write") && !REDUCED && !failures.size) {
  const measuredOn = new Date().toISOString().slice(0, 10);
  for (const [name, themes] of Object.entries(worst)) {
    const file = new URL(`../contracts/components/${name}/${name}.contract.json`, import.meta.url);
    let json;
    try { json = readFileSync(file, "utf8").replace(/\r\n/g, "\n"); } catch { continue; } // pattern stories have no contract
    const block = `,\n\n  "$extensions": { "nito": { "a11y": ${JSON.stringify({
      measured: measuredOn,
      method: "scripts/contrast-pairs.mjs — worst rendered pixel over all stories",
      worstContrast: Object.fromEntries(Object.entries(themes).sort().reverse().map(([t, v]) => [t, Object.fromEntries(Object.entries(v).map(([k, n]) => [k, Math.floor(n * 100) / 100]))])), // light, dark: stable, so a rerun changes only numbers
    })} } }\n}\n`;
    json = json.replace(/,\s*"\$extensions": \{ "nito": \{ "a11y": .*\} \} \}\s*\}\s*$/, "\n}\n");
    json = json.trimEnd().replace(/\s*\}$/, "") + block;
    JSON.parse(json);
    // Windows locks a file for a moment while a dev server reads it.
    for (let tries = 0; ; tries++) {
      try { writeFileSync(file, json); break; } catch (e) { if (tries === 5) throw e; await new Promise((r) => setTimeout(r, 200)); }
    }
  }
  console.log("Recorded in contracts.");
}
process.exit(failures.size || !measured ? 1 : 0);
