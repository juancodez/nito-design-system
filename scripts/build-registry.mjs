#!/usr/bin/env node
/** Puts Nito where `npx shadcn add <site>/r/nito.json` finds it: the package as a tarball, and the registry files that name it.
 *  Runs at the end of build:site. Usage: node scripts/build-registry.mjs <site folder> */
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = join(process.argv[2] ?? "apps/www/dist", "r");
const registry = JSON.parse(readFileSync("registry.json", "utf8"));
mkdirSync(out, { recursive: true });
execSync("npm run build -w @nito/react", { stdio: "inherit" });
execSync(`npm pack -w @nito/react --silent --pack-destination ${JSON.stringify(out)}`);
for (const item of registry.items) {
  for (const url of item.dependencies) if (!existsSync(join(out, url.split("/").at(-1)))) throw new Error(`registry.json asks for ${url}, which this build did not make`);
  writeFileSync(join(out, `${item.name}.json`), JSON.stringify({ $schema: "https://ui.shadcn.com/schema/registry-item.json", ...item }, null, 2));
}
writeFileSync(join(out, "registry.json"), JSON.stringify(registry, null, 2));
console.log(`registry: ${registry.items.length} item in ${out}`);
