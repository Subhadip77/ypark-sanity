import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const COLOURS: Array<{ name: string; className: string; use: string }> = [
  { name: "ink-950", className: "bg-ink-950", use: "Footer, deepest panels" },
  {
    name: "ink-900",
    className: "bg-ink-900",
    use: "Dark sections, main text on light",
  },
  { name: "ink-800", className: "bg-ink-800", use: "Cards on dark" },
  {
    name: "ink-700",
    className: "bg-ink-700",
    use: "Borders and fills on dark",
  },
  {
    name: "brand-600",
    className: "bg-brand-600",
    use: "Primary buttons, links on light (placeholder until D-06)",
  },
  { name: "brand-700", className: "bg-brand-700", use: "Hover and pressed" },
  {
    name: "brand-500",
    className: "bg-brand-500",
    use: "Gradients, focus rings",
  },
  {
    name: "brand-300",
    className: "bg-brand-300",
    use: "Links and highlights on dark",
  },
  {
    name: "brand-100",
    className: "bg-brand-100",
    use: "Tinted fills on light",
  },
  { name: "brand-50", className: "bg-brand-50", use: "Subtle section tint" },
  { name: "violet-500", className: "bg-violet-500", use: "Gradient only" },
  { name: "cyan-400", className: "bg-cyan-400", use: "Gradient glints only" },
  {
    name: "slate-500",
    className: "bg-slate-500",
    use: "Secondary text on light",
  },
  {
    name: "slate-300",
    className: "bg-slate-300",
    use: "Secondary text on dark",
  },
  {
    name: "slate-400",
    className: "bg-slate-400",
    use: "Placeholder and disabled text only",
  },
  { name: "canvas", className: "bg-canvas", use: "Default section background" },
  { name: "mist", className: "bg-mist", use: "Alternate section background" },
  {
    name: "live",
    className: "bg-live",
    use: "6 px dot only, never a fill or text",
  },
  {
    name: "soon-bg",
    className: "bg-soon-bg",
    use: "Coming-soon pill background",
  },
  { name: "soon-fg", className: "bg-soon-fg", use: "Coming-soon pill text" },
  { name: "error-bg", className: "bg-error-bg", use: "Form error background" },
  { name: "error-fg", className: "bg-error-fg", use: "Form error text" },
];

const TYPE_SCALE: Array<{ label: string; className: string; sample: string }> =
  [
    {
      label: "display",
      className: "text-display font-semibold tracking-[-0.035em]",
      sample: "One platform. Every parking journey.",
    },
    {
      label: "h1",
      className: "text-h1 font-semibold",
      sample: "Run your lot from your phone.",
    },
    {
      label: "h2",
      className: "text-h2 font-semibold",
      sample: "Every zone. One dashboard.",
    },
    {
      label: "h3",
      className: "text-h3 font-semibold tracking-[-0.02em]",
      sample: "Know before you go.",
    },
    {
      label: "lead",
      className: "text-lead text-(--fg-muted)",
      sample: "Software-first parking for owners, cities and drivers.",
    },
    {
      label: "body",
      className: "text-body",
      sample: "Body text at 17 px with a 1.6 line height.",
    },
    {
      label: "small",
      className: "text-small",
      sample: "Small labels, helper text and footer links.",
    },
    {
      label: "micro",
      className: "text-micro",
      sample: "Micro text for captions such as Sample data.",
    },
  ];

const RADII = [
  { label: "xs (6)", className: "rounded-xs", use: "Chips, tiny controls" },
  { label: "sm (10)", className: "rounded-sm", use: "Buttons, inputs" },
  { label: "md (14)", className: "rounded-md", use: "Cards" },
  {
    label: "lg (20)",
    className: "rounded-lg",
    use: "Feature panels, mockup frames",
  },
  { label: "xl (36)", className: "rounded-xl", use: "Phone frame" },
];

const SHADOWS = [
  { label: "ring", className: "shadow-ring" },
  { label: "ring-dark", className: "shadow-ring-dark" },
  { label: "sm", className: "shadow-sm" },
  { label: "md", className: "shadow-md" },
  { label: "lg", className: "shadow-lg" },
  { label: "brand", className: "shadow-brand" },
];

function Heading({ children }: { children: ReactNode }) {
  return <h2 className="text-h2 font-semibold">{children}</h2>;
}

export function Foundations() {
  return (
    <>
      <Section tone="light" id="foundations">
        <Container className="flex flex-col gap-8">
          <Heading>Foundations</Heading>
          <div className="flex flex-col gap-4">
            <h3 className="text-h3 font-semibold">Colour tokens</h3>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {COLOURS.map((colour) => (
                <li key={colour.name} className="flex items-center gap-3">
                  <span
                    className={`size-10 shrink-0 rounded-sm shadow-ring ${colour.className}`}
                    aria-hidden="true"
                  />
                  <span className="flex flex-col">
                    <span className="font-mono text-small text-ink-900">
                      {colour.name}
                    </span>
                    <span className="text-micro text-slate-500">
                      {colour.use}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-small text-slate-500">
              No amber anywhere. Green appears only as the 6 px live dot. Brand
              blue is a placeholder until D-06 and changes in tokens.css only.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="mist" id="type">
        <Container className="flex flex-col gap-8">
          <h3 className="text-h3 font-semibold">
            Type scale (Geist and Geist Mono)
          </h3>
          <ul className="flex flex-col gap-5">
            {TYPE_SCALE.map((type) => (
              <li
                key={type.label}
                className="flex flex-col gap-1 border-b border-(--hairline) pb-4"
              >
                <span className="font-mono text-micro text-slate-500">
                  {type.label}
                </span>
                <span className={type.className}>{type.sample}</span>
              </li>
            ))}
          </ul>
          <p className="text-small text-slate-500">
            Geist Mono is used for numerals and data inside product mockups and
            for code, not for labels or eyebrows.
          </p>
        </Container>
      </Section>

      <Section tone="light" id="shape">
        <Container className="grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h3 className="text-h3 font-semibold">Radius by hierarchy</h3>
            <ul className="flex flex-col gap-3">
              {RADII.map((radius) => (
                <li key={radius.label} className="flex items-center gap-4">
                  <span
                    className={`size-14 shrink-0 bg-brand-100 shadow-ring ${radius.className}`}
                    aria-hidden="true"
                  />
                  <span className="flex flex-col">
                    <span className="font-mono text-small text-ink-900">
                      {radius.label}
                    </span>
                    <span className="text-small text-slate-500">
                      {radius.use}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-h3 font-semibold">Elevation</h3>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {SHADOWS.map((shadow) => (
                <li
                  key={shadow.label}
                  className="flex flex-col items-center gap-2"
                >
                  <span
                    className={`size-16 rounded-md ${shadow.label === "ring-dark" ? "bg-ink-900" : "bg-white"} ${shadow.className}`}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-micro text-slate-500">
                    {shadow.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="dark" id="tone-strip">
        <Container className="grid gap-4 sm:grid-cols-3">
          <Card size="lg">
            <p className="text-body font-medium">Dark tone surface</p>
            <p className="mt-1 text-small text-(--fg-muted)">
              Cards use ink-800 with a dark ring.
            </p>
          </Card>
          {/* Mist only overrides --bg; inside a dark scope it inherits dark text tokens, so the
              demo sets light ink colours explicitly. Top-level mist sections inherit :root light text. */}
          <div
            data-tone="mist"
            className="rounded-lg bg-(--bg) p-6 text-ink-900 shadow-ring"
          >
            <p className="text-body font-medium">Mist tone</p>
            <p className="mt-1 text-small text-slate-500">
              Alternate section background.
            </p>
          </div>
          <div
            data-tone="light"
            className="rounded-lg bg-(--bg) p-6 text-ink-900 shadow-ring"
          >
            <p className="text-body font-medium">Light tone</p>
            <p className="mt-1 text-small text-slate-500">
              Default section background.
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
