# AGENTS.md: instructions for AI agents and developers

Read this file fully before doing anything. Then read `docs/README.md` and the documents it points to for the phase you are working on. If this file and a document in `docs/` disagree, **`docs/01-master-brief.md` wins**.

## 1. Project in one paragraph
Website for **YPark**, a digital parking platform with three apps: **YPartner** (for parking owners and operators), **YAdmin** (for cities and enterprises with many zones) and the **YPark app** (for drivers). YPark is a product of **Prothom Analytica India** (Prothom AI), which appears only in the footer, About page and legal pages. Home headline: **One platform. Every parking journey.**

Stack: **Next.js (App Router) + TypeScript + Tailwind CSS + Motion + Sanity**, hosted on Vercel. There is no WordPress anywhere in this project. If you see WordPress, PHP, `theme.json`, block markup, Yoast, ACF or `wp-*` in any file, it is a leftover: flag it, do not build on it.

Goals: a **premium look and feel in the class of Stripe and Razorpay**, fast, SEO-friendly, strong lead capture, and content the owner can edit in Sanity without code. It must **not** look AI-generated or template-based (see `docs/04-design-system.md`, section "Anti-template rules").

## 2. Working agreement (phase gate)
Work happens in phases (`docs/09-build-plan.md`, P0 to P8). The Owner approves a phase by replying `APPROVED P#`. After that you work through the whole phase without asking again for each file.

1. **Start** by restating the phase, its scope and its acceptance criteria. If the phase is not approved, write a short plan only. Do not edit files.
2. **Work** on a branch `feat/P#-short-name`. One phase (or a clearly named slice of it) per pull request.
3. **Stop and ask** if you need something outside the phase: a new dependency not listed in `docs/02-architecture.md`, a new claim, a new image, a design change, a secret. Write the question and your recommended answer, then continue with other work.
4. **Report** at the end of every phase using `docs/templates/phase-report.md`: what was built, screenshots (375 px and 1280 px), Lighthouse numbers, open questions. A human reviews and merges. You never approve or merge your own work.
5. **Record**: update `docs/change-log.md`, and the claims register or image register if you touched them.

You MAY without approval: read files, analyse, explain, draft proposals in chat, run read-only checks.

## 3. Hard prohibitions
- Never work on `main` directly. Never force-push. Never bypass or weaken CI.
- Never read, print, write or commit secrets (`.env*`, API keys, tokens). Secrets live in Vercel and in each developer's local `.env.local`. `.env.example` lists names only.
- No destructive commands (delete, reset, drop, dataset delete, mass patch) unless the Owner names the exact command in chat.
- No new dependency, font, script, tracker or external service that is not in `docs/02-architecture.md` without asking first. No code you do not understand.
- **Do not invent facts**: no made-up statistics, prices, testimonials, client names, partner names, city names, product features, store ratings, download counts or claims. Sample data inside coded UI mockups is allowed only when labelled "Sample data" and never presented as real results.
- Do not change approved copy, colours or layout structure because it "looks better". Propose it instead.
- No real people's faces, third-party logos or copyrighted images. No stock photos.
- Never ship placeholder text: `[COPY TBD]`, `Lorem`, `STAGING SHELL`, `TODO` in rendered output. CI blocks these.
- Do not disable security headers, captcha, rate limits or SSL to make something work.

## 4. Naming and claims
- Public names: **YPark** (brand and driver app), **YPartner**, **YAdmin**. Never write "Y-Park", "Y-Partner" or "Y-Admin".
- Status (source of truth: `siteSettings.productStatus` in Sanity, defaults in `docs/01-master-brief.md`): YPartner is **live** on the Google Play Store. The YPark driver app and YAdmin are **coming soon**. Coming-soon products get a "Coming soon" badge and a waitlist form, never a download button and never a date.
- Publish only claims marked Approved in `docs/claims-register.md`. Never publish pricing, revenue numbers, competitor comparisons, market size or investor comparisons. Never say "government authorised" or "we operate in <city>" without proof.
- The retired line "Parking in India, finally organized." must not appear anywhere.

## 5. Repository map (target)
Monorepo with two independent packages, no npm workspaces (D-18): `web/` (Next.js site) and `studio/` (Sanity Studio, deployed standalone). The root `package.json` only delegates scripts to both packages; run npm commands with the package path, e.g. `npm --prefix web run build`.
```
package.json  .nvmrc             root script delegation, Node 24
AGENTS.md  CLAUDE.md  README.md  .env.example (pointer to web/.env.example and studio/.env.example)
.claude/settings.json            permission rules for Claude Code
.github/                         CI, PR template, CODEOWNERS
docs/                            all documents, registers, templates
scripts/                         repo checks (placeholders, tokens, images, claims)
web/                             Next.js app: src/app, src/components, src/lib, src/styles, tests, next.config.ts
studio/                          Sanity Studio: schemaTypes, sanity.config.ts, sanity.cli.ts
```
Full tree with responsibilities: `docs/03-repo-structure-and-cicd.md`.

## 6. Commands (created in P0; run before asking for review)
```
npm run dev            local site and Studio at /studio
npm run lint           ESLint + Prettier check
npm run typecheck      tsc --noEmit
npm run test           unit tests (Vitest)
npm run test:e2e       Playwright + axe (needs a built app)
npm run check          repo checks: placeholders, tokens, images, claims
npm run build          production build
npm run typegen        Sanity schema extract + type generation
```
Report anything you could not run and why.

## 7. Coding standards (short form)
- TypeScript strict. No `any` without a comment saying why. Server Components by default; add `"use client"` only for interactivity and motion, and keep client components small and leaf-level.
- **Design tokens** live in `src/styles/tokens.css` only. Do not hard-code hex colours, pixel sizes, shadows or easings in components. Use token utilities.
- Content comes from Sanity through typed GROQ queries in `src/lib/sanity/queries.ts`. Never hard-code marketing copy in components except where `docs/07-content-seo-blog.md` marks it as fixed UI text.
- Forms: validate on server with Zod, verify Turnstile, rate-limit, never log personal data.
- Accessibility (WCAG 2.2 AA): one H1 per page, logical headings, visible focus, keyboard-usable menus and forms, contrast 4.5:1 for text, `prefers-reduced-motion` respected everywhere, alt text on every meaningful image.
- Performance budgets: LCP under 2.5 s, CLS under 0.1, INP under 200 ms on a mid-range Android phone on 4G. Lighthouse mobile: Performance 90+, Accessibility 95+, SEO 100, Best Practices 95+.
- Animation rules: `docs/05-motion-and-interaction.md`. Only `transform`, `opacity`, `clip-path` and small `filter` changes. The LCP element must never wait for JavaScript to become visible.
- Comments explain why, not what. Commit messages: `P3: add hero choreography`.

## 8. Content versus code
Text, images, FAQs, blog posts, legal pages and product status are edited in Sanity Studio by editors. Layout, components, tokens, schemas and integrations change only through this repository. Never paste content into code to "make it work": fix the schema or query instead.

## 9. Definition of done (per phase)
Phase approved, branch reviewed and merged by a human, CI green, preview deployment checked at 375 px and 1280 px, accessibility and SEO checks pass, claims and image registers updated, change log written, no placeholder text, no console errors.

## 10. Current state (update with every release)
- Status: P1 design system and shell done on `feat/P1-design-system` (branched from `feat/P0-bootstrap`; draft for review): tokens, UI primitives, layout shell, icons, motion helpers, coded mockups and `/_design` living style guide. Next step after P0/P1 merge: P2 Sanity (`docs/09-build-plan.md`).
- Open decisions are listed in `docs/decisions.md` (hosting, logo and brand blue, lead storage, analytics, blog cadence, image tool).
- Images: the Owner generates images outside this repo from `docs/08-image-prompt-library.md`. Until a file arrives, use the placeholder system described there. Never generate or download substitute images yourself.

## 11. When unsure
Ask one clear question, list your assumptions, and propose the smallest change that would work. Prefer fewer dependencies and less custom code.
