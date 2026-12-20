import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  contrastRatio,
  parseColorTokens,
  parseHex,
} from "@/lib/design/contrast";

type Pair = { fg: string; bg: string; use: string; note?: string };

const PAIRS: Pair[] = [
  { fg: "ink-900", bg: "canvas", use: "Body text on light" },
  { fg: "brand-600", bg: "canvas", use: "Primary button fill with white text" },
  { fg: "brand-600", bg: "mist", use: "Links and brand text on mist" },
  { fg: "brand-300", bg: "ink-900", use: "Links and highlights on dark" },
  { fg: "slate-500", bg: "canvas", use: "Secondary text on light" },
  { fg: "slate-300", bg: "ink-900", use: "Secondary text on dark" },
  { fg: "soon-fg", bg: "soon-bg", use: "Coming-soon pill" },
  { fg: "error-fg", bg: "error-bg", use: "Form errors" },
  {
    fg: "canvas",
    bg: "ink-900",
    use: "White text on dark, primary button on dark",
  },
  {
    fg: "slate-400",
    bg: "canvas",
    use: "Placeholder and disabled text only",
    note: "Below AA; never body text",
  },
];

export function ContrastTable() {
  const css = readFileSync(
    join(process.cwd(), "src/styles/tokens.css"),
    "utf8",
  );
  const tokens = parseColorTokens(css);
  const rows = PAIRS.map((pair) => {
    const fg = parseHex(tokens[pair.fg] ?? "");
    const bg = parseHex(tokens[pair.bg] ?? "");
    const ratio = fg && bg ? contrastRatio(fg, bg) : null;
    return { ...pair, ratio };
  });

  return (
    <div
      className="overflow-x-auto"
      tabIndex={0}
      role="region"
      aria-label="Contrast ratio table"
    >
      <table className="w-full min-w-[560px] border-collapse text-left text-small">
        <caption className="sr-only">
          Contrast ratios computed from tokens.css
        </caption>
        <thead>
          <tr className="border-b border-(--hairline) text-(--fg-muted)">
            <th scope="col" className="py-2 pr-4 font-medium">
              Pair
            </th>
            <th scope="col" className="py-2 pr-4 font-medium">
              Use
            </th>
            <th scope="col" className="py-2 pr-4 font-medium">
              Ratio
            </th>
            <th scope="col" className="py-2 font-medium">
              AA check
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const passes = row.ratio !== null && row.ratio >= 4.5;
            return (
              <tr
                key={`${row.fg}-${row.bg}`}
                className="border-b border-(--hairline)"
              >
                <td className="py-2 pr-4 font-mono text-micro text-(--fg)">
                  {row.fg} on {row.bg}
                </td>
                <td className="py-2 pr-4 text-(--fg-muted)">
                  {row.use}
                  {row.note ? (
                    <span className="block text-micro text-(--fg-muted)">
                      {row.note}
                    </span>
                  ) : null}
                </td>
                <td className="py-2 pr-4 font-mono tabular-nums">
                  {row.ratio ? row.ratio.toFixed(2) : "n/a"}:1
                </td>
                <td className="py-2">
                  {passes ? "Passes AA" : "Large text or UI only"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
