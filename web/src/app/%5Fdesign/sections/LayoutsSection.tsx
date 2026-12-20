import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function LayoutsSection() {
  return (
    <>
      <Section tone="light" id="header">
        <Container className="flex flex-col gap-6">
          <h2 className="text-h2 font-semibold">
            Header, announcement bar and skip link
          </h2>
          <p className="max-w-[68ch] text-small text-slate-500">
            The header is interactive here: use Solutions with mouse or
            keyboard, arrow keys, Escape and outside click. On narrow screens
            the menu button opens the full-height mobile sheet. On light pages
            the bar is white/80 with blur; the dark demo below starts
            transparent and shows the blurred ink-900 bar after 8 px of scroll.
          </p>
          <div className="relative isolate overflow-hidden rounded-lg border border-(--hairline) bg-mist">
            <AnnouncementBar
              enabled
              text="YPartner is live on the Google Play Store"
              href="/parking-owners/"
            />
            <Header idPrefix="demo-light-" />
            <div className="px-6 py-12 text-small text-slate-500">
              Light page content area.
            </div>
          </div>
          <div
            data-tone="dark"
            className="relative isolate overflow-hidden rounded-lg bg-ink-900"
          >
            <Header overDark idPrefix="demo-dark-" />
            <div className="px-6 py-12 text-small text-slate-300">
              Dark hero content area.
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-h3 font-semibold">Skip link</h3>
            <p className="text-small text-slate-500">
              The skip link is the first focusable element on every page; press
              Tab from the address bar on this page to see it.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="mist" id="footer">
        <Container className="flex flex-col gap-6">
          <h2 className="text-h2 font-semibold">Footer</h2>
          <p className="max-w-[68ch] text-small text-slate-500">
            Ink-950 surface, three link columns, product status line, contact,
            and a faint bay-grid pattern fading in from the bottom. The
            announcement bar stays disabled in the shell until Sanity supplies
            content in P2.
          </p>
        </Container>
      </Section>
      <Footer />
    </>
  );
}
