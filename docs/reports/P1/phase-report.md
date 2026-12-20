# Phase report: P1 (design system and shell)

- **Branch / PR:** `feat/P1-design-system` (branched from `feat/P0-bootstrap`, because P0 is still open). Not yet pushed; no PR yet.
- **Approved by / date:** Owner in chat (`APPROVED P1`), 2026-12-20.
- **Preview URL:** Pending push and Vercel preview deploy (no preview URL yet).

## Built
- `web/src/styles/tokens.css` with the doc 04 colour, type, radius, elevation, motion and layout tokens, tone scopes (`light`, `mist`, `dark`), and extra gradient/mesh/glint/spotlight/error-ring variables so no raw colour or shadow sits in a component. `web/src/app/globals.css` now only consumes tokens.
- Geist and Geist Mono via `next/font`; root layout sets `lang="en-IN"`, wraps the app in `MotionProvider` (`MotionConfig reducedMotion="user"`), and renders the skip link, header and footer.
- UI primitives: `Button` (primary, secondary, link; light/dark; sizes; loading; disabled), `StatusPill` (live with the 6 px green dot, coming soon), `Card`, `Input`, `Field`, `Accordion`, `Tabs`, `Container`, `Section` with `data-tone`, `Prose`.
- Layout shell: `Header` (transparent over dark hero, blurred ink bar after 8 px scroll via IntersectionObserver; Solutions menu with M5 panel, highlight slide, arrow keys, Escape and outside click), `MobileNav` (44 px targets, dialog, Escape, scroll lock), `Footer` (ink-950, bay-grid fade, product status line, contact, parent-company line), `SkipLink`, `AnnouncementBar` (built, shown in `/_design` only, disabled in the shell).
- Typed defaults in `web/src/components/layout/defaults.ts` using the doc 01 site map and one-liners; same props will be fed from `siteSettings` in P2.
- Custom icon set: 20 stroke icons on a 24 px grid in `web/src/components/icons/` (ParkingBay, Qr, Rupee, Clock, Car, Scooter, MapPin, ZoneGrid, ChartUp, ShieldCheck, Phone, Building, Users, TicketSlash, ArrowUpRight, Check, Plus, Minus, Menu, Close) plus `IconBase`.
- Motion helpers: `web/src/lib/motion/{easings,springs,variants}.ts`, `MotionProvider`, `Reveal` (restricted use documented), `Spotlight` (fine pointer only, disabled for reduced motion), `BayGrid` (seeded, optional CSS loop), `MeshBackground`; `PlaceholderImage` with planned dimensions in data attributes.
- Coded mockups: `PhoneFrame`, `BrowserFrame` (URL omitted), `YPartnerLiveMock` (shipped features only, labelled Sample data), `YAdminZonesMock` and `YParkSearchMock` (labelled Preview. Sample data.).
- `/_design` living style guide under `web/src/app/%5Fdesign/`: foundations (colour, type, radius, elevation, tones), computed contrast table, buttons/links (light and dark, states), status pills, cards/inputs/fields, accordion, tabs, prose, live header demos (light, dark, announcement bar), footer, mockups, frames, bay grid, mesh, placeholder image, reveal and spotlight. Dev/preview only: returns 404 when `VERCEL_ENV=production` and sets `noindex` metadata. The shell's menus are loaded on first open, keeping Motion out of the initial JS for every page.
- Tests: `web/tests/unit/design-system.test.ts` (contrast pairs, easing mirror, spring values, repo checks already in P0) and `web/tests/e2e/nav.spec.ts` (Solutions menu keyboard flow, mobile sheet open/Escape, skip link focus).

## Evidence
- Screenshots 375 px and 1280 px: `docs/reports/P1/design-375.png`, `docs/reports/P1/design-1280.png` (full-page `/_design`, production build served locally).
- Lighthouse mobile on `/_design` (local Lighthouse 13.9.1, Chromium headless, production build): Performance **100**, Accessibility **100**, Best Practices **100**, SEO **60**. LCP 0.9 s, CLS 0, TBT 10 ms. Desktop: 100 / 100 / 100 / 60, LCP 0.2 s, CLS 0.
  - The SEO score is 60 only because `/_design` is intentionally blocked from indexing (`noindex` meta and preview `X-Robots-Tag`); the only failing SEO audit is `is-crawlable`. No indexable route is affected.
- Home route first-load JS (gzipped, measured from network responses on `/` in the production build): **146.8 KB**, under the 170 KB target. Menus load on first open, so Motion's menu code is not part of first load.
- Contrast table (computed from `tokens.css` at build time, verified in the rendered page): ink-900 on canvas 18.69:1; brand-600 on canvas 5.25:1; brand-600 on mist 4.94:1; brand-300 on ink-900 7.55:1; slate-500 on canvas 5.93:1; slate-300 on ink-900 8.69:1; soon-fg on soon-bg 7.07:1; error-fg on error-bg 6.05:1; canvas on ink-900 18.69:1. slate-400 on canvas is 3.08:1 and is recorded as placeholder/disabled text only, never body text.
- axe (@axe-core/playwright, WCAG 2.0/2.1/2.2 A+AA): **0 violations** on `/_design` and `/` at 375 px and 1280 px.
- Checked with reduced motion: **yes**. Under `prefers-reduced-motion: reduce`, the live-dot pulse and button sheen report `animation-name: none`, transitions collapse to 0.01 ms via CSS, `MotionConfig reducedMotion="user"` disables Motion transforms, and the Solutions menu still opens and closes cleanly.
- Keyboard: Playwright e2e **5 passed, 3 skipped** (the skipped cases are the project-specific tests in the opposite device project); header Solutions opens with ArrowDown, moves focus with ArrowUp/ArrowDown, closes on Escape and returns focus; mobile sheet opens from the menu button and closes on Escape; skip link is the first Tab stop. No manual screen-reader session was run in P1.
- JavaScript disabled: `/_design` still renders all text content (7,923 characters of readable content including foundations and footer); interactive menus and accordion/tabs naturally need JS.
- Production guard: a `VERCEL_ENV=production` build returns **404** for `/_design` and **200** for `/`.
- Repo checks: `npm run lint`, `typecheck`, `test` (8 tests), `check` (placeholders, tokens, images, claims), `build` and local `playwright test` all pass. No console errors on `/_design` at either width.
- Locally installed for verification: Playwright Chromium headless shell and Lighthouse. Playwright browsers are not committed and were installed in the local cache only.

## Registers touched
- Claims register: no changes (sample figures live only inside coded mockups and are labelled Sample data / Preview. Sample data.).
- Image register: no changes (no image files added; `PlaceholderImage` is used only in `/_design`).
- Decisions: D-17 version log updated with `motion@15.0.3`, `clsx@2.1.1`, `tailwind-merge@3.7.3`. Change log updated. `AGENTS.md` section 10 current state updated.

## Not done or deviations
- `tokens.css` contains more variables than the doc 04 snippet: gradient stops, mesh colours, glint/sheen, spotlight, glass, live pulse, error ring. The owner rule "tokens only in `tokens.css`" required these to live there instead of in `globals.css` or components; no doc 04 token value was changed.
- `Brand blue` is still the placeholder `#1f5bff` and the wordmark is text until D-06 is answered.
- The style guide's tone-strip demo nests `mist` inside a `dark` section. Because doc 04's mist scope overrides only `--bg`, the demo sets light ink text explicitly on that nested card; top-level mist sections keep the inherited light text. No change to the doc 04 tone rules.
- `/_design` is visible when `VERCEL_ENV` is unset (local and non-Vercel hosts); on Vercel preview it is visible, on Vercel production it returns 404.
- Announcement bar renders only in the style guide demo; the shell leaves it disabled until P2 wires `siteSettings`.
- The phase report template asks for a Preview URL; none exists yet because the branch has not been pushed.
- Could only be verified on a Vercel preview / real CI (not locally): the preview deployment itself, preview `X-Robots-Tag: noindex` header from `next.config.ts`, the Vercel production 404 behaviour, and CI status on a PR. Local equivalents were checked: production-mode 404 was verified with `VERCEL_ENV=production`; preview header logic is unchanged from P0.

## Questions for the Owner (with my recommended answer)
1. **Push `feat/P1-design-system` and open the PR (and first merge P0)?** Recommended: push the branch as-is, offer a PR against `feat/P0-bootstrap` or rebase onto `main` once P0 is merged, then verify the Vercel preview.
2. **D-06 logo files and exact brand blue?** Recommended: supply both before P3; the placeholder blue and text wordmark stay until then.
3. **Are the coded mockup sample figures (₹12,600 collection, zone occupancy/revenue, lot prices) suitable placeholders for P3, or should they be neutralised to dashes?** Recommended: keep them as clearly labelled Sample data for layout realism, but replace with real product screenshots when supplied.

## Self-critique (required for visual phases)
- One thing I removed to keep it restrained: the extra "Pricing, ratings and statistics are published only with a recorded source." microcopy line in the footer and the duplicate SkipLink demo in the style guide. The footer now ends on the parent-company line, and the skip link exists only once as the real shell element.
- One place where it still looks generic and what I would try next: the header's Solutions trigger still uses a text caret `▾` instead of a drawn chevron, and the desktop dropdown rows rely on a flat mist highlight. I would add a proper chevron icon (rotating on open) and a subtle bay-grid thumbnail treatment tied to the product status, once the real brand assets (D-06) and owner-approved product screenshots arrive; the mockups themselves are intentionally neutral until then.
