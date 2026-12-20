# 02. System architecture (v0.1)

## 1. Overview
```
                       ┌────────────────────────────────────────────┐
  Editors ───────────▶ │ Sanity Studio  (embedded at /studio)       │
                       │ content lake: pages, posts, FAQs, settings │
                       └───────┬───────────────────────▲────────────┘
                               │ publish webhook       │ GROQ (CDN, read-only)
                               ▼                       │
  Visitors ──▶ Cloudflare DNS ──▶ Vercel ──▶ Next.js App Router (RSC, ISR, tag revalidation)
                                         │       │
                                         │       ├── /api/lead ──▶ Zod ▶ Turnstile ▶ rate limit ▶ Postgres + Resend email
                                         │       ├── /api/revalidate ◀ Sanity webhook (HMAC checked)
                                         │       ├── /api/draft-mode/*  (Studio preview)
                                         │       └── sitemap.xml, robots.txt, OG images, RSS
                                         └── Vercel Analytics and Speed Insights (or chosen analytics, D-12)
```

## 2. Decisions and why
| Area | Choice | Why |
|---|---|---|
| Framework | Next.js, App Router, TypeScript strict | Server Components keep JS small; strong SEO primitives; first-class Vercel hosting |
| Styling | Tailwind CSS v4 with tokens in CSS (`@theme`) | One token file, no config drift, tiny output |
| Animation | `motion` (Motion for React, import from `motion/react`) plus CSS animations | Springs, layout animation, scroll-linked values. CSS for anything that must not depend on JS |
| CMS | Sanity (hosted content lake) with Studio in the `studio/` package, deployed standalone (`sanity deploy`, D-18) | One repo. Typed content, live preview, visual editing, generous free tier. See the monorepo note in doc 03 |
| Data fetch | `next-sanity` with `sanityFetch` and cache tags; GROQ queries typed by `sanity typegen` | Publish in Studio, page updates in seconds via webhook revalidation |
| Forms | Server route `/api/lead`, Zod, Cloudflare Turnstile, Upstash rate limit | No third-party form widget; spam control; own the data |
| Lead storage | Postgres (recommended: Neon) plus email through Resend (D-11) | Email can fail. A table cannot silently lose a lead. Do not store leads in Sanity |
| Email | Resend (D-07) from a verified `ypark.in` sender | Simple API, good deliverability |
| Hosting | Vercel **Pro** | Vercel's Hobby plan is restricted to non-commercial personal use, so a company marketing site needs Pro or Enterprise. Verify current terms at purchase time |
| DNS | Keep Cloudflare for DNS. Set Vercel records to DNS-only (grey cloud) unless a proxied setup is tested | Avoids double-CDN caching bugs |
| Images | `next/image` with Sanity image pipeline for editorial images; optimised local files in `public/images` for design images | Automatic AVIF/WebP, correct sizes, blur placeholders |
| Fonts | `next/font` (Geist and Geist Mono), self-hosted at build | No third-party font request, no layout shift |
| Testing | Vitest (unit), Playwright (end-to-end), `@axe-core/playwright` (a11y), Lighthouse CI (budgets) | Covers behaviour, accessibility and speed |
| Lint | ESLint (Next config), Prettier, TypeScript strict | Standard |

**Versions:** use the latest stable major of each package at P0 time. Run `npm view <pkg> version`, install, and record the exact versions in `decisions.md`. Do not rely on memory for APIs; read the installed package docs. Commit the lockfile.

## 3. Rendering strategy
- Marketing pages: statically generated, revalidated on demand by tag (`page:home`, `post:<slug>`, `settings`). No time-based revalidation needed.
- Blog index and category pages: static with tags `posts`, `category:<slug>`.
- `/api/*`: dynamic, `noindex`. The Studio lives in the separate `studio/` package (D-18), protected by Sanity login; preview deployments send `X-Robots-Tag: noindex` (set in `web/next.config.ts`).
- Draft mode (preview in Studio): enabled by `/api/draft-mode/enable` using Sanity's presentation tool. Draft fetches use the viewer token and bypass cache.
- Sitemap and robots generated in code from Sanity content. Studio and API excluded.

## 4. Data flow for a form submission
1. Browser posts JSON to `/api/lead` with `kind` (`contact`, `owner-interest`, `waitlist-yadmin`, `waitlist-ypark-app`), fields, consent flag and Turnstile token.
2. Server validates with Zod, verifies Turnstile, rate-limits by IP hash, rejects honeypot hits silently.
3. Inserts a row into `leads` (see schema below), then sends an internal notification email and a short auto-reply.
4. Returns `{ ok: true }`. The UI morphs the button into a success state. On failure shows a specific, human error and keeps the user's input.
5. No personal data in logs. IP stored only as a salted hash for abuse control, and deleted after 30 days.

`leads` table (minimum): `id uuid`, `created_at`, `kind`, `name`, `email`, `phone null`, `organisation null`, `city null`, `role null`, `message null`, `consent_at`, `source_path`, `utm jsonb`, `ip_hash`, `status` (`new`, `contacted`, `closed`).

## 5. Security
- Secrets only in Vercel and `.env.local`. `.env.example` has names only.
- Security headers in `next.config.ts`: Content-Security-Policy (start in report-only, then enforce), `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (deny camera, microphone, geolocation).
- Studio protected by Sanity login. Only invited editors. Viewer token never exposed to the browser.
- Webhook endpoint verifies Sanity's signature with `SANITY_REVALIDATE_SECRET`.
- Dependabot or Renovate on; `npm audit` in CI as a warning, high severity blocks.
- Privacy: India's DPDP Act applies to personal data collected by forms. Every form has a plain-language consent line linking to the privacy policy. Legal text must be reviewed by a lawyer before launch (`decisions.md` D-14). The agent drafts structure only, never legal wording as final.

## 6. Performance architecture
- Server Components everywhere except interactive leaves. Motion code lives only in client leaves in `src/components/motion` and section-level client wrappers.
- Load heavy visuals (hero mesh, journey scroll) with `next/dynamic` where it does not hurt LCP.
- The hero headline is plain server-rendered text with a CSS-only entrance. It is the LCP element and must not depend on hydration.
- Images: explicit `width` and `height`, `priority` only on the single hero image, `sizes` always set.
- Budgets are in `AGENTS.md` section 7. Home route first-load JS target: under 170 KB gzipped. Measure and record in the phase report; if exceeded, say what pushed it over.

## 7. Observability
- Vercel Analytics and Speed Insights by default (cookieless). If GA4 or Meta pixel is requested later, it needs a consent banner and a decision entry (D-12).
- Track these events only: `cta_click` (with `cta_id`), `lead_submit` (with `kind`), `play_store_click`, `waitlist_submit`, `blog_read_75`. No personal data in events.
- Uptime monitor on `/` and `/api/health` (free tier of any monitor).
- Error reporting: Vercel logs initially. Add Sentry only after a decision entry.

## 8. Allowed dependencies (anything else needs asking first)
`next`, `react`, `react-dom`, `typescript`, `tailwindcss` (+ `@tailwindcss/postcss`), `motion`, `next-sanity`, `sanity`, `@sanity/image-url`, `@sanity/vision`, `@portabletext/react`, `zod`, `resend`, `@neondatabase/serverless` (or chosen Postgres client), `@upstash/ratelimit`, `@upstash/redis`, `@vercel/analytics`, `@vercel/speed-insights`, `clsx`, `tailwind-merge`, `sharp` (dev, image optimisation script), `eslint`, `eslint-config-next`, `prettier`, `prettier-plugin-tailwindcss`, `vitest`, `@playwright/test`, `@axe-core/playwright`, `@lhci/cli`.
Icons: draw a small custom SVG set (see design system). Do not add an icon library.

## 9. Out of scope (v1)
Multiple languages, user accounts, pricing pages, payments on the website, live chat widget, public API docs, a customer login. Revisit after launch.
