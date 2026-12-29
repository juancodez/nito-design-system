#!/usr/bin/env node
/** Codemod: gives props on Nito components their Nito name (spacing -> gap, color -> variant, onClick -> onPress).
 *  The names come from contracts/other-names.json, what a component accepts from .ai/maps/components.json.
 *  It only renames when the value is one Nito accepts. Everything else is listed for a person to decide.
 *  Usage: npm run codemod -- <files or folders>   (--dry lists the changes and writes nothing) */
import { globSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const load = (f) => JSON.parse(readFileSync(new URL(`../../${f}`, import.meta.url), "utf8"));
const { components } = load(".ai/maps/components.json");
const names = load("contracts/other-names.json");
const nito = new Map(components.map((c) => [c.name, c]));
// Same idea, other signature: onClose() gets no argument, onOpenChange(open) does.
const BY_HAND = new Set(["onClose"]);

/** Every value the attribute can have, or null when only running the code would tell. */
const literals = (attribute) => {
  const init = attribute.initializer;
  if (!init) return [true];
  const value = ts.isJsxExpression(init) ? init.expression : init;
  const read = (n) => {
    if (ts.isStringLiteralLike(n)) return [n.text];
    if (ts.isNumericLiteral(n)) return [Number(n.text)];
    if (ts.isParenthesizedExpression(n)) return read(n.expression);
    if (ts.isConditionalExpression(n)) { const [a, b] = [read(n.whenTrue), read(n.whenFalse)]; return a && b && [...a, ...b]; }
    return null;
  };
  return value ? read(value) : null;
};

export function transform(code, file = "file.tsx") {
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const local = new Map(); // what the file calls it -> what Nito calls it
  const edits = [];
  const notes = [];
  const at = (node) => source.getLineAndCharacterOfPosition(node.getStart()).line + 1;
  for (const s of source.statements) {
    if (!ts.isImportDeclaration(s) || s.moduleSpecifier.text !== "@nito/react") continue;
    const named = s.importClause?.namedBindings;
    if (!named || !ts.isNamedImports(named)) continue;
    for (const e of named.elements) {
      const name = (e.propertyName ?? e.name).text;
      if (nito.has(name)) local.set(e.name.text, name);
      else if (names.components[name]) notes.push(`${file}:${at(e)} ${name} is ${names.components[name]} in Nito. Its props differ: read the contract.`);
    }
  }
  (function visit(node) {
    if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && local.has(node.tagName.getText())) {
      const component = nito.get(local.get(node.tagName.getText()));
      const attributes = node.attributes.properties.filter(ts.isJsxAttribute);
      const written = new Set(attributes.map((a) => a.name.getText()));
      for (const a of attributes) {
        const from = a.name.getText();
        const to = Object.hasOwn(names.props, from) && names.props[from];
        const own = component.props[from];
        if (!to || !component.props[to] || (own && !own.deprecated)) continue;
        const where = `${file}:${at(a)} <${component.name} ${from}>`;
        const { values } = component.props[to];
        const given = literals(a);
        if (written.has(to)) notes.push(`${where}: ${to} is there too. Remove one.`);
        else if (BY_HAND.has(from)) notes.push(`${where}: ${to} is called with other arguments. Change it by hand.`);
        else if (values && !given) notes.push(`${where}: ${to} takes ${values.join(", ")}. Check the value, then rename.`);
        else if (values && !given.every((v) => values.includes(v))) notes.push(`${where}: ${to} has no value ${given.filter((v) => !values.includes(v)).map((v) => JSON.stringify(v)).join(", ")}. It takes ${values.join(", ")}.`);
        else edits.push({ start: a.name.getStart(), end: a.name.getEnd(), to, note: `${where}: now ${to}` }), written.add(to);
      }
    }
    ts.forEachChild(node, visit);
  })(source);
  let out = code;
  for (const e of edits.toSorted((a, b) => b.start - a.start)) out = out.slice(0, e.start) + e.to + out.slice(e.end);
  return { code: out, changed: edits.map((e) => e.note), notes };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dry = process.argv.includes("--dry");
  const targets = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  if (!targets.length) { console.error("Say where: npm run codemod -- src"); process.exit(1); }
  const files = targets.flatMap((t) => (statSync(t).isDirectory() ? globSync("**/*.{tsx,jsx}", { cwd: t, exclude: (f) => /(^|\/)(node_modules|dist)$/.test(String(f?.name ?? f)) }).map((f) => `${t}/${f}`) : [t]));
  let changed = 0, notes = 0;
  for (const file of files) {
    const before = readFileSync(file, "utf8");
    const result = transform(before, file);
    if (!dry && result.code !== before) writeFileSync(file, result.code);
    for (const l of result.changed) console.log(`✓ ${l}`);
    for (const l of result.notes) console.log(`? ${l}`);
    changed += result.changed.length; notes += result.notes.length;
  }
  console.log(`${files.length} files, ${changed} props ${dry ? "to rename" : "renamed"}, ${notes} for you to decide`);
}
