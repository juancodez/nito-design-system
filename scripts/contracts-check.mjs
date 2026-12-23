#!/usr/bin/env node
/** Static gate: contracts are valid, implementations match them, and every value traces to a token.
 *  Usage: npm run check:contracts */
import { existsSync, globSync, readFileSync } from "node:fs";
import { basename, dirname } from "node:path";
import Ajv from "ajv";

const read = (f) => readFileSync(f, "utf8");
const problems = [];
const report = (where, what) => problems.push(`✖ ${where}: ${what}`);

const validate = new Ajv({ allErrors: true, strict: false }).compile(JSON.parse(read("contracts/component.schema.json")));
const canon = JSON.parse(read("contracts/prop-canon.json")).axes;
const tokens = new Set([...read("tokens/variables.css").matchAll(/(--nito-[a-z0-9-]+):/g)].map((m) => m[1]));
const checkVars = (where, text) => {
  // var(--x, fallback) is a consumer hook, so only a bare var() has to exist.
  for (const [, name] of text.matchAll(/var\((--nito-[a-z0-9-]+)\)/g)) if (!tokens.has(name)) report(where, `undefined token ${name}`);
};

const contracts = globSync("contracts/components/*/*.contract.json");
for (const file of contracts) {
  const name = basename(dirname(file));
  const text = read(file);
  const contract = JSON.parse(text);
  if (!validate(contract)) for (const e of validate.errors) report(name, `schema ${e.instancePath || "/"} ${e.message}`);
  if (contract.name !== name) report(name, `name "${contract.name}" does not match its folder`);
  checkVars(`${name} contract`, text);

  for (const [axis, { values, default: initial }] of Object.entries(contract.axes)) {
    const allowed = canon[axis]?.values;
    if (!allowed) { report(name, `axis "${axis}" is not in prop-canon.json`); continue; }
    for (const v of values) if (!allowed.includes(v)) report(name, `${axis}="${v}" is not a canon value`);
    if (axis === "size" && !allowed.join().includes(values.join())) report(name, "size values skip a step of the ladder");
    if (initial !== undefined && !values.includes(initial)) report(name, `${axis} default "${initial}" is not one of its values`);
  }

  const source = `packages/react/${name}/${name}.tsx`;
  if (!existsSync(source)) { report(name, `no implementation at ${source}`); continue; }
  const code = read(source);
  // Props every component gets by extending React's HTML attribute types.
  const native = /HTMLAttributes/.test(code) ? ["disabled", "type", "value", "defaultValue", "placeholder", "readOnly", "required", "id", "name"] : [];
  // A member's axes can live on its parent; the contract then says so.
  const own = Object.keys(contract.axes).filter((a) => !contract.axes[a].description?.startsWith("Set on "));
  for (const prop of [...Object.keys(contract.props ?? {}), ...own])
    if (!native.includes(prop) && !new RegExp(`["']?${prop}["']?\\??:`).test(code)) report(name, `prop "${prop}" is in the contract but not in the component's types`);
  (function parts(node) {
    if (!node || typeof node !== "object") return;
    if (typeof node.part === "string" && !code.includes(`data-part="${node.part}"`)) report(name, `anatomy part "${node.part}" is not rendered`);
    for (const [key, child] of Object.entries(node)) if (key !== "pseudo") parts(child);
  })(contract.anatomy);
}

for (const file of globSync("packages/react/*/*.module.css")) {
  const css = read(file).replace(/\/\*[\s\S]*?\*\//g, "");
  checkVars(basename(file), css);
  for (const line of css.split("\n")) {
    if (/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(line) && !/mask/.test(line)) report(basename(file), `raw color: ${line.trim()}`);
    // 1px is a hairline (or the visually-hidden idiom); media queries cannot read custom properties.
    if (!/@media|@container/.test(line) && /(?<![\w.-])(?!1px)\d*\.?\d+(px|rem|ms)\b/.test(line)) report(basename(file), `raw size or duration: ${line.trim()}`);
    if (/z-index: *\d{2,}/.test(line)) report(basename(file), `raw z-index: ${line.trim()}`);
    if (/(padding|margin|gap)[a-z-]*:/.test(line) && /var\(--nito-space-(half|\d+)\)(?! \* var\(--nito-density\))/.test(line)) report(basename(file), `spacing ignores density (ADR 010): ${line.trim()}`);
  }
}

for (const p of problems) console.log(p);
console.log(`${contracts.length} contracts, ${problems.length} problems`);
process.exit(problems.length || !contracts.length ? 1 : 0);
