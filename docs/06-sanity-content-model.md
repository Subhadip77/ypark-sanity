# 06. Sanity content model (v0.1)

## 1. Approach
- **Structured singleton documents per key page, not a free-form page builder.** The design depends on precise layouts. A drag-and-drop builder invites inconsistent, template-looking pages. Editors change words, images, FAQs, posts and product status. Layout changes go through code.
- Studio lives in the `studio/` package of the monorepo and is deployed separately with `sanity deploy` (D-18), not embedded inside the web app. Dataset `production`; a `development` dataset for local work. Config reads `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` (see `studio/.env.example`).
- All schema is TypeScript (`defineType`, `defineField`). Generate types with `sanity typegen` into `src/types/sanity.types.ts` and use typed GROQ via `defineQuery`.
- Every user-facing string that is marketing copy comes from Sanity. Fixed UI strings (button labels like "Send message", form errors, nav labels) live in `siteSettings` or in a small `ui-strings.ts` file.

## 2. Document types
| Type | Kind | Purpose |
|---|---|---|
| `siteSettings` | singleton | Site name, tagline, contact, nav, footer, **product status**, app links, default SEO, social, announcement bar |
| `homePage` | singleton | Hero, audience tabs, journey, bento, final CTA, SEO |
| `ownersPage` | singleton | YPartner page |
| `citiesPage` | singleton | YAdmin page |
| `driversPage` | singleton | YPark app page |
| `howItWorksPage` | singleton | Journey page |
| `aboutPage` | singleton | Story, values, team (optional), Prothom AI |
| `contactPage` | singleton | Heading, intro, form labels, contact details |
| `legalPage` | collection | Privacy, terms, cookie policy (Portable Text, `lastUpdated`) |
| `post` | collection | Blog post |
| `category` | collection | Blog category |
| `author` | collection | Author name, role, photo (optional), bio |
| `faq` | collection | Reusable FAQ items with `appliesTo` tags (owners, cities, drivers, general) |
| `redirect` | collection | Editor-managed redirects (source, destination, permanent) for legacy URLs |

Helper (object) types: `seo`, `cta`, `imageWithAlt`, `statusPill`, `heroBlock`, `featureTile`, `journeyStep`, `faqRef`, `calloutBlock`, `tableBlock`, `ctaBlock`.

## 3. Key schemas
### `siteSettings` (singleton)
- `siteName` (string), `tagline` (string, "One platform. Every parking journey.")
- `contact`: `email` (default sales@prothomai.com), `city` ("Kolkata, West Bengal, India"), `phone` (optional)
- `productStatus` (object, **drives every badge and CTA**):
  - `ypartner`: `status` (`live` | `coming-soon`), `playStoreUrl` (url, required when live)
  - `yadmin`: `status`, `waitlistOpen` (boolean)
  - `yparkApp`: `status`, `playStoreUrl`, `appStoreUrl` (optional), `waitlistOpen`
- `primaryCta`: label, target (`product:ypartner` | `contact`), default "Get YPartner"
- `secondaryCta`: label "Talk to us", href `/contact/`
- `navigation`: array of `{label, href}` plus the Solutions items (product, one-line, status derived from `productStatus`)
- `footer`: columns of links, legal line (`A product of Prothom Analytica India`)
- `announcement` (optional): text, link, `enabled`, expiry date
- `defaultSeo`: `seo` object. `social`: LinkedIn, X, YouTube (only real, confirmed profiles)

### `homePage` (singleton)
- `hero`: `headline` (string, max 70), `subheadline` (text, max 200), `primaryCtaOverride`, `secondaryCtaOverride`, `trustLine` (optional short string, must pass claims check)
- `audienceTabs`: exactly 3 items (`owners`, `cities`, `drivers`): `title`, `promise` (approved one-liner), `bullets` (3 to 4 strings), `image` (optional)
- `journey`: `title`, `intro`, `steps` (5 items: `label`, `title`, `body`, `app` = ypark | ypartner | yadmin)
- `bento`: `title`, `tiles` (6 to 8 `featureTile`: `title`, `body`, `size` = s | m | l, `visual` = enum key of a coded mini-visual, `claimId` optional)
- `beforeAfter` (optional): time-of-day timeline pairs, flagged "illustrative"
- `faqs`: references to `faq`
- `finalCta`: `headline`, `body`, form `kind` default
- `seo`

### `post`
| Field | Type | Rules |
|---|---|---|
| `title` | string | max 70, required |
| `slug` | slug | from title, required, unique |
| `excerpt` | text | 120 to 160 chars, used as meta description fallback |
| `coverImage` | imageWithAlt | `alt` required unless `decorative` is true |
| `category` | reference | required |
| `tags` | array of strings | max 5 |
| `author` | reference | required |
| `publishedAt` | datetime | required |
| `updatedAt` | datetime | optional, shown as "Updated" |
| `body` | Portable Text | blocks: h2, h3, paragraph, lists, link, code, `imageWithAlt`, `calloutBlock`, `tableBlock`, `ctaBlock`, `faqBlock`, pull quote |
| `relatedPosts` | references | max 3 |
| `seo` | seo | optional overrides |
| `claimsReviewed` | boolean | **Publish validation: must be true.** The editor confirms every statistic has a recorded source and every product claim is in the claims register |
| `sources` | array of `{label, url}` | Required when body contains a statistic (editor note) and rendered as "Sources" at the end |

Computed at query time: reading time (words / 220), table of contents from h2 and h3.

### `seo` object
`title` (max 60), `description` (max 155), `ogImage` (optional image), `noindex` (boolean), `canonicalUrl` (optional). Field descriptions show live character counts and a plain-language warning when too long.

### `redirect`
`source` (path, must start with `/`), `destination` (path or URL), `permanent` (boolean, default true), `note`. Loaded in `next.config.ts` redirects at build and refreshed by webhook-triggered redeploy only if the redirect list is small (under 200). Otherwise handle in middleware with a cached lookup.

### `faq`
`question`, `answer` (Portable Text, simple), `appliesTo` (array of `owners | cities | drivers | general`), `order`. Renders as FAQPage JSON-LD only when the visible page shows the same questions.

## 4. Studio
- Desk structure: singletons first and pinned (Site settings, Home, Owners, Cities, Drivers, How it works, About, Contact), then Blog (Posts, Categories, Authors), FAQs, Legal pages, Redirects.
- Singleton enforcement: hide "create new" and "delete" for singleton types; fixed document IDs equal to the type name.
- **Presentation tool** (visual editing): editors click text on the live preview to edit. Configure `previewUrl` to `/api/draft-mode/enable` and per-type `locations`.
- Document actions: restrict publish on `post` until `claimsReviewed` is true.
- Studio theme: neutral, brand-blue primary. Studio title: "YPark Studio". Do not spend time on Studio styling in v1.
- Roles: Administrator (Owner), Editor (can publish), Contributor (draft only). Created in Sanity project settings by the Owner.

## 5. Queries and caching
- One query per page, defined with `defineQuery` in `src/lib/sanity/queries.ts`. Project only the fields needed. Resolve references in the query.
- Cache tags: `settings`, `page:<type>`, `post:<slug>`, `posts`, `category:<slug>`, `faqs`, `legal:<slug>`, `redirects`.
- Webhook (set up by the Owner in Sanity manage console): POST to `https://ypark.in/api/revalidate` on create, update and delete, projection includes `_type` and `slug`, secret from `SANITY_REVALIDATE_SECRET`. The route verifies the signature, maps `_type` to tags and calls `revalidateTag`. `siteSettings` changes revalidate every page (tag `settings` is attached to every fetch that renders header, footer or status).
- Images: use `@sanity/image-url` through a `urlFor` helper that returns width-specific URLs with `auto=format`; pass LQIP (`asset->metadata.lqip`) to `next/image` `blurDataURL`. Always require `alt`.

## 6. Seed content
In P2 the agent creates a seed script (`scripts/seed-sanity.mjs`, run only against `development` and only when the Owner approves) that loads the **draft copy** from `07-content-seo-blog.md`. All seeded documents are saved as drafts or flagged "DRAFT copy, needs approval" in a Studio note field, and none may contain a pending claim as fact.

## 7. Migration of existing WordPress content
If the old WordPress site has published pages or posts, export them (WordPress Tools > Export or the REST API) and review manually. Do not bulk-import HTML into Portable Text without checking. Preserve slugs for any URL that has traffic. See `10-migration-from-wordpress.md`.
