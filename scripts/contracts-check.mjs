#!/usr/bin/env node
/** Static gate: contracts are valid, implementations match them, and every value traces to a token.
 *  Usage: npm run check:contracts */
import { existsSync, globSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import Ajv from "ajv";
import ts from "typescript";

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

/** A contract is read instead of the code, so its paints name tokens, never a copy of their value. */
const checkPaints = (where, node, path = "") => {
  for (const [key, value] of Object.entries(node ?? {})) {
    if (key === "description" || key === "_doc") continue;
    if (value && typeof value === "object") checkPaints(where, value, `${path}.${key}`);
    else if (/(?<![\w.-])(?!1px)\d*\.?\d+(px|rem|ms)\b|#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(value) || (key === "z-index" && /^\d{2,}$/.test(value)))
      report(where, `raw value in the contract at ${path.slice(1)}.${key}: ${value}`);
  }
};

const contracts = globSync("contracts/components/*/*.contract.json");
const names = contracts.map((f) => basename(dirname(f)));
const conformance = globSync("contracts/conformance/*.json").map((f) => basename(f, ".json"));
// Named in guidance because people will look for them. Each mention has to say it does not exist.
const UNBUILT = /\b(RangeDatePicker|FieldGroup|Textarea)\b/;

// Props every component may take without listing them: see contracts/components/README.md.
const UNIVERSAL = /^(id|name|value|className|aria-.+)$/;
const program = ts.createProgram(names.map((n) => `packages/react/${n}/${n}.tsx`).concat("packages/react/css-modules.d.ts"), {
  jsx: ts.JsxEmit.ReactJSX, strict: true, noEmit: true, skipLibCheck: true,
  module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, target: ts.ScriptTarget.ESNext,
});
const checker = program.getTypeChecker();
const required = new Set();
/** The props a component declares itself, with the string values each accepts. */
const declaredProps = (name) => {
  const source = program.getSourceFile(`packages/react/${name}/${name}.tsx`);
  const node = source?.statements.find((s) => (ts.isInterfaceDeclaration(s) || ts.isTypeAliasDeclaration(s)) && s.name.text === `${name}Props`);
  if (!node) return null;
  const type = checker.getTypeAtLocation(node.name);
  const props = new Map();
  for (const t of type.isUnion() ? type.types : [type])
    for (const p of t.getProperties()) {
      if (!p.declarations?.some((d) => !d.getSourceFile().fileName.includes("node_modules"))) continue;
      const own = checker.getTypeOfSymbolAtLocation(p, source);
      if (!(p.flags & ts.SymbolFlags.Optional) && !type.isUnion()) required.add(`${name}.${p.name}`);
      props.set(p.name, (own.isUnion() ? own.types : [own]).filter((v) => v.isStringLiteral()).map((v) => v.value));
    }
  return props;
};
for (const file of contracts) {
  const name = basename(dirname(file));
  const text = read(file);
  const contract = JSON.parse(text);
  if (!validate(contract)) for (const e of validate.errors) report(name, `schema ${e.instancePath || "/"} ${e.message}`);
  if (contract.name !== name) report(name, `name "${contract.name}" does not match its folder`);
  checkVars(`${name} contract`, text);
  checkPaints(name, { anatomy: contract.anatomy, bindings: contract.bindings });
  for (const line of text.split("\n")) {
    const missing = line.match(UNBUILT)?.[1];
    if (missing && !/not built yet|has no/.test(line)) report(name, `sends people to ${missing}, which does not exist: ${line.trim().slice(0, 80)}`);
  }
  for (const { component } of contract.guidance?.related ?? []) if (!names.includes(component)) report(name, `related component "${component}" has no contract`);
  const { notInside = [], onlyInside = [], limits = {}, onePerView = {} } = contract.composition ?? {};
  for (const other of [...notInside, ...onlyInside]) if (!names.includes(other)) report(name, `composition names "${other}", which has no contract`);
  for (const what of Object.keys(limits)) if (what !== "children" && !contract.props?.[what]) report(name, `composition limits "${what}", which is not a prop`);
  for (const [axis, value] of Object.entries(onePerView)) if (!contract.axes[axis]?.values.includes(value)) report(name, `composition counts ${axis}="${value}", which does not exist`);
  for (const c of contract.extends ?? []) if (!conformance.includes(c)) report(name, `extends "${c}", which is not in contracts/conformance`);
  const log = `contracts/components/${name}/CHANGELOG.md`;
  const latest = existsSync(log) && read(log).match(/^## (\d+\.\d+\.\d+)/m)?.[1];
  if (latest !== contract.version) report(name, `CHANGELOG.md starts at ${latest || "nothing"}, the contract is ${contract.version}`);

  for (const [axis, { values, default: initial }] of Object.entries(contract.axes)) {
    // placement has two profiles, anchored and docked; a component uses one of them whole.
    const allowed = canon[axis]?.values ?? Object.values(canon[axis]?.profiles ?? {}).map((x) => x.values).find((x) => values.every((v) => x.includes(v)));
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
  const declared = declaredProps(name);
  for (const [prop, values] of declared ?? []) {
    const axis = contract.axes[prop];
    if (axis && [...values].sort().join() !== [...axis.values].sort().join()) report(name, `${prop} accepts ${values.join(", ")} in code and ${axis.values.join(", ")} in the contract`);
    if (!axis && !contract.props?.[prop] && !contract.slots?.[prop] && !UNIVERSAL.test(prop)) report(name, `prop "${prop}" is in the code but not in the contract`);
  }
  // Without this an agent that read only the contract wrote a NavList that did not compile.
  for (const key of required) {
    const [of, prop] = key.split(".");
    if (of === name && !contract.props?.[prop] && !contract.slots?.[prop] && !contract.axes[prop] && prop !== "children") report(name, `prop "${prop}" is required in the code, and the contract does not list it`);
  }
  // A part may be drawn by a helper in internal/, or by the component this one is made of.
  const inner = (contract.guidance?.related ?? []).filter((r) => r.relation === "contains").map((r) => `../${r.component}/${r.component}`);
  const drawn = code + [...code.matchAll(/from "(\.\.\/[^"]+)"/g)].map((m) => m[1]).filter((m) => m.startsWith("../internal/") || inner.includes(m))
    .map((m) => join(dirname(source), `${m}.tsx`)).filter(existsSync).map(read).join("");
  (function parts(node) {
    if (!node || typeof node !== "object") return;
    if (typeof node.part === "string" && !drawn.includes(`data-part="${node.part}"`)) report(name, `anatomy part "${node.part}" is not rendered`);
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
    if (/(^|[\s{;])--nito-locked-[a-z0-9-]+\s*:/.test(line)) report(basename(file), `overrides Nito's identity (ADR 001): ${line.trim()}`);
    if (/z-index: *\d{2,}/.test(line)) report(basename(file), `raw z-index: ${line.trim()}`);
    if (/(padding|margin|gap)[a-z-]*:/.test(line) && /var\(--nito-space-(half|\d+)\)(?! \* var\(--nito-density\))/.test(line)) report(basename(file), `spacing ignores density (ADR 010): ${line.trim()}`);
  }
}

for (const p of problems) console.log(p);
console.log(`${contracts.length} contracts, ${problems.length} problems`);
process.exit(problems.length || !contracts.length ? 1 : 0);
