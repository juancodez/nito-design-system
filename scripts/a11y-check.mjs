#!/usr/bin/env node
/**
 * Nito a11y + font audit — runs axe-core + font-family check on Button stories.
 *
 * Uses --disable-web-security so the audit wrapper (different port) can access
 * the Storybook iframe's contentDocument. Headless Chrome only. Never in prod.
 *
 * Usage:  node scripts/a11y-check.mjs
 * Needs:  Storybook running at http://127.0.0.1:6006
 */

import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const AXE_CDN = "https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.0/axe.min.js";

const STORIES = [
  // Button
  { id: "primitives-button--primary",             theme: "dark",  label: "Button Primary (dark)" },
  { id: "primitives-button--all-hierarchies",     theme: "dark",  label: "Button AllHierarchies (dark)" },
  { id: "primitives-button--over-image",          theme: "dark",  label: "Button OverImage" },
  { id: "primitives-button--disabled",            theme: "dark",  label: "Button Disabled" },
  { id: "primitives-button--loading",             theme: "dark",  label: "Button Loading" },
  { id: "primitives-button--all-hierarchies",     theme: "light", label: "Button AllHierarchies (light)" },
  // IconButton
  { id: "primitives-iconbutton--default",         theme: "dark",  label: "IconButton Default (dark)" },
  { id: "primitives-iconbutton--primary",         theme: "dark",  label: "IconButton Primary (dark)" },
  { id: "primitives-iconbutton--tertiary",        theme: "dark",  label: "IconButton Tertiary (dark)" },
  { id: "primitives-iconbutton--danger-secondary",theme: "dark",  label: "IconButton DangerSecondary" },
  { id: "primitives-iconbutton--all-sizes",       theme: "dark",  label: "IconButton AllSizes" },
  { id: "primitives-iconbutton--toolbar",         theme: "dark",  label: "IconButton Toolbar" },
  { id: "primitives-iconbutton--over-image",      theme: "dark",  label: "IconButton OverImage" },
  { id: "primitives-iconbutton--disabled",        theme: "dark",  label: "IconButton Disabled" },
  { id: "primitives-iconbutton--loading",         theme: "dark",  label: "IconButton Loading" },
  // Input
  { id: "primitives-input--default",              theme: "dark",  label: "Input Default (dark)" },
  { id: "primitives-input--filled",               theme: "dark",  label: "Input Filled" },
  { id: "primitives-input--with-icon-start",      theme: "dark",  label: "Input WithIconStart (search)" },
  { id: "primitives-input--invalid",              theme: "dark",  label: "Input Invalid" },
  { id: "primitives-input--disabled",             theme: "dark",  label: "Input Disabled" },
  { id: "primitives-input--read-only",            theme: "dark",  label: "Input ReadOnly" },
  { id: "primitives-input--password",             theme: "dark",  label: "Input Password" },
  { id: "primitives-input--all-sizes",            theme: "dark",  label: "Input AllSizes" },
  { id: "primitives-input--form-row",             theme: "dark",  label: "Input FormRow (login shape)" },
  { id: "primitives-input--over-image",           theme: "dark",  label: "Input OverImage" },
  { id: "primitives-input--default",              theme: "light", label: "Input Default (light)" },
  // Checkbox
  { id: "primitives-checkbox--unchecked",         theme: "dark",  label: "Checkbox Unchecked" },
  { id: "primitives-checkbox--checked",           theme: "dark",  label: "Checkbox Checked" },
  { id: "primitives-checkbox--mixed",             theme: "dark",  label: "Checkbox Mixed" },
  { id: "primitives-checkbox--disabled",          theme: "dark",  label: "Checkbox Disabled" },
  { id: "primitives-checkbox--invalid",           theme: "dark",  label: "Checkbox Invalid" },
  { id: "primitives-checkbox--all-sizes",         theme: "dark",  label: "Checkbox AllSizes" },
  { id: "primitives-checkbox--interactive-tri-state", theme: "dark", label: "Checkbox InteractiveTriState" },
  { id: "primitives-checkbox--form-row",          theme: "dark",  label: "Checkbox FormRow" },
  { id: "primitives-checkbox--over-image",        theme: "dark",  label: "Checkbox OverImage" },
  // RadioGroup
  { id: "primitives-radiogroup--default",         theme: "dark",  label: "RadioGroup Default" },
  { id: "primitives-radiogroup--horizontal",      theme: "dark",  label: "RadioGroup Horizontal" },
  { id: "primitives-radiogroup--controlled",      theme: "dark",  label: "RadioGroup Controlled" },
  { id: "primitives-radiogroup--with-disabled",   theme: "dark",  label: "RadioGroup WithDisabled" },
  { id: "primitives-radiogroup--all-sizes",       theme: "dark",  label: "RadioGroup AllSizes" },
  { id: "primitives-radiogroup--over-image",      theme: "dark",  label: "RadioGroup OverImage" },
  // Switch
  { id: "primitives-switch--off",                 theme: "dark",  label: "Switch Off" },
  { id: "primitives-switch--on",                  theme: "dark",  label: "Switch On" },
  { id: "primitives-switch--disabled",            theme: "dark",  label: "Switch Disabled" },
  { id: "primitives-switch--danger-on",           theme: "dark",  label: "Switch DangerOn" },
  { id: "primitives-switch--all-sizes",           theme: "dark",  label: "Switch AllSizes" },
  { id: "primitives-switch--settings-panel",      theme: "dark",  label: "Switch SettingsPanel" },
  { id: "primitives-switch--over-image",          theme: "dark",  label: "Switch OverImage" },
  // Select (Fase 2)
  { id: "primitives-select--default",             theme: "dark",  label: "Select Default" },
  { id: "primitives-select--with-default",        theme: "dark",  label: "Select WithDefault" },
  { id: "primitives-select--long",                theme: "dark",  label: "Select Long (countries)" },
  { id: "primitives-select--with-disabled-option",theme: "dark",  label: "Select WithDisabledOption" },
  { id: "primitives-select--disabled",            theme: "dark",  label: "Select Disabled" },
  { id: "primitives-select--invalid",             theme: "dark",  label: "Select Invalid" },
  { id: "primitives-select--all-sizes",           theme: "dark",  label: "Select AllSizes" },
  { id: "primitives-select--form-row",            theme: "dark",  label: "Select FormRow" },
  { id: "primitives-select--over-image",          theme: "dark",  label: "Select OverImage" },
  // DatePicker
  { id: "primitives-datepicker--default",         theme: "dark",  label: "DatePicker Default" },
  { id: "primitives-datepicker--with-value",      theme: "dark",  label: "DatePicker WithValue" },
  { id: "primitives-datepicker--disabled",        theme: "dark",  label: "DatePicker Disabled" },
  { id: "primitives-datepicker--over-image",      theme: "dark",  label: "DatePicker OverImage" },
  // Dialog
  { id: "primitives-dialog--always-open",         theme: "dark",  label: "Dialog AlwaysOpen" },
  // Table
  { id: "primitives-table--default",              theme: "dark",  label: "Table Default (invoices)" },
  { id: "primitives-table--with-caption",         theme: "dark",  label: "Table WithCaption" },
  { id: "primitives-table--small",                theme: "dark",  label: "Table Small" },
  { id: "primitives-table--empty",                theme: "dark",  label: "Table Empty" },
  { id: "primitives-table--over-image",           theme: "dark",  label: "Table OverImage" },
];

const auditHtml = (storyUrl) => `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>axe audit</title></head><body>
<iframe id="sb" src="${storyUrl}" style="width:1200px;height:600px;border:0;"></iframe>
<pre id="out">pending</pre>
<script>
const sb = document.getElementById('sb');
sb.addEventListener('load', async () => {
  await new Promise(r => setTimeout(r, 1500)); // webfont + anim settle
  try {
    const win = sb.contentWindow;
    const doc = sb.contentDocument;
    if (!doc) throw new Error('contentDocument null');

    // Inject axe INTO the iframe's own document — avoids cross-realm Node type issues.
    await new Promise((resolve, reject) => {
      const s = doc.createElement('script');
      s.src = '${AXE_CDN}';
      s.onload = resolve;
      s.onerror = () => reject(new Error('axe CDN load failed'));
      doc.head.appendChild(s);
    });

    const axe = win.axe;
    if (!axe) throw new Error('axe not on iframe window after load');

    // Font + size snapshot via iframe's getComputedStyle.
    // Target Nito's component root — may be <button> OR <div> OR other element.
    const btn = doc.querySelector('[data-part="root"]');
    const allButtons = doc.querySelectorAll('button').length;
    const cs = btn ? win.getComputedStyle(btn) : null;
    const fontInfo = cs ? {
      fontFamily: cs.fontFamily,
      fontWeight: cs.fontWeight,
      fontSize: cs.fontSize,
      color: cs.color,
      computedWidth: btn.getBoundingClientRect().width,
      computedHeight: btn.getBoundingClientRect().height,
      totalButtonsOnPage: allButtons,
    } : { error: 'no [data-part=root] button found', totalButtonsOnPage: allButtons };

    const result = await axe.run(doc, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      resultTypes: ['violations', 'incomplete', 'passes'],
    });

    document.getElementById('out').textContent = JSON.stringify({
      violations: result.violations.map(v => ({
        id: v.id, impact: v.impact, help: v.help,
        nodes: v.nodes.map(n => ({
          target: n.target, html: (n.html || '').slice(0, 120),
          failureSummary: (n.failureSummary || '').slice(0, 280),
        })),
      })),
      incomplete: result.incomplete.map(i => ({ id: i.id, help: i.help, nodeCount: i.nodes.length })),
      passCount: result.passes.length,
      font: fontInfo,
    });
  } catch (e) {
    document.getElementById('out').textContent = JSON.stringify({ error: String(e) });
  }
});
</script>
</body></html>`;

let currentStory = null;
const server = createServer((_req, res) => {
  if (!currentStory) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(auditHtml(currentStory));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;

async function auditOne(story) {
  const themeQs = story.theme === "light" ? "&globals=theme:light" : "";
  currentStory = `http://127.0.0.1:6006/iframe.html?id=${story.id}&viewMode=story${themeQs}`;
  const userDataDir = mkdtempSync(join(tmpdir(), "nito-a11y-"));
  try {
    const out = await new Promise((resolve, reject) => {
      const args = [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--disable-web-security",
        "--disable-features=IsolateOrigins,site-per-process,CrossSiteDocumentBlocking",
        "--disable-site-isolation-trials",
        `--user-data-dir=${userDataDir}`,
        "--no-sandbox",
        "--virtual-time-budget=10000",
        "--window-size=1440,800",
        "--dump-dom",
        `http://127.0.0.1:${port}/`,
      ];
      const p = spawn(CHROME, args);
      let stdout = "";
      p.stdout.on("data", (d) => (stdout += d.toString()));
      p.on("close", () => resolve(stdout));
      p.on("error", reject);
    });
    const match = out.match(/<pre id="out">([\s\S]*?)<\/pre>/);
    if (!match) return { error: "no axe output found" };
    try { return JSON.parse(match[1]); } catch { return { error: "parse fail", raw: match[1].slice(0, 300) }; }
  } finally {
    try { rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

// --- run all ---
console.log("Nito a11y audit — WCAG 2.1 AA + 2.2 AA via axe-core 4.10");
console.log("================================================================");

const summary = { totalViolations: 0, bySeverity: {}, fonts: new Set() };

for (const story of STORIES) {
  process.stdout.write(`\n[${story.label}] `);
  const r = await auditOne(story);

  if (r.error) { console.log("AUDIT ERROR:", r.error); continue; }

  const v = r.violations || [];
  const i = r.incomplete || [];
  console.log(`${v.length} violations · ${i.length} incomplete · ${r.passCount} passes`);

  if (r.font && r.font.fontFamily) {
    const fam = r.font.fontFamily.split(",")[0].trim().replace(/"/g, "");
    summary.fonts.add(fam);
    console.log(`   font: ${r.font.fontFamily}`);
    console.log(`   size: ${r.font.computedWidth.toFixed(0)}×${r.font.computedHeight.toFixed(0)}px · weight ${r.font.fontWeight} · ${r.font.fontSize}`);
  } else if (r.font && r.font.error) {
    console.log(`   font: (unknown — ${r.font.error}; buttons on page: ${r.font.totalButtonsOnPage})`);
  }

  for (const violation of v) {
    const impact = violation.impact || "unknown";
    summary.bySeverity[impact] = (summary.bySeverity[impact] || 0) + 1;
    summary.totalViolations++;
    console.log(`   ✖ [${impact}] ${violation.id}: ${violation.help}`);
    for (const node of violation.nodes.slice(0, 2)) {
      console.log(`      → ${(node.target || []).join(" > ")}`);
      if (node.failureSummary) {
        const s = node.failureSummary.replace(/\s+/g, " ").slice(0, 200);
        console.log(`        ${s}`);
      }
    }
  }
  for (const inc of i.slice(0, 2)) {
    console.log(`   ⚠ [review-needed] ${inc.id}: ${inc.help} (${inc.nodeCount} nodes)`);
  }
}

console.log("\n================================================================");
console.log(`Total violations: ${summary.totalViolations}`);
if (summary.totalViolations > 0) console.log("Severity:", JSON.stringify(summary.bySeverity));
console.log(`Resolved font faces seen:`, [...summary.fonts].join(", "));

server.close();
process.exit(summary.totalViolations > 0 ? 1 : 0);
