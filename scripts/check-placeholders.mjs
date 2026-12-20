#!/usr/bin/env node
// Fails when placeholder text that must never ship appears in app source or content seeds.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const TARGETS = ["web/src", "studio/schemaTypes", "studio/seeds", "scripts/seeds"];
const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".css", ".json", ".md", ".mdx", ".svg"]);
const PATTERNS = [
  { name: "[COPY TBD]", re: /\[COPY TBD\]/i },
  { name: "Lorem", re: /\bLorem\b/i },
  { name: "STAGING SHELL", re: /STAGING SHELL/i },
  { name: "TODO", re: /\bTODO\b/ },
];

export function findPlaceholders(text) {
  const hits = [];
  for (const { name, re } of PATTERNS) {
    if (re.test(text)) hits.push(name);
  }
  return hits;
}

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".next" || entry.startsWith(".")) continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) files.push(...walk(full));
    else if (EXTENSIONS.has(entry.slice(entry.lastIndexOf(".")))) files.push(full);
  }
  return files;
}

function main() {
  const problems = [];
  for (const target of TARGETS) {
    const dir = join(ROOT, target);
    let files;
    try {
      files = walk(dir);
    } catch {
      continue; // optional target (for example seeds arrive in P2)
    }
    for (const file of files) {
      const hits = findPlaceholders(readFileSync(file, "utf8"));
      for (const hit of hits) problems.push(`${relative(ROOT, file)}: found ${hit}`);
    }
  }
  if (problems.length) {
    console.error("Placeholder check failed:\n" + problems.map((p) => `  - ${p}`).join("\n"));
    process.exit(1);
  }
  console.log("Placeholder check passed.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
