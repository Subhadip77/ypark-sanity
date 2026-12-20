#!/usr/bin/env node
// Fails when an image in web/public/images is missing from docs/image-register.md or is over budget.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const IMAGES_DIR = join(ROOT, "web/public/images");
const REGISTER = join(ROOT, "docs/image-register.md");
export const MAX_IMAGE_BYTES = 500 * 1024;

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    if (entry.startsWith(".")) continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

export function findImageProblems(files, registerText, maxBytes = MAX_IMAGE_BYTES) {
  const problems = [];
  for (const { path, size } of files) {
    if (!registerText.includes(path)) problems.push(`${path}: no row in docs/image-register.md`);
    if (size >= maxBytes) problems.push(`${path}: ${size} bytes is over the ${maxBytes} byte budget`);
  }
  return problems;
}

function main() {
  if (!existsSync(IMAGES_DIR)) {
    console.log("Image check passed (no web/public/images directory yet).");
    return;
  }
  const files = walk(IMAGES_DIR).map((full) => ({
    path: relative(IMAGES_DIR, full),
    size: statSync(full).size,
  }));
  const problems = findImageProblems(files, readFileSync(REGISTER, "utf8"));
  if (problems.length) {
    console.error("Image check failed:\n" + problems.map((p) => `  - ${p}`).join("\n"));
    process.exit(1);
  }
  console.log(`Image check passed (${files.length} files).`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
