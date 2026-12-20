import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  contrastRatio,
  parseColorTokens,
  parseHex,
} from "@/lib/design/contrast";
import { easings } from "@/lib/motion/easings";
import { springs } from "@/lib/motion/springs";

const tokensCss = readFileSync(
  fileURLToPath(new URL("../../src/styles/tokens.css", import.meta.url)),
  "utf8",
);
const tokens = parseColorTokens(tokensCss);

describe("design tokens", () => {
  it("keeps the contrast table pairs at or above AA except the documented placeholder token", () => {
    const ratio = (fg: string, bg: string) => {
      const a = parseHex(tokens[fg]);
      const b = parseHex(tokens[bg]);
      if (!a || !b) throw new Error(`missing token ${fg} or ${bg}`);
      return contrastRatio(a, b);
    };
    expect(ratio("ink-900", "canvas")).toBeGreaterThanOrEqual(18);
    expect(ratio("brand-600", "canvas")).toBeGreaterThanOrEqual(4.5);
    expect(ratio("brand-600", "mist")).toBeGreaterThanOrEqual(4.5);
    expect(ratio("brand-300", "ink-900")).toBeGreaterThanOrEqual(7);
    expect(ratio("slate-500", "canvas")).toBeGreaterThanOrEqual(4.5);
    expect(ratio("slate-300", "ink-900")).toBeGreaterThanOrEqual(4.5);
    expect(ratio("soon-fg", "soon-bg")).toBeGreaterThanOrEqual(4.5);
    expect(ratio("error-fg", "error-bg")).toBeGreaterThanOrEqual(4.5);
    // slate-400 is placeholder/disabled only and sits below AA on purpose.
    expect(ratio("slate-400", "canvas")).toBeLessThan(4.5);
  });

  it("mirrors the easing tokens in src/lib/motion/easings.ts", () => {
    for (const value of Object.values(easings)) {
      expect(tokensCss).toContain(`cubic-bezier(${value.join(", ")})`);
    }
  });

  it("uses the doc 05 spring values", () => {
    expect(springs.soft).toMatchObject({
      stiffness: 220,
      damping: 26,
      mass: 1,
    });
    expect(springs.snappy).toMatchObject({
      stiffness: 380,
      damping: 30,
      mass: 0.8,
    });
  });
});
