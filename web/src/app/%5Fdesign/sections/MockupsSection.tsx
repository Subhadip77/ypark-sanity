import { BayGrid } from "@/components/motion/BayGrid";
import { MeshBackground } from "@/components/motion/MeshBackground";
import { BrowserFrame } from "@/components/mockups/BrowserFrame";
import { PhoneFrame } from "@/components/mockups/PhoneFrame";
import { YAdminZonesMock } from "@/components/mockups/YAdminZonesMock";
import { YParkSearchMock } from "@/components/mockups/YParkSearchMock";
import { YPartnerLiveMock } from "@/components/mockups/YPartnerLiveMock";
import { Container } from "@/components/ui/Container";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Section } from "@/components/ui/Section";

export function MockupsSection() {
  return (
    <>
      <Section tone="light" id="mockups">
        <Container className="flex flex-col gap-8">
          <h2 className="text-h2 font-semibold">Coded mockups</h2>
          <p className="max-w-[68ch] text-small text-slate-500">
            Real product screens are built in code with the same tokens inside
            device frames. Every mockup carries a visible Sample data caption in
            the DOM. YPartner shows shipped features only; YAdmin and the YPark
            app are marked as previews for coming-soon products.
          </p>
          <div className="grid items-start gap-10 md:grid-cols-3">
            <YPartnerLiveMock />
            <div className="md:col-span-2">
              <YAdminZonesMock />
            </div>
          </div>
          <div className="grid items-start gap-10 md:grid-cols-3">
            <YParkSearchMock />
            <div className="flex flex-col gap-6 md:col-span-2">
              <div className="flex flex-col gap-2">
                <h3 className="text-h3 font-semibold">
                  PhoneFrame and BrowserFrame
                </h3>
                <div className="grid gap-6 sm:grid-cols-2">
                  <PhoneFrame label="Empty phone frame sample">
                    <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center">
                      <span className="font-mono text-micro text-slate-500">
                        9:19.5 screen
                      </span>
                      <span className="text-small font-medium text-ink-900">
                        Frame sample
                      </span>
                    </div>
                  </PhoneFrame>
                  <BrowserFrame label="Empty browser frame sample">
                    <p className="text-small font-medium text-ink-900">
                      Browser frame sample
                    </p>
                    <p className="mt-1 text-small text-slate-500">
                      The URL pill stays empty until the Owner confirms the real
                      YAdmin address.
                    </p>
                  </BrowserFrame>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="dark" id="motif">
        <MeshBackground />
        <Container className="relative grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="text-h2 font-semibold">
              Bay grid and mesh background
            </h2>
            <p className="max-w-[68ch] text-small text-slate-300">
              The bay-grid motif is a grid of rounded rectangles in the
              proportion of a parking bay. The loop fills bays with brand light
              one at a time in a slow 14 s CSS animation, with a deterministic
              seed so server and client match.
            </p>
            <div className="flex flex-wrap items-start gap-6 text-white">
              <BayGrid rows={3} cols={4} seed={7} />
              <BayGrid rows={3} cols={4} seed={7} loop />
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-h3 font-semibold">Placeholder image</h3>
            <p className="text-small text-slate-300">
              Used until an Owner image arrives. No visible text; planned
              dimensions are recorded in data attributes.
            </p>
            <PlaceholderImage
              width={1200}
              height={630}
              label="Planned hero image placeholder"
              className="max-w-md"
            />
            <PlaceholderImage width={800} height={600} className="max-w-xs" />
          </div>
        </Container>
      </Section>
    </>
  );
}
