#!/usr/bin/env node
/** Static gate for what is built WITH Nito: the apps use its components and tokens, never their own copy.
 *  Page layout (columns, measures) may use rem; everything visual comes from a token.
 *  After CHIP's on-system-guard. Usage: npm run check:system */
import { globSync, readFileSync } from "node:fs";
import { relative } from "node:path";

const APPS = ["apps/www", "apps/react-sandbox"];
const NATIVE = { button: "Button or IconButton", input: "Input, Checkbox, Radio or Switch", select: "Select", textarea: "TextArea", table: "Table", dialog: "Dialog", details: "Accordion", progress: "Progress", hr: "Divider" };
const tokens = new Set([...readFileSync("tokens/variables.css", "utf8").matchAll(/(--nito-[a-z0-9-]+):/g)].map((m) => m[1]));
const COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/i;

const problems = [];
let files = 0;
for (const file of APPS.flatMap((a) => globSync(`${a}/src/**/*.{tsx,ts,css}`))) {
  files++;
  const css = file.endsWith(".css");
  // Comments are blanked, newlines kept, so line numbers stay true.
  const text = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\/|(?<=^|\s)\/\/[^\n]*/g, (c) => c.replace(/[^\n]/g, " "));
  text.split("\n").forEach((line, i) => {
    const report = (what) => problems.push(`✖ ${relative(".", file).replaceAll("\\", "/")}:${i + 1} ${what}`);
    for (const [, name] of line.matchAll(/var\((--nito-[a-z0-9-]+)/g)) if (!tokens.has(name)) report(`undefined token ${name}`);
    for (const [, name] of line.matchAll(/(--nito-locked-[a-z0-9-]+)["']?\s*:/g)) report(`overrides ${name}, which is Nito's identity (ADR 001)`);
    if (!css) {
      for (const [, tag] of line.matchAll(/<([a-z]+)(?=[\s/>])/g)) if (NATIVE[tag]) report(`<${tag}>: use ${NATIVE[tag]}`);
      if (/style=\{\{/.test(line) && COLOR.test(line)) report("raw color in an inline style");
      return;
    }
    if (COLOR.test(line) && !/mask/.test(line)) report(`raw color: ${line.trim().slice(0, 80)}`);
    if (/\[data-(part|hierarchy|variant)/.test(line)) report("restyles a component from outside");
    if (!/@media|@container/.test(line) && /(?<![\w.-])(?!1px)\d*\.?\d+px\b/.test(line.replace(/\b0px\b/g, ""))) report(`raw px: ${line.trim().slice(0, 80)}`);
    if (/(?:transition|animation)[a-z-]*:.*\b\d*\.?\d+m?s\b/.test(line)) report(`raw duration: ${line.trim().slice(0, 80)}`);
    if (/z-index: *\d{2,}/.test(line)) report(`raw z-index: ${line.trim().slice(0, 80)}`);
  });
}

for (const p of problems) console.log(p);
console.log(`${files} files in ${APPS.length} apps, ${problems.length} problems`);
process.exit(problems.length || !files ? 1 : 0);
