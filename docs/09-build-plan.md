# 09. Build plan (v0.1)

Each phase is approved by the Owner replying `APPROVED P#`. Phases are sequential unless stated. Every phase ends with a phase report (`templates/phase-report.md`). Preview URL required from P1 onward.

## P0. Bootstrap
**Owner tasks first:** create the GitHub repository; create a Vercel team (Pro) and connect the repo; create a Sanity project and two datasets (`development`, `production`); confirm sender domain for email, Turnstile keys, Neon database (or chosen Postgres), Upstash Redis. Add env vars in Vercel. (Agent never handles secrets.)
**Agent tasks:**
- Initialise Next.js (App Router, TypeScript strict, `src/` layout, ESLint) and Tailwind v4. Set up Prettier, Vitest, Playwright skeleton, `.nvmrc`, scripts from `AGENTS.md` section 6.
- Copy this documentation pack into place. Remove any WordPress leftovers (`10-migration-from-wordpress.md`).
- Implement `scripts/check-*.mjs` and wire `npm run check`.
- Record exact package versions in `decisions.md` (D-17). Commit the lockfile.
- Make CI green with an empty home page that says nothing but the brand name (placeholder text check must not flag it).
**Accept:** `npm run lint typecheck test check build` pass; CI green on a PR; Vercel preview deploys; `main` protected.

## P1. Design system and shell
- `tokens.css` exactly as doc 04. `next/font` Geist and Geist Mono.
- UI primitives: Button, StatusPill, Card, Input and Field, Accordion, Tabs, Container, Section (with `data-tone`), Prose.
- Layout: Header (with Solutions mega panel, M4, M5), MobileNav, Footer, skip link, announcement bar.
- Custom icon set. `BayGrid`, `MeshBackground`, `PlaceholderImage`, `Reveal`, `Spotlight`.
- Coded mockups: `PhoneFrame`, `BrowserFrame`, `YPartnerLiveMock`, `YAdminZonesMock`, `YParkSearchMock`.
- `/_design` living style guide (dev and preview only) showing every component and state, light and dark tones.
**Accept:** style guide complete; keyboard test of header menu and mobile nav; contrast table verified; reduced motion verified; Lighthouse 95+ on the style guide; self-critique in report.

## P2. Sanity
- Schemas per doc 06, desk structure with singletons, validation rules, presentation tool, draft mode routes, webhook revalidation route with signature check.
- Typegen and typed queries. `urlFor` helper. Seed script for the `development` dataset with draft copy from doc 07.
- Owner creates the webhook and editor accounts in Sanity.
**Accept:** an edit in Studio appears on the preview within seconds; draft preview works; singleton rules enforced; `claimsReviewed` blocks publishing a post; product status switch changes pills and CTAs.

## P3. Home page
Sections per doc 07 with M1 to M3, M6 to M8, M11, M12. Use placeholders for images until the Owner sends them.
**Accept:** matches doc 04 and 05; hero LCP under 2.5 s on mobile profile; CLS under 0.1; first-load JS under the budget or explained; works with JavaScript disabled (content readable); reduced motion; 375 and 1280 screenshots.

## P4. Product pages and How it works
Owners, Cities, Drivers, How it works. Reuse sections, vary layouts per doc 04. Status-aware CTAs. FAQ from `faq`. Journey full-page version (M7).
**Accept:** each page passes axe with zero serious violations; pills and CTAs driven by `productStatus`; no pending claim appears.

## P5. Blog
Index with featured post, category filter, post page (Portable Text renderers, ToC, reading progress M14, related posts, sources, author), category pages, RSS, `Article` JSON-LD, default cover system. Three draft posts loaded as drafts from the P1 topic list for layout testing only.
**Accept:** long post reads comfortably at 375 px; code and table blocks scroll inside their container; Lighthouse 95+; no draft visible in production.

## P6. Forms and lead capture
`/api/lead`, Zod schemas, Turnstile, rate limit, honeypot, database insert, Resend email and auto-reply, M10 states, analytics events. Contact page and CTA band forms. Test inbox on Preview.
**Accept:** end-to-end test passes; invalid input shows specific errors and keeps input; database row created; email received; no personal data in logs; rate limit works; consent stored.

## P7. SEO, legal and system pages
Metadata for every route, `sitemap.ts`, `robots.ts`, OG image generator, JSON-LD set, 404 and error pages, About and Contact, legal page templates (text from lawyer), redirects from legacy URLs, `noindex` rules for preview and Studio.
**Accept:** Rich Results test passes for `Organization`, `Article`, `FAQPage` where used; redirects verified; sitemap lists only indexable pages; all internal links resolve.

## P8. QA and launch
Playwright end-to-end for every route, axe on every route, Lighthouse CI budgets in CI, cross-browser check (Chrome, Safari iOS, Firefox, Samsung Internet), real mid-range Android test, 4x CPU throttle profile, security headers check, CSP moved from report-only to enforce, DNS cutover plan, rollback rehearsal, Search Console, monitoring.
**Accept:** release checklist in doc 03 section 5 all ticked.

## After launch (not in scope until approved)
Hindi and Bengali versions, driver app deep links, store badges and smart app banners, case studies (only with real, approved customers), pricing page, public changelog, consent banner if marketing pixels are added.

## Suggested order for the Owner
Send in this order so the agent is never blocked: (1) accounts and keys (P0), (2) logo files and exact blue (D-06), (3) real YPartner screenshots, (4) images from doc 08 in priority order IMG-01, 03, 10, 04, 06, 02, 08, (5) approval of draft copy and claims, (6) lawyer text for legal pages.
