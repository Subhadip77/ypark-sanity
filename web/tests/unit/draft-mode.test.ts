import { describe, expect, it } from "vitest";
import { safeRedirectPath } from "@/lib/sanity/draft-mode";

describe("safeRedirectPath", () => {
  it("keeps same-site relative paths", () => {
    expect(safeRedirectPath("/parking-owners/")).toBe("/parking-owners/");
  });

  it("falls back to the home page for anything that could leave the site", () => {
    expect(safeRedirectPath(null)).toBe("/");
    expect(safeRedirectPath("")).toBe("/");
    expect(safeRedirectPath("https://example.com")).toBe("/");
    expect(safeRedirectPath("//example.com")).toBe("/");
    expect(safeRedirectPath("/\\example.com")).toBe("/");
  });
});
