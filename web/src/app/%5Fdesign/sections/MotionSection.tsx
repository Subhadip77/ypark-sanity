import { Reveal } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/motion/Spotlight";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function MotionSection() {
  return (
    <Section tone="mist" id="motion">
      <Container className="flex flex-col gap-8">
        <h2 className="text-h2 font-semibold">Motion helpers</h2>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h3 className="text-h3 font-semibold">Reveal (M11, restricted)</h3>
            <p className="max-w-[68ch] text-small text-slate-500">
              A 16 px rise and fade once, used only for mockups, the final CTA
              band and the blog post header. Never for paragraphs, headings,
              card grids or as a default section wrapper. This demo block stands
              in for a mockup.
            </p>
            <Reveal>
              <div className="flex h-32 items-center justify-center rounded-lg bg-ink-900 font-mono text-small text-white shadow-md">
                Mockup slot
              </div>
            </Reveal>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-h3 font-semibold">Spotlight (M8)</h3>
            <p className="max-w-[68ch] text-small text-slate-500">
              Cursor-following radial light on interactive tiles only, with a
              fine pointer and no reduced-motion preference.
            </p>
            <Spotlight className="p-6">
              <p className="text-body font-medium text-ink-900">
                Interactive tile
              </p>
              <p className="mt-1 text-small text-slate-500">
                Move the pointer across this panel.
              </p>
            </Spotlight>
          </div>
        </div>
      </Container>
    </Section>
  );
}
