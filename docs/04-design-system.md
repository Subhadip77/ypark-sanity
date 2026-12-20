# 04. Design system (v0.2, premium direction)

Goal: a website in the class of Stripe and Razorpay. Confident, precise, layered, quiet. It must not read as AI-generated or template-built, and it must not waste space.

## 1. Diagnosis of the current site (why it does not feel premium)
From the screenshot of the live site:
- **Saturated amber pill button** ("Get the App") on navy. Loud, toy-like. Premium fintech uses one disciplined accent.
- **Green and amber status pills** ("Live — YPartner", "Coming soon — YAdmin") look like warning labels and fight the blue. The spaced em dash pattern is a template tell.
- **Three identical white cards** with the same big radius and the same soft shadow, with the third wrapping alone below. That is the classic SaaS card kit.
- **Flat navy block** with no depth, texture or product in it. Nothing to look at.
- **Browser-default blue underlined links** ("Learn more about YPartner").
- **"[COPY TBD]"** still visible. Never ship placeholders.
- No product imagery at all. Premium sites show the product.

## 2. Direction in one paragraph
Deep ink-navy and white surfaces, **one** accent (brand blue) with a controlled blue-to-indigo-to-cyan gradient used only for light and depth, never for flat fills. Large, tightly tracked Geist type. Hairline borders instead of heavy shadows. Real product screens (coded, then real) in precise device frames. A subject-specific motif, the **bay grid** (rounded rectangles like marked parking bays), appears in the hero, dividers, loaders, 404 and blog covers. Motion is rare and purposeful. Density is higher than a typical template: every section earns its height.

## 3. Colour
Amber and green are **removed as brand colours**. Green survives only as a 6 px "live" dot. Contrast ratios below are computed against the stated background.

| Token | Hex | Use | Contrast note |
|---|---|---|---|
| `ink-950` | `#050A18` | Footer, deepest panels | |
| `ink-900` | `#0A1128` | Dark sections, main text on light | 18.7:1 with white |
| `ink-800` | `#111B3B` | Cards on dark | |
| `ink-700` | `#1B2750` | Borders and fills on dark | |
| `brand-600` | `#1F5BFF` | Primary buttons, links on light. **Placeholder until D-06** | 5.25:1 with white, 4.94:1 on `mist` |
| `brand-700` | `#1648D6` | Hover and pressed | |
| `brand-500` | `#3A70FF` | Gradients, focus rings, charts | |
| `brand-300` | `#7DA2FF` | Links and highlights on dark | 7.55:1 on `ink-900` |
| `brand-100` | `#E3ECFF` | Tinted fills on light | |
| `brand-50` | `#F2F6FF` | Subtle section tint | |
| `violet-500` | `#7C5CFF` | Gradient only | |
| `cyan-400` | `#2BD4F0` | Gradient glints only | |
| `slate-500` | `#5B6478` | Secondary text on light | 5.9:1 on white |
| `slate-300` | `#A7B1C8` | Secondary text on dark | 8.7:1 on `ink-900` |
| `canvas` | `#FFFFFF` | Default section background | |
| `mist` | `#F6F8FC` | Alternate section background | |
| `line` | `rgb(10 17 40 / 0.08)` | Hairlines on light | |
| `line-dark` | `rgb(255 255 255 / 0.10)` | Hairlines on dark | |
| `live` | `#12B76A` | 6 px dot only. Never a fill, never text | |
| `soon-bg` / `soon-fg` | `#EEF2FF` / `#4338CA` | Coming-soon pill | 7.1:1 |
| `error-bg` / `error-fg` | `#FEF3F2` / `#B42318` | Form errors | 6.0:1 |

Rules:
- Never use pure `#000`. Text on light is `ink-900`.
- Brand blue as a **flat large fill** is allowed only for buttons and tiny elements. Large areas use `ink-900` with gradient light, or white.
- Gradients are light sources (radial, soft), not decorative stripes. No rainbow, no purple-to-pink.
- `slate-400` (`#8A93A8`) is for placeholder and disabled text only (3.1:1, below AA for body text).

## 4. Tokens file (`src/styles/tokens.css`)
Tailwind v4 reads `@theme`. This is the single source of truth. Components use utilities generated from it. `check-tokens.mjs` fails the build on hard-coded hex or shadows elsewhere.

```css
@import "tailwindcss";

@theme {
  /* Colour */
  --color-ink-950: #050a18;
  --color-ink-900: #0a1128;
  --color-ink-800: #111b3b;
  --color-ink-700: #1b2750;
  --color-brand-50: #f2f6ff;
  --color-brand-100: #e3ecff;
  --color-brand-300: #7da2ff;
  --color-brand-500: #3a70ff;
  --color-brand-600: #1f5bff;   /* PLACEHOLDER until D-06 */
  --color-brand-700: #1648d6;
  --color-violet-500: #7c5cff;
  --color-cyan-400: #2bd4f0;
  --color-slate-300: #a7b1c8;
  --color-slate-400: #8a93a8;
  --color-slate-500: #5b6478;
  --color-canvas: #ffffff;
  --color-mist: #f6f8fc;
  --color-live: #12b76a;
  --color-soon-bg: #eef2ff;
  --color-soon-fg: #4338ca;
  --color-error-bg: #fef3f2;
  --color-error-fg: #b42318;

  /* Type */
  --font-sans: var(--font-geist-sans), ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, "SF Mono", Menlo, monospace;
  --text-display: clamp(2.5rem, 1.6rem + 3.6vw, 4.5rem);
  --text-h1: clamp(2.25rem, 1.5rem + 2.6vw, 3.5rem);
  --text-h2: clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem);
  --text-h3: clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem);
  --text-lead: 1.1875rem;
  --text-body: 1.0625rem;
  --text-small: 0.875rem;
  --text-micro: 0.75rem;

  /* Radius (nested radius = outer radius minus padding) */
  --radius-xs: 6px;    /* chips, tiny controls */
  --radius-sm: 10px;   /* buttons, inputs */
  --radius-md: 14px;   /* cards */
  --radius-lg: 20px;   /* feature panels, mockup frames */
  --radius-xl: 36px;   /* phone frame */

  /* Elevation: ring + layered shadow. Cards use a ring, not a heavy shadow */
  --shadow-ring: 0 0 0 1px rgb(10 17 40 / 0.08);
  --shadow-ring-dark: 0 0 0 1px rgb(255 255 255 / 0.10);
  --shadow-sm: 0 0 0 1px rgb(10 17 40 / 0.06), 0 1px 2px rgb(10 17 40 / 0.04), 0 6px 16px -8px rgb(10 17 40 / 0.10);
  --shadow-md: 0 0 0 1px rgb(10 17 40 / 0.06), 0 2px 4px rgb(10 17 40 / 0.04), 0 16px 32px -12px rgb(10 17 40 / 0.16);
  --shadow-lg: 0 0 0 1px rgb(10 17 40 / 0.06), 0 4px 8px rgb(10 17 40 / 0.04), 0 32px 64px -20px rgb(10 17 40 / 0.28);
  --shadow-brand: 0 1px 2px rgb(14 42 128 / 0.40), 0 8px 20px -6px rgb(31 91 255 / 0.50);

  /* Motion */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --duration-fast: 150ms;
  --duration-base: 240ms;
  --duration-slow: 480ms;
  --duration-hero: 900ms;

  /* Layout */
  --container: 1200px;
  --container-wide: 1320px;
  --section-y: clamp(3.5rem, 2.5rem + 3.5vw, 6rem);  /* 56px to 96px. Do not exceed */
  --header-h: 64px;
}

/* Tone scopes: a section sets data-tone and everything inside adapts */
:root, [data-tone="light"] {
  --bg: var(--color-canvas); --fg: var(--color-ink-900); --fg-muted: var(--color-slate-500);
  --hairline: rgb(10 17 40 / 0.08); --surface: var(--color-canvas); --surface-ring: var(--shadow-sm);
  --link: var(--color-brand-600);
}
[data-tone="mist"] { --bg: var(--color-mist); }
[data-tone="dark"] {
  --bg: var(--color-ink-900); --fg: #fff; --fg-muted: var(--color-slate-300);
  --hairline: rgb(255 255 255 / 0.10); --surface: var(--color-ink-800); --surface-ring: var(--shadow-ring-dark);
  --link: var(--color-brand-300);
}
```

Gradient and texture recipes (put in `globals.css` as utility classes):
```css
.mesh-hero {
  background:
    radial-gradient(60% 55% at 78% 8%,  rgb(58 112 255 / .55), transparent 62%),
    radial-gradient(45% 45% at 96% 58%, rgb(124 92 255 / .36), transparent 62%),
    radial-gradient(38% 38% at 52% -4%, rgb(43 212 240 / .18), transparent 62%),
    var(--color-ink-900);
}
.grain::after { /* 4% noise via inline SVG feTurbulence data URI, mix-blend: overlay, pointer-events: none */ }
.bay-grid-bg { /* repeating rounded-rect bays, 1px line-dark, masked with radial-gradient so it fades out */ }
```

## 5. Typography
Two families, clearly distinct roles. Both through `next/font` (self-hosted at build).
- **Geist Sans**: everything. Headings weight 600, tracking `-0.035em` (display), `-0.03em` (h1, h2), `-0.02em` (h3). Line height 1.02 to 1.1 for display and h1/h2, 1.25 for h3. Body 400, `1.0625rem` and 1.6 line height. Lead paragraph `1.1875rem`, `slate-500` or `slate-300`.
- **Geist Mono**: numerals and data inside product mockups (tabular), code in blog posts. **Not** for generic labels or eyebrows.
- Maximum line length 68 characters for body, 22 ch for display headings (use `text-wrap: balance`), `text-wrap: pretty` on paragraphs.
- Headlines are **one colour**. Do not accent a single word in a different colour or italic.
- No all-caps labels. No tracked-out eyebrows above every heading. Use an eyebrow only when it carries real information (for example the product name and status on a product page).
- Numbered markers (01, 02, 03) only for genuine sequences (the journey, the onboarding steps).

## 6. Layout and density
You said you do not want a lot of empty space and you do not want a template. Rules:
- Section vertical padding is `var(--section-y)` (56 to 96 px). Never more. Page hero may be up to 112 px top on desktop.
- Container 1200 px. Wide visual moments (mockups, bento) may break out to 1320 px.
- Spacing scale in 4 px steps: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- **Every section contains a visual or interactive element**, not only text and cards.
- Hero fits in `min(820px, 100svh)` on desktop and shows the product, not only a headline.
- Vary composition. No more than two consecutive sections with the same layout. Layout vocabulary: full-bleed dark split, tabs with product panel, sticky-scroll story, bento grid (unequal tiles), comparison timeline, FAQ two-column, CTA band with inline form.
- Alternate tones: dark hero, light, mist, dark feature, light, mist, dark CTA, ink-950 footer.
- Grid: 12 columns, 24 px gap desktop, 16 px mobile. Bento uses a 6-column sub-grid with explicit spans.
- Breakpoints: 375 (design floor), 640, 768, 1024, 1280, 1536. Test 375 and 1280 for every phase.

## 7. Components
Build in `src/components/ui`. Each has all states: default, hover, focus-visible, active, disabled, loading (where relevant).

**Button** (height 44 default, 52 large; radius `sm`; font 15/16, weight 500, tracking -0.01em)
- Primary on light: `brand-600`, inner top highlight `inset 0 1px 0 rgb(255 255 255 / .25)`, `shadow-brand`, a 1 px lighter top gradient. Hover `brand-700` and a single 600 ms light sheen sweep (once per hover). Active: 1 px down, shadow shrinks.
- Primary on dark: **white** background, `ink-900` text. (This replaces the amber button.)
- Secondary: light = white with `shadow-ring`; dark = `rgb(255 255 255 / .06)` with `shadow-ring-dark`.
- Text link: `link` colour, no default underline, underline grows from left on hover. No trailing `→` on every link. Use an arrow only to mean "goes somewhere else on the page flow", sparingly, as an inline SVG that shifts 2 px on hover.
- Focus ring: 2 px `brand-500` plus 2 px offset in the surface colour.

**StatusPill** (22 px high, radius full, 12.5 px, weight 500)
- Live: 6 px `live` dot with a slow soft pulse ring (2.4 s, once visible), text `ink-900` on white with `shadow-ring`. Label: "Live". Product name is a separate element: `YPartner` then the pill. Never "Live — YPartner".
- Coming soon: `soon-bg` and `soon-fg`, no dot. Label: "Coming soon".
- On dark: `rgb(255 255 255 / .08)` background, white 80% text.

**Card** (surface panel)
- Radius `md` for small, `lg` for large. A page uses **at most two card styles** and gives them different radii by hierarchy. No identical-card grids of three with icon tiles.
- Light: white, `shadow-sm`. Dark: `ink-800`, `shadow-ring-dark`, 1 px top highlight gradient.
- Hover effect only when the card is a link or interactive: cursor-following radial spotlight (see motion doc).

**Input** (height 48, radius `sm`, `shadow-ring`, label above, helper text below). Focus: `brand-500` ring. Errors: `error-fg` text and icon, never colour alone. Consent checkbox is a real checkbox with a visible label.

**Header** (64 px)
- Over a dark hero: transparent, white text. After 8 px scroll: `ink-900/70` with 14 px backdrop blur and hairline. On light pages: `white/80` with blur.
- Items: wordmark, **Solutions** (opens a mega panel with the three products, each with name, status pill, one line and a small coded preview; hover highlight slides between rows), How it works, Blog, About. Right side: **Talk to us** (secondary), **Get YPartner** (primary).
- Mobile: full-height sheet, large tap targets, products listed with pills.

**Footer** (`ink-950`): wordmark, tagline, three link columns, product status line, contact, a faint bay-grid pattern fading in from the bottom. Copyright and "A product of Prothom Analytica India". Link hover colour `brand-300` (not amber).

**Accordion (FAQ)**: hairline separators, plus/minus icon rotating, height animation 240 ms, one open at a time optional. Real `<details>` semantics or ARIA disclosure.

## 8. Iconography
- Custom SVG set in `src/components/icons`. 24 px grid, 1.5 px stroke, round caps and joins, `currentColor`. No filled colour tiles behind icons. No emoji.
- Required icons: parking-bay (rounded rect with P), qr, rupee, clock, car, scooter, map-pin, zone-grid, chart-up, shield-check, phone, building, users, ticket-slash, arrow-up-right, check, plus, minus, menu, close.
- Icon size 20 in lists and 24 in tiles. Where an icon needs emphasis, give it a single `brand-600` stroke segment, not a coloured background.

## 9. Product visuals without Figma (coded mockups)
You have no Figma or app screenshots to hand over. So app screens are **built in code** with the same tokens as the website, inside precise device frames. This looks more premium than generic stock mockups and stays sharp at every size.

Components in `src/components/mockups`:
- `PhoneFrame`: aspect 9:19.5, bezel 8 px `ink-950`, outer radius `xl`, inner screen radius 28 px, dynamic-island pill, subtle edge highlight, soft glass reflection overlay (linear gradient at 8% white), `shadow-lg`.
- `BrowserFrame`: for YAdmin dashboard. 1 px ring, radius `lg`, top bar with three neutral dots (no traffic-light colours), URL pill showing "app.ypark.in" **only after Owner confirms the real URL**; until then omit the URL text.
- `YPartnerLiveMock`: sample screen showing today's collection, a ring for occupancy, and a short list of recent entries and exits. **Only features that are shipped.** Do not show visitor passes or forecasts (roadmap). Caption: "Sample data".
- `YAdminZonesMock` (preview, coming soon): zone cards with occupancy bars and revenue per zone, a simple zone-grid map made of bay-grid cells. Caption: "Preview. Sample data."
- `YParkSearchMock` (preview, coming soon): list of nearby lots with free count and hourly price, a "Book" button. Caption: "Preview. Sample data."
- Numerals use `font-mono` with `tabular-nums`. Sample figures must be plausible, round-ish and **never** presented as results or in headlines.
- **When the Owner provides real YPartner screenshots** (the app is live), replace `YPartnerLiveMock` with the real image in `PhoneFrame` and log it in the image register. Real beats coded for the live product.

## 10. The bay-grid motif (our distinctive element)
A grid of rounded rectangles in the proportion of a parking bay (roughly 5:9). Use it consistently:
- Hero: a top-down grid of bays behind the phone; bays fill with brand light one by one in a slow loop (SVG, CSS animation, not JS).
- Section dividers: a thin row of bays that fades to transparent at the edges.
- Journey section: the route line travels across bays from Search to Analyze.
- Footer, 404, blog default covers, loading state.
Keep it as lines and soft fills. No isometric 3D, no cars icons clipart.

## 11. Image treatment
- Images come from the Owner (see `08-image-prompt-library.md`). Every photographic image is graded to the palette with a CSS overlay: `linear-gradient(180deg, rgb(10 17 40 / .0), rgb(10 17 40 / .55))` plus a brand tint at 12% with `mix-blend-mode: soft-light`.
- Radius `lg`, 1 px inner ring. Never full-bleed stock-style banners with text on top. Text sits beside images or on solid/gradient panels.
- Max one hero-scale image per page. Decorative images are `aria-hidden` with empty alt.
- Until a file arrives, use `PlaceholderImage` (a bay-grid gradient panel with the planned dimensions in the DOM `data-` attribute, no visible text). CI check fails if a placeholder is rendered in a production build with `NEXT_PUBLIC_ALLOW_PLACEHOLDERS` unset.

## 12. Anti-template rules (read before building any section)
The look the Owner does **not** want is "built by AI from a template". These are the tells to avoid:
1. A fade-up animation on every section and a hover lift on every card. Motion is rare and tied to meaning (see doc 05).
2. Three or four identical rounded cards with an icon tile, a heading and two lines of text. Use bento with unequal tiles, tabs, or a sticky story instead.
3. One border radius and one soft grey shadow on everything.
4. An all-caps tracked eyebrow above every heading.
5. Accenting one word in a headline with colour or italic.
6. Big number plus small label plus gradient stat rows (also: we may not publish stats anyway).
7. Gradient blobs as pure decoration with no light logic. Gradients must look like light on a surface.
8. Emoji or generic icon-library icons in coloured circles.
9. Spaced em dashes in labels, middle-dot strings, a trailing arrow on every link.
10. Centre-aligned everything. Use left-aligned headings by default; centre only short CTA bands.
11. Stock-photo smiles, hands shaking, fake testimonial avatars.
12. Lorem ipsum or vague copy ("Streamline your workflow"). Every sentence says something specific about parking.
13. Equal vertical rhythm everywhere. Vary section heights by content.
14. Dark mode toggles, cookie-banner-first pages, chat bubbles. Not in v1.
15. Over-decoration. Before finishing a section, remove one decorative element.

## 13. Copy rules for UI text
- Sentence case, plain verbs, specific nouns. Say "your lot", "your zones", "nearby parking".
- Buttons: "Get YPartner", "Join the waitlist", "Talk to us", "Send message". Same action, same name everywhere.
- Errors say what happened and how to fix it. No apologies, no jokes.
- Empty states and 404s direct the user ("That page moved. Try the homepage or search the blog.").
- Dates: "20 Dec 2026". Currency: "₹12,600" with Indian digit grouping for lakh and crore where relevant. Phone: +91 format.

## 14. Accessibility floor
WCAG 2.2 AA: contrast, focus visible, 44 px minimum targets, labels on all fields, keyboard operation for the Solutions menu, tabs, accordion and forms, skip link, landmark regions, `lang="en-IN"`, reduced-motion support, no information by colour alone, status pills always include text.

## 15. Definition of done for any visual component
- Matches tokens only. No hard-coded colours, shadows or easings.
- Works at 375 and 1280 px. Checked with keyboard. Checked with reduced motion.
- Appears in `/_design` with all states.
- No console errors. No layout shift. Not added to the home route's JS budget carelessly.
- Self-critique written in the phase report: what was removed, what still feels generic.
