# 07. Content, SEO, blog and lead capture (v0.3)

All copy below is **DRAFT** and must be approved by the Owner before it is marked final in Sanity. Items tagged `[needs C-###]` depend on a pending claim and must not be published until that claim is Approved. Draft copy never states a pending claim as fact.

## 1. Page structures
For each page: purpose, sections in order, layout type (see doc 04 section 6), the one motion piece (doc 05), and the CTA.

### Home `/`
Purpose: explain the whole platform in ten seconds and route each audience.
1. **Hero** (dark, mesh, bay grid, phone mock + two floating cards). M1, M2, M3.
   - H1: One platform. Every parking journey.
   - Sub (DRAFT): From finding a spot to counting the day's collections, YPark connects every part of parking in one place.
   - CTAs: Get YPartner (primary, white on dark) and Talk to us (secondary).
   - Under the CTAs, one status line from `productStatus`: "YPartner is on Google Play. YAdmin and the YPark app are coming soon."
2. **Audience tabs** (light). M6. Owners, Cities and enterprises, Drivers. Each tab: promise, 3 to 4 bullets, pill, mock, link to its page.
3. **Journey** (mist to dark, sticky story). M7. Search, Book, Pay, Monitor, Analyze. Each step names its app and status.
4. **Capability bento** (light). M8. 6 to 8 tiles of unequal size with mini visuals. Candidate tiles (each tied to claim IDs):
   - See every entry and exit as it happens (YPartner, shipped flow, needs owner confirmation of wording)
   - Collections in one place, no cash counting `[needs C-003/C-005]`
   - Cars and two-wheelers `[needs C-006]`
   - UPI and QR payments `[needs C-005]`
   - Every zone on one dashboard (YAdmin, coming soon)
   - Find and book a spot before you leave (YPark app, coming soon)
5. **A day at a car park, before and after** (mist, optional, phase 2). Timeline of a day with hardware-led, cash-based parking versus app-based. Must be labelled "Illustrative" and use only approved claims.
6. **FAQ** (two-column, light). 5 to 6 questions from `faq`.
7. **Latest from the blog** (only when at least 3 posts exist). Three posts, one large and two small.
8. **Final CTA** (dark band with inline short form: email + "I am a: owner, city or enterprise, driver"). M11 on the band.

### Parking owners `/parking-owners/` (YPartner, Live)
1. Hero (dark): H1 "Run your lot from your phone." Pill: Live. CTA: Get YPartner (Play Store, `productStatus.ypartner.playStoreUrl`). Real or coded phone mock.
2. What you can do (bento): entries and exits, collections, activity in one place. Only shipped features.
3. How you start (true sequence, numbered steps, 3 steps max) `[needs C-004 for any time claim]`.
4. Who it is for: lot owners, malls and offices, housing societies, event venues. Short list with small coded visuals, not stock photos.
5. FAQ (owners).
6. CTA band: Get YPartner + Talk to us.

### Cities and enterprises `/cities-and-enterprises/` (YAdmin, Coming soon)
1. Hero (dark): H1 "Every zone. One dashboard." Pill: Coming soon. CTA: Join the waitlist (inline form). Browser-frame mock labelled "Preview. Sample data."
2. The problem in plain words: unmanaged zones, cash, no visibility. No statistics until sourced.
3. What YAdmin will show (zones overview, activity, revenue transparency). Roadmap items (permits, zonal pricing, forecasting) labelled "Planned" only if the Owner confirms wording.
4. Talk to us (sales form for municipal bodies, authorities and enterprises: name, organisation, city, role, message).
5. FAQ (cities).

### Drivers `/drivers/` (YPark app, Coming soon)
1. Hero (dark): H1 "Know before you go." Pill: Coming soon. Join the waitlist. Phone mock "Preview. Sample data."
2. What it will do: search nearby, see what is free, book, pay. Use "will" language.
3. Waitlist panel with email field and consent.
4. FAQ (drivers).

### How it works `/how-it-works/`
The journey page: the sticky story in full-page form, then "Who does what" (owner, driver, city) as a three-column comparison table with different layout from the home tabs. CTA at end.

### About `/about/`
Story of why parking, what Prothom AI is, values in plain words, Kolkata base. Team section only with Owner-supplied photos and bios (D-15). No investor or accelerator comparisons.

### Contact `/contact/`
Left: form (name, email, organisation, "I am a" select, city, message, consent). Right: email (sales@prothomai.com), location (Kolkata, West Bengal, India), expected reply time `[needs Owner wording, no time promise until confirmed]`.

### Legal `/privacy/`, `/terms/`, `/cookie-policy/`
Portable Text from Sanity. The agent builds the template and table of contents. A lawyer writes the text (D-14).

### 404
Bay-grid empty-state visual (one bay lit). "That page moved. Try the homepage or read the blog." Links: Home, Blog, Contact.

## 2. Fixed UI strings (live in code or `siteSettings`, not marketing copy)
Get YPartner, Talk to us, Join the waitlist, Send message, Read more, Back to blog, Skip to content, Sample data, Preview, Live, Coming soon, Updated, Minutes to read, Sources.

Form messages:
- Success (contact): "Thanks, we have your message. We will reply to the email you gave." (no time promise)
- Success (waitlist): "You are on the list. We will email you when it is ready."
- Error (generic): "We could not send that. Check your connection and try again. Your answers are still here."
- Consent line: "I agree that YPark may contact me about this request. See the Privacy Policy." (link text goes to `/privacy/`). Lawyer to confirm wording.

## 3. SEO
### Metadata (title up to 60 characters, description up to 155)
| Page | Title (DRAFT) | Description (DRAFT) |
|---|---|---|
| Home | YPark: digital parking platform for India | One platform for parking owners, cities and drivers. Run your lot from your phone with YPartner. |
| Owners | YPartner: run your parking lot from your phone | Manage entries, exits and collections digitally. YPartner is available on Google Play. |
| Cities | YAdmin: every parking zone on one dashboard | YAdmin gives cities and enterprises one view of every parking zone. Join the waitlist. |
| Drivers | YPark app: know before you go | Find and book parking before you leave. The YPark app is coming soon. Join the waitlist. |
| How it works | How YPark works: search, book, pay, monitor | Follow one parking journey across the YPark driver app, YPartner and YAdmin. |
| About | About YPark and Prothom Analytica India | The team in Kolkata building a connected parking platform for India. |
| Contact | Contact YPark | Talk to the YPark team about parking for your lot, campus or city. |
Blog posts: `{title} | YPark blog`.

### Technical SEO checklist
- `metadata` via the Next.js Metadata API from Sanity `seo` with defaults. One canonical per page. `lang="en-IN"`.
- `sitemap.ts` (pages + posts + categories, `lastModified` from `_updatedAt`), `robots.ts` (disallow `/studio`, `/api`, `/_design`; point to sitemap; preview deployments fully disallowed).
- Open Graph and Twitter images generated with `next/og` (1200×630) using Geist and the bay-grid motif. Per-post OG uses the post title.
- JSON-LD: `Organization` (YPark, with `parentOrganization` Prothom Analytica India, logo, `sameAs` only for confirmed profiles), `WebSite`, `SoftwareApplication` for YPartner (Android, `BusinessApplication`; **no ratings, no prices**), `BreadcrumbList` on inner pages, `Article` on posts, `FAQPage` only when the FAQ is visible on the page.
- Headings: one H1, logical H2/H3. Internal links with descriptive anchors. Images with alt. Descriptive link text.
- Core Web Vitals budgets from `AGENTS.md`. Fonts preloaded by `next/font`. No render-blocking third-party scripts.
- RSS at `/blog/rss.xml`. Pagination with `rel` handled by static routes `/blog/page/2/` (when more than 12 posts).
- Search Console and Bing Webmaster verified after launch. Submit the sitemap.
- No keyword stuffing. No search volume or ranking claims in any doc or page.

## 4. Blog
### Editorial rules
- Answer first, then explain. 1,000 to 1,800 words, an H2 every 200 to 300 words, one table or checklist per post.
- India context: rupees, UPI, two-wheelers, housing societies, municipal corporations. Plain English.
- **No invented numbers.** A statistic needs a public source listed in `sources` and in `claims-register.md` (C-009 and onward). If no source, write the point qualitatively.
- No competitor names in a comparison. No naming of clients, cities of operation or pilots.
- Product mentions only for approved claims. Coming-soon products are described with "will" or "planned".
- Each post: one primary CTA matched to the reader (owner posts to YPartner, city posts to Talk to us, driver posts to waitlist).
- Author with a real name. Update posts with an "Updated" date when facts change.
- AI-assisted drafts must be rewritten by a human who knows parking, and fact-checked, before publishing. `claimsReviewed` must be ticked.

### Categories
Parking owners, Cities and enterprises, Drivers, Company.

### Topic backlog (priority P1 = write for launch, P2 = first quarter, P3 = later)
| # | Working title | Cluster | Reader and intent | Links to | Pri | Claim or source check |
|---|---|---|---|---|---|---|
| 1 | Where parking cash goes missing, and how to find it | Owners | Owner worried about leakage. Informational | Owners page | P1 | Qualitative only. No leakage percentage |
| 2 | Parking management software in India: a buyer's checklist | Owners | Owner comparing options. Commercial | Owners page | P1 | No competitor names |
| 3 | How to collect parking payments by UPI and QR | Owners | Owner moving off cash. How-to | Owners page | P1 | Needs C-005 before mentioning YPartner support |
| 4 | Visitor parking in housing societies: registers vs QR passes | Owners | Society committee. Informational | Owners page, contact | P1 | Needs C-007 before describing YPark passes |
| 5 | How to earn from an unused parking space | Owners | Individual space owner. Informational | Owners page | P1 | No income figures |
| 6 | Why we built YPark | Company | Trust. Story | About | P1 | Owner to write or approve |
| 7 | Parking attendant shift reports: what to track and why | Owners | Operator. How-to | Owners page | P2 | |
| 8 | Two-wheeler parking: the problems nobody plans for | Owners | Operator or property manager | Owners page | P2 | |
| 9 | How to digitise a parking lot: what you do and do not need to buy | Owners | Owner. Commercial | Owners page | P2 | Needs C-003 for any "no hardware" statement |
| 10 | What a parking dashboard for a city should show | Cities | Municipal officer. Informational | Cities page | P1 | |
| 11 | Digitising on-street parking: a planning checklist for municipal bodies | Cities | Officer. How-to | Cities page, contact | P2 | |
| 12 | Zonal and dynamic parking pricing, explained | Cities | Officer or planner. Explainer | Cities page | P2 | Explain concept only. No pricing advice |
| 13 | Residential parking permits: how digital permits work | Cities | Planner. Explainer | Cities page | P2 | |
| 14 | Why fines alone do not fix illegal parking | Cities | Officer. Opinion with reasoning | Cities page | P3 | Avoid unsourced claims |
| 15 | A parking revenue audit checklist for malls, hospitals and offices | Cities | Facility manager. Checklist | Cities page | P2 | |
| 16 | Measuring parking occupancy: what data you actually need | Cities | Planner. Informational | Cities page | P3 | |
| 17 | How to find parking near you in Indian cities: practical tips | Drivers | Driver. Informational | Drivers page | P2 | |
| 18 | When pre-booking parking saves you time | Drivers | Driver | Drivers page | P3 | |
| 19 | Why finding a parking spot takes so long | Drivers | Driver. Explainer | Drivers page | P3 | Needs sources for any statistic |
| 20 | Parking rules and fines by city | Drivers | Driver. Reference | Drivers page | P3 | Per-city official sources required. High risk. Do last |
| 21 | Software-first vs hardware-first parking: an honest comparison | Company | Buyer | Owners page | P2 | No competitor names |
| 22 | Smart parking in India: what is changing | Company | Industry reader | About | P3 | Every number sourced (C-009) |
| 23 | YPartner release notes | Company | Existing users | Owners page | Ongoing | Only shipped changes |
| 24 | Parking for event venues: managing one-day crowds | Owners | Venue manager | Owners page | P3 | |

Launch set: 4 posts ready from the P1 list (suggest 1, 2, 4 and 6; swap in 3 once C-005 is approved). Cadence after launch: 2 posts per month (D-10).

### Post template (Portable Text outline)
1. Short answer (2 to 3 sentences, bold summary box).
2. Why it matters.
3. The detail in 3 to 5 H2 sections with one table or checklist.
4. A worked example (hypothetical, labelled as such).
5. What to do next + CTA block.
6. FAQ (2 to 3 questions, optional, with FAQPage JSON-LD).
7. Sources.

## 5. Lead capture
| Form | `kind` | Where | Fields | Notifies |
|---|---|---|---|---|
| Talk to us | `contact` | `/contact/`, final CTA bands, cities page | name, email, organisation, role (owner / city or authority / enterprise / driver / other), city (optional), message, consent | sales@prothomai.com |
| Owner interest | `owner-interest` | Optional on owners page, for owners who want a call instead of installing | name, phone, lot city, number of lots (optional), consent | sales@prothomai.com |
| YAdmin waitlist | `waitlist-yadmin` | Cities page, home final CTA | email, organisation (optional), consent | sales@prothomai.com |
| YPark app waitlist | `waitlist-ypark-app` | Drivers page | email, city (optional), consent | sales@prothomai.com |
Rules: validate on server, Turnstile on all, honeypot field, rate limit 5 per IP hash per hour, consent required (store timestamp), save to the database first and email second, auto-reply short and plain, no marketing sign-up bundled with consent.
CTA map: Get YPartner is the only download button while only YPartner is live. When a product flips to live in Studio, its pill becomes Live and its waitlist form is replaced by its store button.

## 6. Analytics events (no personal data)
`cta_click {cta_id, page}`, `play_store_click {page}`, `lead_submit {kind}`, `waitlist_submit {product}`, `blog_read_75 {slug}`, `solutions_menu_open`. Name `cta_id` as `page.section.label` (example `home.hero.get-ypartner`).

## 7. Content approval workflow
1. Agent seeds drafts into the `development` dataset from this document.
2. Owner edits and approves in Studio. Pending claims stay hidden or in draft.
3. Editor publishes in production. Posts need `claimsReviewed`.
4. Agent never publishes content, never edits production data, never marks a claim Approved.
