import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComponentsSection } from "./sections/ComponentsSection";
import { ContrastTable } from "./sections/ContrastTable";
import { Foundations } from "./sections/Foundations";
import { LayoutsSection } from "./sections/LayoutsSection";
import { MockupsSection } from "./sections/MockupsSection";
import { MotionSection } from "./sections/MotionSection";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Design system",
  description:
    "Living style guide for the YPark website design system. Development and preview only.",
  robots: { index: false, follow: false },
};

/* Living style guide: dev and preview only. Returns 404 on production deployments. */
export default function DesignPage() {
  if (process.env.VERCEL_ENV === "production") notFound();

  return (
    <main id="main">
      <Section tone="dark" id="design-top" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="mesh-hero pointer-events-none absolute inset-0 opacity-70"
        />
        <Container className="relative flex flex-col gap-3">
          <p className="font-mono text-micro text-brand-300">/_design</p>
          <h1 className="text-h1 font-semibold">YPark design system</h1>
          <p className="max-w-[60ch] text-lead text-slate-300">
            Living style guide for every component and state in light and dark
            tones. Visible on local development and preview deployments only.
          </p>
        </Container>
      </Section>

      <Foundations />

      <Section tone="mist" id="contrast">
        <Container className="flex flex-col gap-6">
          <h2 className="text-h2 font-semibold">Contrast table</h2>
          <p className="max-w-[68ch] text-small text-slate-500">
            Ratios are computed at build time from the colour values in
            tokens.css, not copied by hand. Normal text needs 4.5:1 for WCAG 2.2
            AA.
          </p>
          <ContrastTable />
        </Container>
      </Section>

      <ComponentsSection />
      <LayoutsSection />
      <MockupsSection />
      <MotionSection />
    </main>
  );
}
