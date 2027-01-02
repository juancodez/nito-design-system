#!/usr/bin/env node
/** Tests the rules themselves: what a screen or a file may hold, and what has to be refused. Usage: npm run check:screen */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { checkComposition, checkScreen } from "../packages/screen/check.mjs";
import { readJsx } from "./lib/jsx-tree.mjs";

const rules = JSON.parse(readFileSync("packages/screen/rules.json", "utf8"));
const allow = { data: { employees: ["id", "name", "team", "status"] }, actions: ["addPerson"] };
const example = JSON.parse(readFileSync("packages/screen/examples/employees.screen.json", "utf8"));
const id = { columns: [{ key: "id", header: "Number" }] };
const options = [{ value: "a", label: "A" }, { value: "b", label: "B" }];

assert.deepEqual(checkScreen(example, rules, allow), []);
assert.deepEqual(checkScreen({ screen: "x", root: { type: "EmptyState", props: { title: "Nothing yet", action: { type: "Button", children: "Add" } } } }, rules, allow), []);

// [what, root, the words the answer has to hold]
const refused = [
  ["no root", null, /not a screen/],
  ["an unknown component", { type: "KpiRow" }, /no component called/],
  ["a name from Object", { type: "constructor", children: "x" }, /no component called/],
  ["an invented prop", { type: "Button", props: { tone: "loud" }, children: "x" }, /no prop "tone"/],
  ["an invented value", { type: "Button", props: { hierarchy: "hero" }, children: "x" }, /not a hierarchy/],
  ["a missing prop", { type: "NavList", children: { type: "NavItem", props: { href: "/" }, children: "x" } }, /needs aria-label/],
  ["own styles", { type: "Text", props: { style: { color: "#fff" } }, children: "x" }, /no prop "style"/],
  ["own HTML", { type: "Text", props: { dangerouslySetInnerHTML: { __html: "<b>" } }, children: "x" }, /no prop/],
  ["a script as address", { type: "Link", props: { href: "javascript:alert(1)" }, children: "x" }, /not allowed/],
  ["a script with a tab in it", { type: "Link", props: { href: "java\tscript:alert(1)" }, children: "x" }, /not allowed/],
  ["a script after a control character", { type: "Link", props: { href: "\u0001javascript:alert(1)" }, children: "x" }, /not allowed/],
  ["a script inside a list", { type: "Breadcrumb", props: { items: [{ label: "a", href: "javascript:alert(1)" }, { label: "b" }] } }, /not allowed/],
  ["a field this person may not see", { type: "Table", bind: "employees", props: { columns: [{ key: "salary", header: "Salary" }] } }, /no field "salary"/],
  ["a filter on such a field", { type: "FormField", props: { label: "x" }, children: { type: "Select", filter: { data: "employees", field: "salary" }, props: { options: [{ value: "all", label: "All" }, ...options] } } }, /no field "salary"/],
  ["data nobody offers", { type: "Table", bind: "__proto__", props: id }, /no data called/],
  ["rows made up by the model", { type: "Table", bind: "employees", props: { ...id, rows: [{ id: 1 }] } }, /comes from the product/],
  ["an action nobody offers", { type: "Button", on: { onPress: "toString" }, children: "x" }, /no action called/],
  ["an action that is no event", { type: "Table", bind: "employees", props: id, on: { rowKey: "addPerson" } }, /no event/],
  ["options without a label", { type: "Select", props: { "aria-label": "x", options: ["a", "b"] } }, /not an object/],
  ["a card inside a card", { type: "Card", children: { type: "Stack", children: { type: "Card", children: "x" } } }, /Card inside Card/],
  ["two primary actions", { type: "Stack", children: [{ type: "Button", children: "a" }, { type: "Link", props: { href: "/", hierarchy: "primary" }, children: "b" }] }, /a second Link/],
  ["a field without a name", { type: "Input", props: { placeholder: "Name" } }, /has no name/],
  ["one option", { type: "Select", props: { "aria-label": "x", options: options.slice(1) } }, /at least 2/],
  ["null as content", { type: "Stack", children: [null] }, /neither text/],
];
for (const [what, root, words] of refused) {
  const said = checkScreen({ screen: "x", root }, rules, allow).map((p) => p.what + p.fix).join("; ");
  assert.match(said, words, `${what} has to be refused, got: ${said || "nothing"}`);
}

const inCode = (jsx) => readJsx("x.tsx", `import { Button, Card, Dialog, FormField, Input, Stack } from "@nito/react";\nconst x = (${jsx});`).roots.flatMap((r) => checkComposition(r, rules)).map((p) => p.what);
const two = "<Button>a</Button><Button>b</Button>";
assert.equal(inCode(`<Stack>${two}</Stack>`).length, 1);
assert.equal(inCode(`<Stack>{on && <Stack>${two}</Stack>}</Stack>`).length, 1);
assert.equal(inCode(`<Card><Card /></Card>`).length, 1);
assert.equal(inCode(`<Input placeholder="x" />`).length, 1);
// What is not certain is not reported.
for (const fine of [
  `<Stack>{on ? <Button>a</Button> : <Button>b</Button>}</Stack>`,
  `<Stack>{on && <Button>a</Button>}{!on && <Button>b</Button>}</Stack>`,
  `<Stack><Button>a</Button><Dialog open title="x"><Button>b</Button></Dialog></Stack>`,
  `<Stack><Button>a</Button><Button {...rest}>b</Button></Stack>`,
  `<FormField label="x"><Input /></FormField>`,
  `<Input {...rest} />`,
  `<Mine><Input /></Mine>`,
  `<Stack>{/* nito-allow: a catalogue */}<Stack>${two}</Stack></Stack>`,
]) assert.deepEqual(inCode(fine), [], fine);

console.log(`screen rules: ${refused.length} bad screens refused, 0 problems`);
