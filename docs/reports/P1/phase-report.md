# Phase report: P1 (design system and shell)

- **Branch / PR:** `feat/P1-design-system` (branched from `feat/P0-bootstrap`, because P0 is still open). Not yet pushed; no PR yet.
- **Approved by / date:** Owner in chat (`APPROVED P1`), 2026-12-20.
- **Preview URL:** Pending push and Vercel preview deploy (no preview URL yet).

## Built
- `web/src/styles/tokens.css` with the doc 04 colour, type, radius, elevation, motion and layout tokens, tone scopes (`light`, `mist`, `dark`), and gradient/mesh/glint/spotlight/error-ring variables plus `--control-ring` (light = `shadow-ring`, dark = `shadow-ring-dark`) so no raw colour or shadow sits in a component. `web/src/app/globals.css` only consumes tokens.
- Geist and Geist Mono via `next/font`; root layout sets `lang="en-IN"`, wraps the app in `MotionProvider` (`MotionConfig reducedMotion="user"`), and renders the skip link, header and footer.
- UI primitives: `Button` (primary, secondary, link; light/dark; sizes; loading; disabled), `StatusPill` (live with the 6 px green dot, coming soon), `Card` (md/lg, tone-aware surface and ring, interactive state raises the shadow on hover/focus-within), `Input` and `Field` (tone-aware surface, text, ring, hint and label; `Field` wires `aria-describedby` and `aria-invalid` onto its control and shows the error as `error-fg` on an `error-bg` chip with the `Close` icon and `aria-live="polite"`), `Accordion`, `Tabs` (tone-aware track, indicator and labels), `Container`, `Section` with `data-tone`, `Prose`.
- Layout shell: `Header` (transparent over dark hero, blurred ink bar after 8 px scroll via IntersectionObserver; Solutions menu with M5 panel, highlight slide, arrow keys, Escape and outside click; `aria-controls` only present while the controlled menu/sheet is open; `ChevronDown` icon rotating on open), `MobileNav` (44 px targets, dialog, Escape, scroll lock, close button inside the sheet, focus trapped inside the dialog, rest of the page made `inert` while open, focus returned to the menu button on close), `Footer` (ink-950, bay-grid fade, product status line, contact, parent-company line), `SkipLink`, `AnnouncementBar` (built, shown in `/_design` only, disabled in the shell).
- Typed defaults in `web/src/components/layout/defaults.ts` using the doc 01 site map and one-liners; same props will be fed from `siteSettings` in P2.
- Custom icon set: 21 stroke icons on a 24 px grid in `web/src/components/icons/` (the 20 from doc 04 plus `ChevronDown` for the header trigger) and `IconBase`.
- Motion helpers: `web/src/lib/motion/{easings,springs,variants}.ts`, `MotionProvider`, `Reveal` (restricted use documented), `Spotlight` (fine pointer only, disabled for reduced motion), `BayGrid` (seeded, deterministic; the CSS loop only runs while the grid is intersecting the viewport and the tab is visible, via IntersectionObserver + `visibilitychange`), `MeshBackground`; `PlaceholderImage` with planned dimensions in data attributes.
- Coded mockups: `PhoneFrame`, `BrowserFrame` (URL omitted), `YPartnerLiveMock` (shipped features only, labelled Sample data), `YAdminZonesMock` and `YParkSearchMock` (labelled Preview. Sample data.).
- `/_design` living style guide under `web/src/app/%5Fdesign/`: foundations (colour, type, radius, elevation, tones), computed contrast table, buttons/links (light and dark, states), status pills, cards/inputs/fields in light and dark (including Card interactive, Input/Field default, error and disabled), accordion, tabs and prose in light and dark (`Components on dark` section), live header demos (light, dark, announcement bar), footer, mockups, frames, bay grid, mesh, placeholder image, reveal and spotlight. Dev/preview only: returns 404 when `VERCEL_ENV=production` and sets `noindex` metadata. The shell's menus are loaded on first open, keeping Motion out of the initial JS for every page.
- Tests: `web/tests/unit/design-system.test.ts` (contrast pairs, easing mirror, spring values) and `web/tests/unit/repo-checks.test.ts` (placeholder scanning, token check, claim check, image checks and the `PlaceholderImage` flag rule; 9 unit tests total). `web/tests/e2e/nav.spec.ts` (Solutions menu keyboard flow, mobile sheet open / Tab trap / Escape / focus return, skip link focus) and `home.spec.ts`.
- `scripts/check-images.mjs` now fails if a source file outside the dev/preview style guide renders `<PlaceholderImage` while `NEXT_PUBLIC_ALLOW_PLACEHOLDERS` is not `1`, alongside the existing register and size checks.

## Evidence (this session only)
- Repo checks run once each this session: `npm --prefix web run lint` **pass** (ESLint clean, Prettier clean); `npm --prefix web run typecheck` **pass**; `npm --prefix web run test` **9 passed (2 test files)**; `npm run check` **pass** (placeholders, tokens, images with placeholders blocked outside the style guide, claims); `npm --prefix web run build` **pass** (static routes `/`, `/_design`, `/_not-found`, `/icon.svg`).
- Playwright run once against a local production `next start` server (`PLAYWRIGHT_BASE_URL=http://localhost:3000 npx playwright test`): **5 passed, 3 skipped (8 total, 2.2 s)**. The 3 skipped are the device-specific cases in the opposite project (desktop-only Solutions/skip-link tests skipped on mobile project; mobile-only sheet test skipped on desktop project). This run included the updated mobile sheet test: Tab kept focus inside the dialog for 25 presses, Escape closed the sheet, and focus returned to the menu button.
- Lighthouse 13.9.1 (local, headless Chromium) on `/_design` against the local production build, mobile and desktop presets:
  - Mobile: Performance **100**, Accessibility **100**, Best Practices **100**, SEO **60**; FCP 0.9 s, LCP 0.9 s, CLS 0, TBT 10 ms.
  - Desktop: Performance **100**, Accessibility **100**, Best Practices **100**, SEO **60**; FCP 0.2 s, LCP 0.2 s, CLS 0, TBT 0 ms.
  - **What the SEO 60 is:** the SEO category score is 60 on both presets. The only failing weighted audit in that category is `is-crawlable`, because `/_design` deliberately sets `robots: { index: false, follow: false }` and the preview deployment sends `X-Robots-Tag: noindex`. It is not fixed because removing `noindex` would make the dev/preview style guide indexable; it is listed under "Not done". Every other Lighthouse category is at least 95.
  - No other weighted audit failed in Performance, Accessibility or Best Practices on either preset.
- The local production server (port 3000) was stopped after the Playwright and Lighthouse runs; no server was left running.
- Not re-run in this session: axe scans, the first-load JS measurement, manual reduced-motion / JavaScript-disabled checks, contrast-table visual verification, and the `VERCEL_ENV=production` 404 check. Their implementations were not changed by the seven fixes; the style guide's dark section is new and was covered by the Lighthouse accessibility run above (100).
- Production/CI-only items still unverified locally: Vercel preview deployment, preview `X-Robots-Tag: noindex` header from `next.config.ts`, Vercel production 404 behaviour, and CI status on a PR.

## Registers touched
- Claims register: no changes (sample figures live only inside coded mockups and are labelled Sample data / Preview. Sample data.).
- Image register: no changes (no image files added; `PlaceholderImage` is used only in `/_design`).
- Decisions: no change this session. (Earlier P1 entry: D-17 version log updated with `motion@15.0.3`, `clsx@2.1.1`, `tailwind-merge@3.7.3`.) Change log already carries the P1 row. `AGENTS.md` section 10 current state describes P1.

## Not done or deviations
- **SEO 60 on `/_design`** (category below 95): fails only `is-crawlable`, which is intentional for a dev/preview-only page with `noindex`. Not fixed.
- Not re-run this session: axe, first-load JS, reduced motion, JavaScript-disabled rendering, production 404. No numbers are claimed for them here.
- `tokens.css` contains more variables than the doc 04 snippet (`--control-ring` added this session, plus gradient stops, mesh colours, glint/sheen, spotlight, glass, live pulse, error ring). The owner rule "tokens only in `tokens.css`" required these to live there instead of in `globals.css` or components; no doc 04 token value was changed.
- One extra icon, `ChevronDown`, was added to the icon set for the header trigger (21 icons total, the 20 doc 04 icons still present).
- Brand blue is still the placeholder `#1f5bff` and the wordmark is text until D-06 is answered.
- The style guide's tone-strip demo nests `mist` inside a `dark` section. Because doc 04's mist scope overrides only `--bg`, the demo sets light ink text explicitly on that nested card; top-level mist sections keep the inherited light text.
- `/_design` is visible when `VERCEL_ENV` is unset (local and non-Vercel hosts); on Vercel preview it is visible, on Vercel production it returns 404.
- Announcement bar renders only in the style guide demo; the shell leaves it disabled until P2 wires `siteSettings`.
- The phase report template asks for a Preview URL; none exists yet because the branch has not been pushed.

## Questions for the Owner (with my recommended answer)
1. **Push `feat/P1-design-system` and open the PR (and first merge P0)?** Recommended: push the branch as-is, offer a PR against `feat/P0-bootstrap` or rebase onto `main` once P0 is merged, then verify the Vercel preview.
2. **D-06 logo files and exact brand blue?** Recommended: supply both before P3; the placeholder blue and text wordmark stay until then.
3. **Are the coded mockup sample figures (₹12,600 collection, zone occupancy/revenue, lot prices) suitable placeholders for P3, or should they be neutralised to dashes?** Recommended: keep them as clearly labelled Sample data for layout realism, but replace with real product screenshots when supplied.

## Self-critique (required for visual phases)
- What was removed to keep it restrained: the header's text caret `▾` and the mismatched `aria-haspopup` on the Solutions trigger were removed (replaced by the stroke chevron and a plain disclosure with `aria-expanded`/conditional `aria-controls`); inside the mobile sheet the duplicate bottom wordmark was removed and the sheet's top row now holds the wordmark and a single close button. In the dark style-guide section no extra decoration was added, only the existing primitives on the dark tone.
- Where it still looks generic and what I would try next: the interactive Card state only raises its shadow, and the Solutions menu thumbnail is still a flat 2-bay bay-grid chip. Once D-06 supplies the real brand blue and product screenshots, I would give the Solutions rows a small status-tinted preview and try a tighter inner highlight on interactive Cards instead of a larger drop shadow. The mobile sheet is still a plain white list; a subtle bay-grid header band would tie it to the rest of the system if the Owner approves that motif there.
