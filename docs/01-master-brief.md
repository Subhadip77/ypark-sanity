# 01. Master brief and AI agent operating rules (v0.3)

Supersedes the WordPress-era brief (v0.2). Everything WordPress-specific has been removed. Business decisions from v0.2 (naming, status, claims, positioning) are kept.

## 1. What we are building
The public website for **YPark**, a software-only digital parking platform for India. One website, three audiences:

| Audience | App | Status | One-line promise (approved on the live site) |
|---|---|---|---|
| Parking owners and operators | **YPartner** | **Live** on Google Play | Run your lot from your phone. |
| Cities and enterprises | **YAdmin** | Coming soon | Every zone. One dashboard. |
| Drivers | **YPark app** | Coming soon | Know before you go. |

Home headline: **One platform. Every parking journey.**
Parent company: Prothom Analytica India (Prothom AI), Kolkata, West Bengal. Contact: sales@prothomai.com. The parent company appears only in the footer, About page and legal pages.

Business goals of the website, in order:
1. Get parking owners to install YPartner.
2. Capture leads from cities and enterprises (talk to sales).
3. Build a waitlist for YAdmin and the YPark app.
4. Rank for parking-management searches in India through useful blog content.
5. Look credible enough that a municipal officer, a mall operator or an investor trusts it in the first ten seconds.

## 2. Positioning and voice
- Software-first. Phones, QR and UPI instead of heavy hardware. (Treat "no hardware" as a pending claim until C-003 is approved. See claims register.)
- Built for Indian parking: cars and two-wheelers, cash-heavy lots, housing societies, malls, on-street zones.
- Tone: calm, precise, confident. Like a good fintech: plain words, specific nouns, no hype.
- Write at the level of a smart operations manager, not an engineer and not a consumer-ad.
- Sentence case everywhere. Active voice. Buttons say what happens ("Get YPartner", "Join the waitlist", "Talk to us").
- Banned words: unlock, elevate, seamless, revolutionise, empower, cutting-edge, game-changer, leverage, next-gen, supercharge, world-class, "in today's fast-paced world".
- Do not use spaced em dashes as a stylistic habit ("Live — YPartner"). Prefer two short sentences or a comma.

## 3. Brand
- Logo: text wordmark placeholder until the Owner supplies files (open decision D-06). Never redraw or approximate the logo.
- Primary colour: brand blue, placeholder `#1F5BFF` until the exact logo hex is confirmed (D-06). Change it in one place only: `src/styles/tokens.css`.
- **Amber and green are no longer brand colours.** The live site used an amber "Get the App" button and green and amber status pills; these read as cheap. Colour system is now navy ink, brand blue, indigo and cyan highlights. Status uses quiet pills (see `04-design-system.md`).
- Full visual language: `04-design-system.md`. Motion: `05-motion-and-interaction.md`.

## 4. Site map (URLs kept identical to the WordPress site, for SEO)
```
/                          Home
/parking-owners/           YPartner
/cities-and-enterprises/   YAdmin
/drivers/                  YPark app
/how-it-works/             The journey
/blog/                     Blog index
/blog/[slug]/              Post
/blog/category/[slug]/     Category
/about/                    About Prothom AI and the team
/contact/                  Contact and sales form
/privacy/  /terms/  /cookie-policy/
/studio                    Sanity Studio (noindex, auth by Sanity)
```
Trailing slashes: choose one policy in `next.config.ts` (`trailingSlash: true` matches the old site) and test redirects. Detail in `10-migration-from-wordpress.md`.

## 5. Status and claims rules
- Product status (live, coming soon) is data in Sanity (`siteSettings.productStatus`). Never hard-code "Live" or "Coming soon". When YAdmin launches, the Owner flips a switch in Studio and badges, CTAs and waitlists update everywhere.
- Coming-soon: badge, waitlist form, no download button, no date.
- Only publish claims marked Approved in `claims-register.md`. Never publish pricing, revenue numbers, market size, competitor comparisons, investor comparisons, government authorisation, or "we operate in <city>".
- Statistics from the pitch deck (vehicle growth, market size, revenue leakage percentage) must not appear on the site until a public, citable source is recorded in the claims register.
- The pitch deck is an investor document. It is not an approved source of website claims.

## 6. Agent operating rules
`AGENTS.md` is the short, always-loaded version of these rules. Key points repeated here for completeness:
1. Phase gate: work only in an approved phase (`APPROVED P#`).
2. One branch per phase or slice, human review, no self-merge.
3. No secrets, no destructive commands, no invented facts, no placeholder text in production.
4. Ask one clear question with a recommended answer when blocked; keep working on unblocked tasks.
5. Update registers and change log in the same pull request.

## 7. Open source-of-truth conflict to resolve
The investor pitch deck says the **YPark driver app is live** and YPartner and YAdmin launch in about two months. The live website, the owner's confirmation on 2026-12-19 and the claims register say the opposite: **YPartner is live; YPark app and YAdmin are coming soon.** This brief follows the website and claims register. The Owner must confirm and, if needed, align the deck. See `decisions.md` D-13.

## 8. Glossary
- **Owner**: the person approving work (Pritam, via the repository owner account).
- **Editor**: someone who edits content in Studio.
- **Phase**: a block of work in `09-build-plan.md`.
- **Coded mockup**: an app screen built from HTML and CSS inside a device frame, used in place of screenshots or Figma exports.
