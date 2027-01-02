#!/usr/bin/env node
/** Static gate for what is built WITH Nito: the apps use its components and tokens, never their own copy.
 *  Page layout (columns, measures) may use rem; everything visual comes from a token. Composition comes from the contracts (ADR 020).
 *  After CHIP's on-system-guard. Usage: npm run check:system, or for any project: npm run check:system -- ../my-app/src */
import { globSync, readFileSync, statSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { checkComposition, checkScreen } from "../packages/screen/check.mjs";
import { readJsx } from "./lib/jsx-tree.mjs";

const NITO = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const asked = process.argv.slice(2).map((a) => resolve(process.env.INIT_CWD ?? ".", a));
const PLACES = asked.length ? asked : ["apps/www/src", "apps/react-sandbox/src", ".claude/skills/nito-ui/references", "packages/screen/examples"].map((p) => resolve(NITO, p));
const rules = JSON.parse(readFileSync(resolve(NITO, "packages/screen/rules.json"), "utf8"));
const NATIVE = { button: "Button or IconButton", input: "Input, Checkbox, Radio or Switch", select: "Select", textarea: "TextArea", table: "Table", dialog: "Dialog", details: "Accordion", progress: "Progress", hr: "Divider" };
const tokens = new Set([...readFileSync(resolve(NITO, "tokens/variables.css"), "utf8").matchAll(/(--nito-[a-z0-9-]+):/g)].map((m) => m[1]));
const COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/i;

const problems = [];
let files = 0;
const inside = (place) => (statSync(place).isFile() ? [place] : globSync("**/*.{tsx,ts,jsx,css,screen.json}", { cwd: place, exclude: (f) => /^(node_modules|dist|\..+)$/.test(f.name ?? f) }).map((f) => resolve(place, f)));
for (const file of PLACES.flatMap(inside)) {
  files++;
  const shown = relative(process.env.INIT_CWD ?? ".", file).replaceAll("\\", "/");
  if (file.endsWith(".json")) {
    let screen;
    try { screen = JSON.parse(readFileSync(file, "utf8")); } catch (e) { problems.push(`✖ ${shown} ${e.message}`); continue; }
    for (const p of checkScreen(screen, rules)) problems.push(`✖ ${shown} ${p.at}: ${p.what}: ${p.fix}`);
    continue;
  }
  const css = file.endsWith(".css");
  // Comments are blanked, newlines kept, so line numbers stay true.
  const text = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\/|(?<=^|\s)\/\/[^\n]*/g, (c) => c.replace(/[^\n]/g, " "));
  text.split("\n").forEach((line, i) => {
    const report = (what) => problems.push(`✖ ${shown}:${i + 1} ${what}`);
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
  if (!/\.[jt]sx$/.test(file)) continue;
  const { roots, styles } = readJsx(file, readFileSync(file, "utf8"));
  for (const s of styles) problems.push(`✖ ${shown}:${s.line} ${s.what}`);
  for (const root of roots) for (const p of checkComposition(root, rules)) problems.push(`✖ ${shown}:${p.at} ${p.what}: ${p.fix}`);
}

for (const p of problems) console.log(p);
console.log(`${files} files in ${PLACES.length} places, ${problems.length} problems`);
process.exit(problems.length || !files ? 1 : 0);
