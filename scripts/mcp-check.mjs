#!/usr/bin/env node
/** Starts the command from .mcp.json and asks it what an agent would. */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const { command, args } = JSON.parse(readFileSync(".mcp.json", "utf8")).mcpServers.nito;
const call = (name, args) => ({ method: "tools/call", params: { name, arguments: args } });
const asked = [
  { method: "initialize", params: { protocolVersion: "2025-06-18" } },
  { method: "tools/list" },
  call("find_component", { query: "Modal" }),
  call("get_contract", { name: "textfield" }),
  call("find_token", { query: "radius-1" }),
  call("get_contract", { name: "../../package" }),
  call("find_component", {}),
  { method: "nope" },
  call("find_component", { query: "navigation" }),
  call("find_component", { query: "metric" }),
  call("check_screen", { screen: readFileSync("packages/screen/examples/employees.screen.json", "utf8") }),
  call("check_screen", { screen: '{"screen":"x","root":{"type":"Button","props":{"tone":"loud"},"children":"Go"}}' }),
];
const { stdout, status } = spawnSync(command, args, { input: asked.map((r, id) => JSON.stringify({ jsonrpc: "2.0", id, ...r })).join("\n") + "\n", encoding: "utf8", timeout: 10_000 });
assert.equal(status, 0);
const [init, list, modal, contract, token, outside, all, unknown, navigation, metric, good, bad] = stdout.trim().split("\n").map((l) => JSON.parse(l));
const said = (r) => r.result.content[0].text;
assert.equal(init.result.serverInfo.name, "nito");
assert.deepEqual(list.result.tools.map((t) => t.name), ["find_component", "get_contract", "find_token", "check_screen"]);
assert.match(said(modal), /^Dialog: /m);
assert.equal(JSON.parse(said(contract)).name, "Input");
assert.match(said(token), /--nito-radius-1: 4px;/);
assert.equal(outside.result.isError, true, "only components can be read");
assert.ok(said(all).split("\n").length >= 65);
assert.equal(unknown.error.code, -32601);
assert.match(said(navigation), /^NavList: /m);
assert.match(said(metric), /^Stat: /m);
assert.match(said(good), /^Passes/);
assert.match(said(bad), /no prop "tone"/);
console.log("MCP server: 12 answers, 0 problems");
