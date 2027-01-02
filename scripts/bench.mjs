#!/usr/bin/env node
/** Runs Open Design System Bench on Nito: how well can a coding agent use this system?
 *  Usage: npm run bench                          the free audit of files, no agents
 *         npm run bench -- run --profile small   agents build screens and are graded. Costs money or plan usage
 *         npm run bench -- <any command of the benchmark>
 *  The first call clones a pinned version into ../nito-bench (or NITO_BENCH_DIR). It sits outside this repository on purpose:
 *  agents that are tested without our documentation must not find it one folder up. */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { delimiter, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = "https://github.com/christophhdesign/open-design-system-bench.git";
const VERSION = "d9031d9ae5dc0a4fe9728fc5e5ddfdc477910c24"; // v1.6.0. Scores of different versions cannot be compared.
const nito = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dir = resolve(process.env.NITO_BENCH_DIR ?? join(nito, "..", "nito-bench"));

const env = { ...process.env };
// Started by an agent, the tested agents would inherit its session.
if (env.CLAUDECODE) for (const k of Object.keys(env)) if (/^(CLAUDE|ANTHROPIC)/.test(k)) delete env[k];
if (process.platform === "win32") {
  // The benchmark starts "claude" without a shell, which finds claude.exe but not npm's claude.cmd.
  const bin = join(env.APPDATA ?? "", "npm", "node_modules", "@anthropic-ai", "claude-code", "bin");
  const path = Object.keys(env).find((k) => k.toLowerCase() === "path") ?? "PATH";
  if (existsSync(bin)) env[path] = bin + delimiter + env[path];
}

const run = (command, args, cwd = dir) => {
  const { status, error } = spawnSync(command, args, { cwd, env, stdio: "inherit" });
  if (error) console.error(`✖ ${command}: ${error.message}`);
  if (status !== 0) process.exit(status ?? 1);
};

if (!existsSync(join(dir, "package.json"))) {
  console.log(`Setting the benchmark up in ${dir}`);
  run("git", ["clone", "--quiet", "--config", "core.autocrlf=false", REPO, dir], nito);
  run("git", ["checkout", "--quiet", VERSION]);
  run("git", ["apply", join(nito, "scripts", "bench", "windows.patch")]);
}
if (!existsSync(join(dir, "node_modules"))) {
  // npm is a .cmd on Windows, and only a shell starts those.
  const { status } = spawnSync("npm ci --no-fund --no-audit", { cwd: dir, env, stdio: "inherit", shell: true });
  if (status !== 0) process.exit(status ?? 1);
}
writeFileSync(join(dir, "systems.config.json"), readFileSync(join(nito, "scripts", "bench", "systems.config.json"), "utf8").replace("__NITO__", nito.replaceAll("\\", "/")));
const config = join(dir, "bench.config.json");
writeFileSync(config, readFileSync(config, "utf8").replaceAll('"my-system"', '"nito"'));

const cli = (...args) => run(process.execPath, [join(dir, "node_modules", "tsx", "dist", "cli.mjs"), "src/cli.ts", ...args]);
const asked = process.argv.slice(2);
// The catalog of components and props that answers are graded against. Reading a finished run does not need a new one.
if (!asked.length || ["audit", "run", "grade"].includes(asked[0])) cli("extract");
cli(...(asked.length ? asked : ["audit", "--verbose"]));
