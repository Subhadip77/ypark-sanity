#!/usr/bin/env node
// Fails on design values hard-coded outside tokens.css: hex colours, px shadows and literal easings.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const SOURCE_DIR = join(ROOT, "web/src");
const TOKENS_SUFFIX = "src/styles/tokens.css";
const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".css", ".scss"]);
const RULES = [
  { name: "hard-coded hex colour", re: /#[0-9a-fA-F]{3,8}\b/ },
  { name: "px box or text shadow", re: /(?:box-shadow|text-shadow|drop-shadow)[^;\n]*\b\d+px\b/ },
  { name: "arbitrary px shadow utility", re: /shadow-\[[^\]]*\d+px[^\]]*\]/ },
  { name: "hard-coded easing", re: /(?:cubic-bezier\s*\(|transition-timing-function\s*:)/ },
];

export function findTokenViolations(filePath, text) {
  if (filePath.replace(/\\/g, "/").endsWith(TOKENS_SUFFIX)) return [];
  const hits = [];
  text.split(/\r?\n/).forEach((line, index) => {
    for (const { name, re } of RULES) {
      if (re.test(line)) hits.push({ line: index + 1, name });
    }
  });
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
  for (const file of walk(SOURCE_DIR)) {
    const hits = findTokenViolations(file, readFileSync(file, "utf8"));
    for (const hit of hits) problems.push(`${relative(ROOT, file)}:${hit.line}: ${hit.name}`);
  }
  if (problems.length) {
    console.error(
      "Token check failed (move design values into src/styles/tokens.css):\n" +
        problems.map((p) => `  - ${p}`).join("\n"),
    );
    process.exit(1);
  }
  console.log("Token check passed.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
