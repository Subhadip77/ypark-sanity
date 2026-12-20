# Change log

Newest first. One entry per merged phase or release.

| Date | Phase | Summary | Approved by | Status |
|---|---|---|---|---|
| 2026-12-20 | P2 (slice B) | Sanity data layer in `web/`: `next-sanity` 13.5.2 and `@sanity/image-url` 2.2.0 (D-21). Typed queries with cache tags (`'use cache'` with `cacheTag`), `urlFor` with LQIP helper, `/api/revalidate` with Sanity webhook signature check (unit tests for valid and invalid signatures), draft-mode enable and disable routes with the viewer token on the server only, draft-only visual editing (`DraftVisualEditing` in the layout), draft-only frame header for the Studio origin in `proxy.ts`, typegen output to `web/src/types/sanity.types.ts`, Presentation tool in `studio/` with the web preview URL | Owner in chat (`APPROVED P2 slice B`, then option 1 approved) | Draft for review |
| 2026-12-20 | P2 (slice A2 and fixes) | Thin page schemas completed per doc 07 (sections as typed objects, no page builder), bento `visual` dropdown and claim ID warnings shared with list items, owners steps as title and body objects | Owner in chat | Draft for review |
| 2026-12-20 | P2 (slice A) | Sanity schemas for doc 06 (singletons, collections, helper objects), desk structure with pinned singletons, publish gate on `post.claimsReviewed`, `productStatus` validation | Owner in chat | Draft for review |
| 2026-12-20 | P1 | Design system and shell: tokens.css, Geist/Geist Mono, UI primitives (Button, StatusPill, Card, Input, Field, Accordion, Tabs, Container, Section, Prose), header with Solutions menu and mobile nav, footer, skip link, announcement bar, 20 icons, BayGrid/MeshBackground/PlaceholderImage/Reveal/Spotlight, five mockup components, `/_design` style guide (dev and preview only, 404 in production) with computed contrast table; unit and keyboard e2e tests added | Owner in chat (`APPROVED P1`) | Draft for review |
| 2026-12-20 | P0 | Bootstrap: monorepo scripts, Prettier/Vitest/Playwright skeleton, repo checks (`npm run check`), split env examples, preview `noindex`, brand-only home page, monorepo CI, versions recorded (D-17 to D-20) | Owner in chat (`APPROVED P0`) | Draft for review |
| 2026-12-20 | Docs | Documentation pack v0.3 for Next.js + Sanity. WordPress removed. Premium design system, motion spec, image prompts, build plan added | Owner (requested in chat) | Draft for review |
