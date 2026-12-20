#!/usr/bin/env node
// Fails on retired copy, banned words and forbidden claim phrases in rendered source.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const SOURCE_DIR = join(ROOT, "web/src");
const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".json", ".md", ".mdx"]);
// Source: docs/claims-register.md "Never publish", docs/01-master-brief.md banned words and retired line.
const PATTERNS = [
  { name: 'retired line "Parking in India, finally organized."', re: /parking in india,?\s*finally organi[sz]ed/i },
  { name: '"government authorised/authorized"', re: /government authori[sz]ed/i },
  { name: '"we operate in <city>"', re: /\bwe operate in\b/i },
];
const BANNED_WORDS = [
  "unlock",
  "elevate",
  "seamless",
  "revolutionise",
  "revolutionize",
  "empower",
  "cutting-edge",
  "game-changer",
  "leverage",
  "next-gen",
  "supercharge",
  "world-class",
];

export function findClaimProblems(text) {
  const problems = [];
  for (const { name, re } of PATTERNS) {
    if (re.test(text)) problems.push(name);
  }
  for (const word of BANNED_WORDS) {
    const re = new RegExp(`\\b${word}\\b`, "i");
    if (re.test(text)) problems.push(`banned word "${word}"`);
  }
  if (/in today'?s fast-paced world/i.test(text)) problems.push('banned phrase "in today\'s fast-paced world"');
  return problems;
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
    for (const problem of findClaimProblems(readFileSync(file, "utf8"))) {
      problems.push(`${relative(ROOT, file)}: ${problem}`);
    }
  }
  if (problems.length) {
    console.error(
      "Claims check failed (see docs/claims-register.md and docs/01-master-brief.md):\n" +
        problems.map((p) => `  - ${p}`).join("\n"),
    );
    process.exit(1);
  }
  console.log("Claims check passed.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
