#!/usr/bin/env node
// Keeps catalog.json's system.version equal to package.json's version.
// Runs after `changeset version` (see the root `version-packages` script).
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { version } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const file = join(root, "catalog.json");
const catalog = JSON.parse(readFileSync(file, "utf8"));
if (catalog.system.version !== version) {
  catalog.system.version = version;
  writeFileSync(file, JSON.stringify(catalog, null, 2) + "\n");
  console.log(`catalog.json → ${version}`);
}
