#!/usr/bin/env node
// Fails when an image in web/public/images is missing from docs/image-register.md or is over
// budget, or when a shipping source file renders PlaceholderImage without
// NEXT_PUBLIC_ALLOW_PLACEHOLDERS=1. The style guide is exempt: /_design is dev/preview only.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const IMAGES_DIR = join(ROOT, "web/public/images");
const REGISTER = join(ROOT, "docs/image-register.md");
const SOURCE_DIR = join(ROOT, "web/src");
const STYLE_GUIDE_PREFIX = "web/src/app/%5Fdesign/";
const PLACEHOLDER_COMPONENT_PREFIX = "web/src/components/ui/PlaceholderImage/";
const SOURCE_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx"]);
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

export function findRenderedPlaceholders(files, allowPlaceholders = false) {
  if (allowPlaceholders) return [];
  const problems = [];
  for (const { path, text } of files) {
    const normalized = path.replace(/\\/g, "/");
    if (
      normalized.startsWith(STYLE_GUIDE_PREFIX) ||
      normalized.startsWith(PLACEHOLDER_COMPONENT_PREFIX)
    )
      continue;
    text.split(/\r?\n/).forEach((line, index) => {
      if (/<PlaceholderImage[\s/>]/.test(line)) {
        problems.push(
          `${normalized}:${index + 1}: renders PlaceholderImage but NEXT_PUBLIC_ALLOW_PLACEHOLDERS is not 1`,
        );
      }
    });
  }
  return problems;
}

function main() {
  const problems = [];
  let imageCount = 0;
  if (existsSync(IMAGES_DIR)) {
    const files = walk(IMAGES_DIR).map((full) => ({
      path: relative(IMAGES_DIR, full),
      size: statSync(full).size,
    }));
    imageCount = files.length;
    problems.push(...findImageProblems(files, readFileSync(REGISTER, "utf8")));
  }

  const sourceFiles = [];
  if (existsSync(SOURCE_DIR)) {
    for (const full of walk(SOURCE_DIR)) {
      const dot = full.lastIndexOf(".");
      if (dot === -1 || !SOURCE_EXTENSIONS.has(full.slice(dot))) continue;
      sourceFiles.push({
        path: relative(ROOT, full),
        text: readFileSync(full, "utf8"),
      });
    }
  }
  const allowPlaceholders = process.env.NEXT_PUBLIC_ALLOW_PLACEHOLDERS === "1";
  problems.push(...findRenderedPlaceholders(sourceFiles, allowPlaceholders));

  if (problems.length) {
    console.error("Image check failed:\n" + problems.map((p) => `  - ${p}`).join("\n"));
    process.exit(1);
  }
  console.log(
    `Image check passed (${imageCount} files, placeholders ${
      allowPlaceholders ? "allowed by NEXT_PUBLIC_ALLOW_PLACEHOLDERS=1" : "blocked outside the style guide"
    }).`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
