import type { ReactNode } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Prose } from "@/components/ui/Prose";
import { Section } from "@/components/ui/Section";
import { StatusPill } from "@/components/ui/StatusPill";
import { Tabs } from "@/components/ui/Tabs";

const ACCORDION_ITEMS = [
  {
    id: "one",
    title: "Sample question one",
    content:
      "Panel content sits here. Real FAQ copy arrives from Sanity in P2.",
  },
  {
    id: "two",
    title: "Sample question two",
    content: "Only one panel stays open at a time by default.",
  },
  {
    id: "three",
    title: "Sample question three",
    content:
      "Height animates in 240 ms and becomes instant under reduced motion.",
  },
];

const TAB_ITEMS = [
  {
    id: "owners",
    label: "Owners",
    content: (
      <p className="text-body">YPartner: run your lot from your phone.</p>
    ),
  },
  {
    id: "cities",
    label: "Cities",
    content: <p className="text-body">YAdmin: every zone. One dashboard.</p>,
  },
  {
    id: "drivers",
    label: "Drivers",
    content: <p className="text-body">YPark app: know before you go.</p>,
  },
];

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-small font-medium text-(--fg-muted)">{title}</h3>
      {children}
    </div>
  );
}

export function ComponentsSection() {
  return (
    <>
      <Section tone="light" id="buttons">
        <Container className="flex flex-col gap-8">
          <h2 className="text-h2 font-semibold">Buttons and links</h2>
          <p className="max-w-[68ch] text-small text-slate-500">
            Hover, focus-visible and active states are live: point, tab and
            press. Focus rings are 2 px brand-500 with a 2 px offset. Radius is
            10 px (sm).
          </p>
          <div className="grid gap-8 md:grid-cols-2">
            <Group title="On light">
              <div className="flex flex-wrap items-center gap-3">
                <Button>Get YPartner</Button>
                <Button variant="secondary">Talk to us</Button>
                <Button variant="link">Read the blog</Button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="lg">Join the waitlist</Button>
                <Button disabled>Send message</Button>
                <Button loading>Send message</Button>
              </div>
            </Group>
            <div
              data-tone="dark"
              className="flex flex-col gap-4 rounded-lg bg-ink-900 p-6 text-white"
            >
              <Group title="On dark">
                <div className="flex flex-wrap items-center gap-3">
                  <Button onDark>Get YPartner</Button>
                  <Button onDark variant="secondary">
                    Talk to us
                  </Button>
                  <Button onDark variant="link">
                    Read the blog
                  </Button>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Button onDark size="lg">
                    Join the waitlist
                  </Button>
                  <Button onDark disabled>
                    Send message
                  </Button>
                  <Button onDark loading>
                    Send message
                  </Button>
                </div>
              </Group>
            </div>
          </div>
          <Group title="Text link underline">
            <p className="text-body">
              Learn more about{" "}
              <a
                href="/parking-owners/"
                className="link-underline text-brand-600"
              >
                YPartner
              </a>
              . Underline grows from the left on hover and focus.
            </p>
          </Group>
        </Container>
      </Section>

      <Section tone="mist" id="status-pills">
        <Container className="flex flex-col gap-8">
          <h2 className="text-h2 font-semibold">Status pills</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <Group title="On light">
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-2 text-body font-medium text-ink-900">
                  YPartner <StatusPill status="live" />
                </span>
                <span className="flex items-center gap-2 text-body font-medium text-ink-900">
                  YAdmin <StatusPill status="coming-soon" />
                </span>
                <span className="flex items-center gap-2 text-body font-medium text-ink-900">
                  YPark app <StatusPill status="coming-soon" />
                </span>
              </div>
            </Group>
            <div data-tone="dark" className="rounded-lg bg-ink-900 p-6">
              <Group title="On dark">
                <div className="flex flex-wrap items-center gap-4 text-white">
                  <span className="flex items-center gap-2 text-body font-medium">
                    YPartner <StatusPill status="live" onDark />
                  </span>
                  <span className="flex items-center gap-2 text-body font-medium">
                    YAdmin <StatusPill status="coming-soon" onDark />
                  </span>
                </div>
              </Group>
            </div>
          </div>
          <p className="text-small text-slate-500">
            Green is only the 6 px dot inside the live pill. The product name is
            always a separate element. Status comes from siteSettings in P2.
          </p>
        </Container>
      </Section>

      <Section tone="light" id="cards-inputs">
        <Container className="flex flex-col gap-10">
          <h2 className="text-h2 font-semibold">Cards, inputs and fields</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="flex flex-col gap-4">
              <Group title="Card (md, small hierarchy)">
                <Card>
                  <p className="text-body font-medium">Small card</p>
                  <p className="mt-1 text-small text-(--fg-muted)">
                    Uses radius md and the tone surface token.
                  </p>
                </Card>
              </Group>
              <Group title="Card (large hierarchy)">
                <Card size="lg">
                  <p className="text-h3 font-semibold">Large card</p>
                  <p className="mt-2 text-small text-(--fg-muted)">
                    A page uses at most two card styles, with different radii by
                    hierarchy.
                  </p>
                </Card>
              </Group>
              <Group title="Card (interactive, holds a link)">
                <Card interactive>
                  <a
                    href="/parking-owners/"
                    className="link-underline text-body font-medium text-(--link)"
                  >
                    Read the YPartner page
                  </a>
                  <p className="mt-1 text-small text-(--fg-muted)">
                    Hover or focus inside to see the raised ring.
                  </p>
                </Card>
              </Group>
            </div>
            <div className="flex flex-col gap-5">
              <Field
                id="demo-name"
                label="Your name"
                hint="As it should appear on replies."
              >
                <Input id="demo-name" placeholder="Enter your name" />
              </Field>
              <Field
                id="demo-email"
                label="Work email"
                required
                error="Enter an email address like name@company.com."
              >
                <Input
                  id="demo-email"
                  type="email"
                  invalid
                  defaultValue="not-an-email"
                />
              </Field>
              <Field
                id="demo-org"
                label="Organisation"
                hint="Disabled state shown below."
              >
                <Input
                  id="demo-org"
                  disabled
                  defaultValue="Sample organisation"
                />
              </Field>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="mist" id="accordion-tabs">
        <Container className="grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="text-h2 font-semibold">Accordion</h2>
            <Accordion items={ACCORDION_ITEMS} defaultOpenId="one" />
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-h2 font-semibold">Tabs</h2>
            <Tabs items={TAB_ITEMS} label="Sample audience" />
          </div>
        </Container>
      </Section>

      <Section tone="light" id="prose">
        <Container className="flex flex-col gap-6">
          <h2 className="text-h2 font-semibold">Prose</h2>
          <Prose>
            <p>
              YPartner is live on the Google Play Store. Owners and operators
              can run their lot from a phone.
            </p>
            <h3>Headings inside prose</h3>
            <p>
              Body text stays at 17 px with a 1.6 line height, capped at 68
              characters per line. Links use the tone&apos;s link colour.
            </p>
            <ul>
              <li>Sentence case for every heading and label.</li>
              <li>One colour per headline, no accented words.</li>
            </ul>
          </Prose>
        </Container>
      </Section>

      <Section tone="dark" id="components-dark">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <h2 className="text-h2 font-semibold">Components on dark</h2>
            <p className="max-w-[68ch] text-small text-(--fg-muted)">
              Every surface primitive reads its colours and rings from the tone
              scope, so the same components work on ink-900 without overrides.
              Errors keep error-fg on error-bg so contrast holds on dark.
            </p>
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            <div className="flex flex-col gap-5">
              <Group title="Card (large hierarchy)">
                <Card size="lg">
                  <p className="text-h3 font-semibold">Large card</p>
                  <p className="mt-2 text-small text-(--fg-muted)">
                    Ink-800 surface with the dark hairline ring.
                  </p>
                </Card>
              </Group>
              <Field
                id="demo-dark-name"
                label="Your name"
                hint="As it should appear on replies."
              >
                <Input id="demo-dark-name" placeholder="Enter your name" />
              </Field>
              <Field
                id="demo-dark-email"
                label="Work email"
                required
                error="Enter an email address like name@company.com."
              >
                <Input
                  id="demo-dark-email"
                  type="email"
                  invalid
                  defaultValue="not-an-email"
                />
              </Field>
              <Field id="demo-dark-org" label="Organisation">
                <Input
                  id="demo-dark-org"
                  disabled
                  defaultValue="Sample organisation"
                />
              </Field>
            </div>
            <div className="flex flex-col gap-5">
              <Group title="Prose">
                <Prose>
                  <p>
                    YPartner is live on the Google Play Store. Owners and
                    operators run their lot from a phone.
                  </p>
                  <p>
                    Links on dark use brand-300; see{" "}
                    <a href="/blog/">the blog</a> for updates.
                  </p>
                </Prose>
              </Group>
              <Group title="Card (interactive, holds a link)">
                <Card interactive>
                  <a
                    href="/parking-owners/"
                    className="link-underline text-body font-medium text-(--link)"
                  >
                    Read the YPartner page
                  </a>
                  <p className="mt-1 text-small text-(--fg-muted)">
                    Hover or focus inside to see the raised ring.
                  </p>
                </Card>
              </Group>
            </div>
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            <div className="flex flex-col gap-4">
              <h3 className="text-h3 font-semibold">Accordion</h3>
              <Accordion items={ACCORDION_ITEMS} defaultOpenId="one" />
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-h3 font-semibold">Tabs</h3>
              <Tabs items={TAB_ITEMS} label="Sample audience on dark" />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
