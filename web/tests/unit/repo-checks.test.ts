import { describe, expect, it } from "vitest";
import { findPlaceholders } from "../../../scripts/check-placeholders.mjs";
import { findTokenViolations } from "../../../scripts/check-tokens.mjs";
import { findClaimProblems } from "../../../scripts/check-claims.mjs";
import {
  findImageProblems,
  findRenderedPlaceholders,
  MAX_IMAGE_BYTES,
} from "../../../scripts/check-images.mjs";

describe("check-placeholders", () => {
  it("flags placeholder text and accepts real copy", () => {
    expect(findPlaceholders("One platform. Every parking journey.")).toEqual(
      [],
    );
    expect(findPlaceholders("[COPY TBD] later")).toContain("[COPY TBD]");
    expect(findPlaceholders("Lorem ipsum dolor")).toContain("Lorem");
    expect(findPlaceholders("TODO wire this")).toContain("TODO");
    expect(findPlaceholders("STAGING SHELL")).toContain("STAGING SHELL");
  });
});

describe("check-tokens", () => {
  it("flags hard-coded colours, px shadows and literal easings outside tokens.css", () => {
    expect(
      findTokenViolations("/repo/web/src/app/page.tsx", "class bg-[#1F5BFF]"),
    ).toHaveLength(1);
    expect(
      findTokenViolations(
        "/repo/web/src/app/page.tsx",
        "box-shadow: 0 2px 8px black",
      ),
    ).toHaveLength(1);
    expect(
      findTokenViolations(
        "/repo/web/src/app/page.tsx",
        "transition-timing-function: ease",
      ),
    ).toHaveLength(1);
    expect(
      findTokenViolations("/repo/web/src/app/page.tsx", "text-ink bg-surface"),
    ).toEqual([]);
  });

  it("allows the same values inside tokens.css", () => {
    expect(
      findTokenViolations(
        "/repo/web/src/styles/tokens.css",
        "--color-brand: #1F5BFF;",
      ),
    ).toEqual([]);
  });
});

describe("check-claims", () => {
  it("flags forbidden claims and banned words", () => {
    expect(findClaimProblems("Seamless parking for every city")).toContain(
      'banned word "seamless"',
    );
    expect(findClaimProblems("We operate in Kolkata")).toContain(
      '"we operate in <city>"',
    );
    expect(findClaimProblems("Run your lot from your phone.")).toEqual([]);
  });
});

describe("check-images", () => {
  const register =
    "| hero.webp | IMG-01 | Home | tool | prompt | terms | Alt | Owner | 2026-12-20 |";

  it("requires a register row and enforces the size budget", () => {
    expect(
      findImageProblems([{ path: "hero.webp", size: 1000 }], register),
    ).toEqual([]);
    expect(
      findImageProblems([{ path: "unlogged.webp", size: 1000 }], register),
    ).toHaveLength(1);
    expect(
      findImageProblems(
        [{ path: "hero.webp", size: MAX_IMAGE_BYTES }],
        register,
      ),
    ).toHaveLength(1);
  });

  it("blocks rendered placeholders outside the style guide unless the env flag allows them", () => {
    const files = [
      {
        path: "web/src/app/%5Fdesign/sections/MockupsSection.tsx",
        text: "<PlaceholderImage width={800} height={600} />",
      },
      {
        path: "web/src/components/ui/PlaceholderImage/PlaceholderImage.tsx",
        text: "export function PlaceholderImage() {}",
      },
      {
        path: "web/src/app/page.tsx",
        text: "<PlaceholderImage width={800} height={600} />",
      },
    ];
    expect(findRenderedPlaceholders(files, true)).toEqual([]);
    expect(findRenderedPlaceholders(files.slice(0, 2), false)).toEqual([]);
    expect(findRenderedPlaceholders([files[2]], false)).toHaveLength(1);
  });
});
