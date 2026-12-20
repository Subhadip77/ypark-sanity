# 03. Repository structure and CI/CD (v0.1)

## 1. Folder structure (target after P0 to P2)

**Monorepo layout note (P0, decision D-18).** The repo has two independent npm packages with their own `package.json`, lockfile and `node_modules`: `web/` (the Next.js site) and `studio/` (the Sanity Studio, deployed separately with `sanity deploy`, not embedded at `/studio`). There are no npm workspaces; the root `package.json` only delegates scripts with `npm --prefix web` / `npm --prefix studio`. Root files are `package.json`, `.nvmrc` (Node 24), docs, `scripts/`, `.github/`, `.claude/`, and `.env.example`, which points to `web/.env.example` and `studio/.env.example`. In the tree below, the `src/`, `public/`, `tests/`, `next.config.ts`, `tsconfig.json` lines belong to `web/`, the `sanity*.ts` and `src/sanity/` lines belong to `studio/` (as `schemaTypes/`), and the `scripts/` directory stays at the root. Env vars for the web app live in `web/.env.local`; Studio vars use the `SANITY_STUDIO_` prefix in `studio/.env.local`.

```
ypark-website/
├─ package.json  .nvmrc            root script delegation (no workspaces)
├─ AGENTS.md  CLAUDE.md  README.md  .env.example (pointer)
├─ .claude/settings.json
├─ .github/
│  ├─ workflows/ci.yml
│  ├─ pull_request_template.md
│  └─ CODEOWNERS
├─ docs/                         01 to 10, registers, templates (this folder)
├─ public/
│  ├─ images/
│  │  ├─ placeholders/           generated SVG/gradient placeholders (committed)
│  │  ├─ hero/  owners/  cities/  drivers/  how/  about/  blog/  system/   optimised finals (see doc 08)
│  ├─ favicon.ico  icon.svg  apple-touch-icon.png
│  └─ og/                        static OG fallbacks
├─ scripts/
│  ├─ check-placeholders.mjs     fails on "COPY TBD", "Lorem", "STAGING SHELL", "TODO" in src and content seeds
│  ├─ check-tokens.mjs           fails on hard-coded hex, px shadows and easings outside tokens.css
│  ├─ check-images.mjs           every file in public/images has a row in docs/image-register.md and size < budget
│  ├─ check-claims.mjs           warns when forbidden phrases appear (see claims register "never publish")
│  └─ optimise-images.mjs        sharp: raw-images/ to AVIF + WebP in public/images, widths 640/1024/1600/2400
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx              fonts, MotionConfig, Header, Footer, analytics, JSON-LD Organization
│  │  ├─ globals.css             imports tokens.css, Tailwind, base styles
│  │  ├─ page.tsx                Home
│  │  ├─ parking-owners/page.tsx
│  │  ├─ cities-and-enterprises/page.tsx
│  │  ├─ drivers/page.tsx
│  │  ├─ how-it-works/page.tsx
│  │  ├─ about/page.tsx
│  │  ├─ contact/page.tsx
│  │  ├─ blog/page.tsx  blog/[slug]/page.tsx  blog/category/[slug]/page.tsx  blog/rss.xml/route.ts
│  │  ├─ (legal)/privacy/page.tsx  terms/page.tsx  cookie-policy/page.tsx
│  │  ├─ studio/[[...tool]]/page.tsx     embedded Sanity Studio (noindex)
│  │  ├─ api/lead/route.ts
│  │  ├─ api/revalidate/route.ts
│  │  ├─ api/draft-mode/enable/route.ts  disable/route.ts
│  │  ├─ api/health/route.ts
│  │  ├─ sitemap.ts  robots.ts  not-found.tsx  error.tsx
│  │  └─ _design/page.tsx        dev-only living style guide, 404 in production, noindex
│  ├─ components/
│  │  ├─ ui/                     Button, Badge, StatusPill, Input, Field, Accordion, Tabs, Container, Section, Prose
│  │  ├─ layout/                 Header, SolutionsMenu, MobileNav, Footer, AnnouncementBar
│  │  ├─ sections/               one folder per section: Hero, AudienceTabs, JourneyScroll, CapabilityBento,
│  │  │                          BeforeAfter, FaqList, FinalCta, LatestPosts, WaitlistPanel, ...
│  │  ├─ motion/                 Reveal, WordReveal, Spotlight, Magnetic, ScrollProgress, CountUp, MeshBackground
│  │  ├─ mockups/                PhoneFrame, BrowserFrame, YPartnerLiveMock, YAdminZonesMock, YParkSearchMock, ...
│  │  ├─ icons/                  custom SVG set, one file per icon, shared base props
│  │  ├─ portable-text/          renderers for Sanity Portable Text (callout, cta, faq, table, image)
│  │  └─ forms/                  LeadForm, WaitlistForm, TurnstileField
│  ├─ lib/
│  │  ├─ sanity/                 client.ts, live.ts, queries.ts, image.ts, types helpers
│  │  ├─ seo/                    metadata.ts, jsonld.ts, og.tsx
│  │  ├─ forms/                  schema.ts (Zod), submit.ts, rate-limit.ts, email.ts, db.ts
│  │  ├─ motion/                 easings.ts, springs.ts, variants.ts (values come from tokens)
│  │  └─ utils/                  cn.ts, format.ts, dates.ts
│  ├─ sanity/
│  │  ├─ schemaTypes/            documents/, objects/, index.ts (see doc 06)
│  │  ├─ structure.ts            desk structure: singletons first
│  │  ├─ presentation.ts         preview locations
│  │  └─ env.ts
│  ├─ styles/tokens.css          the only place colours, shadows, radii, easings are defined
│  └─ types/                     sanity.types.ts (generated, committed)
├─ tests/
│  ├─ e2e/                       home.spec.ts, forms.spec.ts, nav.spec.ts, blog.spec.ts, a11y.spec.ts
│  └─ unit/
├─ sanity.config.ts  sanity.cli.ts
├─ next.config.ts  postcss.config.mjs  tsconfig.json  eslint.config.mjs  vitest.config.ts  playwright.config.ts
└─ lighthouserc.json
```
Rules:
- A component folder holds `Component.tsx`, optional `Component.client.tsx` for the interactive leaf, and `index.ts`. Server file imports the client leaf.
- Sections receive typed props from the page, which fetches from Sanity. Sections never fetch.
- Mockups contain **sample data inside the file**, each with a visible "Sample data" caption (can be visually subtle but present in the DOM).
- No file over 300 lines without a reason. Split.

## 2. Branching and review
- `main` is production. Protected: pull request required, CI green, one human review (Owner or Tech Lead), no force-push.
- Work branches: `feat/P3-home-hero`, `fix/...`, `docs/...`, `chore/...`. One phase (or named slice) per PR.
- Vercel creates a **preview deployment per PR**. That is the staging site. Preview deployments are `noindex` (Vercel default for previews; also set `X-Robots-Tag: noindex` when `VERCEL_ENV !== "production"`).
- Merge to `main` deploys to production. Rollback = promote the previous deployment in Vercel (instant) or revert the merge.
- Commit style: `P3: short description`. Squash merge.

## 3. CI (see `.github/workflows/ci.yml`)
On every PR: PR hygiene, install each package from its own lockfile (`npm ci --prefix web` and `npm ci --prefix studio`), lint, typecheck, unit tests, repo checks (`npm run check`), `npm audit` (web blocks on high; Studio advisories report only while Sanity 7.1.0 has no non-breaking fix), production build of `web/`, gitleaks secret scan. The root scripts (`npm run lint`, `typecheck`, `test`, `check`, `build`) delegate to both packages.
Added in P8 once a preview URL exists: Playwright end-to-end, axe accessibility scan on every route, Lighthouse CI with budgets from `AGENTS.md`, broken-link check.
CI never needs secrets. The build must succeed with only public env values. Pages that need Sanity data at build time use the public project ID and dataset (read-only, public dataset) so the build works in CI. `main` builds `web/` on Vercel with project root `web/`; the Studio is deployed separately.

## 4. Environments
| Env | Sanity dataset | Vercel | Notes |
|---|---|---|---|
| Local | `development` (create in P2) | `npm run dev` | Seed content here first |
| Preview | `production` (read-only usage) with draft mode for preview | PR deployments | Lead form posts to a test inbox: set `LEADS_TO_EMAIL` to a test address in Preview |
| Production | `production` | `main` | Real inbox, real Turnstile keys, analytics on |

## 5. Release checklist (P8 detail)
1. All phases merged, CI green, Lighthouse and axe pass on preview.
2. Claims register: every public claim Approved. Image register: every image logged.
3. Legal pages reviewed by a lawyer.
4. Redirect map tested (`10-migration-from-wordpress.md`).
5. DNS plan: lower TTL a day before, add domain in Vercel, switch records, verify HTTPS, verify www to apex redirect.
6. Search Console: submit sitemap. Keep the old WordPress backup for 30 days.
7. Rollback rehearsed once.
