#!/usr/bin/env node
/** Nito over MCP (stdio), read-only and without dependencies: agents ask for one component or token instead of reading the repository.
 *  Configured in .mcp.json. Checked by scripts/mcp-check.mjs. */
import { readFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { checkScreen } from "../packages/screen/check.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const manifest = () => JSON.parse(read(".ai/maps/components.json"));
const same = (a, b) => a.toLowerCase() === b.toLowerCase();
const text = { type: "string" };

const tools = {
  find_component: {
    description: "Find the Nito component for a job. Give a word (\"choose\", \"date\", \"Modal\") or nothing to list all. Knows names from other libraries.",
    properties: { query: text },
    run: ({ query = "" }) => {
      const { components, otherNames } = manifest();
      const alias = Object.entries(otherNames.components).find(([name]) => same(name, query.trim()))?.[1];
      const words = query.toLowerCase().split(/\s+/).filter(Boolean);
      const has = (c) => (w) => `${c.name} ${c.purpose} ${c.keywords.join(" ")}`.toLowerCase().includes(w);
      let hits = components.filter((c) => c.name === alias || words.every(has(c)));
      // "monthly revenue metric": no component knows every word, one knows the last.
      if (!hits.length) hits = components.filter((c) => words.some((w) => w.length > 3 && has(c)(w)));
      if (!hits.length) return `Nothing matches "${query}". Call this without a query to see all ${components.length}. If none fits, say so. Do not build a look-alike.`;
      return hits.map((c) => `${c.name}: ${c.purpose}${c.useInstead.length ? ` Not for: ${c.useInstead.map((u) => `${u.case} (${u.useInstead})`).join("; ")}.` : ""}`).join("\n");
    },
  },
  get_contract: {
    description: "The full contract of one Nito component: props, values, slots, states, keys, do and don't. Read it before writing code with the component.",
    properties: { name: text },
    required: ["name"],
    run: ({ name }) => {
      const { components, otherNames } = manifest();
      const wanted = Object.entries(otherNames.components).find(([other]) => same(other, name))?.[1] ?? name;
      const found = components.find((c) => same(c.name, wanted)); // only names from the manifest reach the disk
      if (!found) throw new Error(`Nito has no ${name}. Use find_component.`);
      return read(found.contract);
    },
  },
  find_token: {
    description: "Nito CSS variables whose name contains a word (\"space\", \"text\", \"radius\"), with dark and light values. --nito-locked-* must never be overridden.",
    properties: { query: text },
    required: ["query"],
    run: ({ query }) => {
      const found = [...new Set(read("tokens/variables.css").match(/--nito-[a-z0-9-]+: [^;]+;/g))].filter((l) => l.split(":")[0].includes(query.toLowerCase()));
      return found.join("\n") || `No token contains "${query}".`;
    },
  },
  check_screen: {
    description: "Checks a screen written as JSON against every contract, before it is shown: { screen, root: { type, props, children, on, bind, filter } }. Returns each problem with a fix. Repeat until it says it passes.",
    properties: { screen: text },
    required: ["screen"],
    run: ({ screen }) => {
      let spec;
      try { spec = JSON.parse(screen); } catch (e) { throw new Error(`Not JSON: ${e.message}`); }
      const problems = checkScreen(spec, JSON.parse(read("packages/screen/rules.json")));
      return problems.map((p) => `${p.at}: ${p.what}. Fix: ${p.fix}.`).join("\n") || "Passes every rule. Data and actions are checked by the product that shows it.";
    },
  },
};

const handle = (method, params = {}) => {
  if (method === "initialize") return { protocolVersion: params.protocolVersion ?? "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "nito", version: JSON.parse(read("package.json")).version } };
  if (method === "ping") return {};
  if (method === "tools/list") return { tools: Object.entries(tools).map(([name, t]) => ({ name, description: t.description, inputSchema: { type: "object", properties: t.properties, required: t.required ?? [] }, annotations: { readOnlyHint: true } })) };
  if (method !== "tools/call") return undefined;
  const tool = Object.hasOwn(tools, params.name) && tools[params.name];
  try {
    if (!tool) throw new Error(`No tool ${params.name}`);
    const missing = (tool.required ?? []).find((k) => typeof params.arguments?.[k] !== "string");
    if (missing) throw new Error(`${missing} is required`);
    return { content: [{ type: "text", text: tool.run(params.arguments ?? {}) }] };
  } catch (e) {
    return { isError: true, content: [{ type: "text", text: e.message }] };
  }
};

const send = (message) => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", ...message }) + "\n");
createInterface({ input: process.stdin }).on("line", (line) => {
  if (!line.trim()) return;
  let request;
  try { request = JSON.parse(line); } catch { return send({ id: null, error: { code: -32700, message: "Not JSON" } }); }
  if (request.id === undefined) return; // a notification
  const result = handle(request.method, request.params);
  send(result ? { id: request.id, result } : { id: request.id, error: { code: -32601, message: `No method ${request.method}` } });
});
