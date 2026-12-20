# Phase report: P2 (Sanity), slices A, A2, B and C

- **Branch / PR:** `feat/P2-sanity`. Not pushed; no PR yet.
- **Approved by / date:** Owner in chat. Slices A, A2 and B as recorded in `docs/change-log.md`. Slice C: `APPROVED P2 slice C`, 2026-12-20.
- **Preview URL:** None. The branch is not pushed, so there is no Vercel preview.

## Built
- **Slice A and A2 (schemas):** Sanity schemas for doc 06 in `studio/schemaTypes/` (singletons, collections, helper objects), desk structure with pinned singletons, publish gate on `post.claimsReviewed`, `productStatus` validation, bento `visual` dropdown and claim ID warnings on tiles and list items.
- **Slice B (data layer):** `next-sanity` and `@sanity/image-url` in `web/` (D-21). Typed queries with cache tags, `urlFor` with an LQIP helper, `/api/revalidate` with the webhook signature check, draft-mode enable and disable routes, draft-only visual editing, Presentation tool in `studio/`.
- **Slice C (seed and guard):**
  - `scripts/seed-sanity.mjs` writes the doc 07 draft copy as 12 documents (8 singletons and 4 categories) into the `development` dataset.
  - Every document is written as `drafts.<id>` and only if missing. Editor work is never overwritten. Writes go in one transaction.
  - The script refuses `production`, any dataset other than `development`, a missing project ID and a missing `SANITY_API_WRITE_TOKEN`. `--dry-run` prints the full JSON and writes nothing. It does not need the token.
  - Each `claimId` is checked against `docs/claims-register.md`. An unknown ID stops the run. Pending IDs are listed in the output.
  - The script uses native `fetch` against the Sanity mutation API, so it adds no dependency.
  - `server-only` 0.0.1 (D-22) is imported by `web/src/lib/sanity/client.ts`, the only module that reads `SANITY_API_READ_TOKEN`. A client component that imports it fails the build.
  - `web/.env.example` lists `SANITY_API_WRITE_TOKEN` (name only). The misplaced comment on the webhook secret line is fixed.
- **Seed content, as written:** the seed takes doc 07 copy only. Fields doc 07 does not supply are left empty.
  - Home: H1, sub, the three audience tabs (promises are the approved one-liners from doc 01), the five-step journey, six bento tiles.
  - Owners, Cities, Drivers, How it works, About and Contact: H1s, sections, consent line and SEO from doc 07 section 3.
  - Site settings: name, tagline, contact, product status (YPartner live, YAdmin and YPark app coming soon), primary and secondary buttons, legal line.
  - Categories: parking-owners, cities-and-enterprises, drivers, company.
  - Pending claims are drafts with `claimId` set: C-005 (collections tile and UPI tile), C-006 (vehicles tile), C-008 (two items on the drivers list).

## Evidence (this session only, each check run once)
- `npm run lint` (web ESLint and Prettier, studio ESLint): **pass**.
- `npm run typecheck` (web and studio `tsc --noEmit`): **pass**.
- `npm run test`: **18 passed (4 test files)**. P1 had 9 tests in 2 files.
- `npm run check` (placeholders, tokens, images, claims): **pass**.
- `npm run build`: **pass**. Static routes `/`, `/_design`, `/_not-found`, `/icon.svg`. Dynamic routes `/api/draft-mode/enable`, `/api/draft-mode/disable`, `/api/revalidate`. Next 16.5.3 no longer prints a "First Load JS" column, so the number below was measured separately.
- **Home route first-load JS:** measured from the prerendered `/` HTML. It references 8 JS chunks.
  - Raw: 615,618 bytes.
  - Gzipped (zlib level 9): **189,798 bytes, about 190 kB (185 KiB)**.
  - Target in `docs/02-architecture.md` and `docs/05-motion-and-interaction.md`: **under 170 kB gzipped**. **Over by about 20 kB.**
  - None of the 8 chunks contains Sanity code (zero matches for "sanity"). The overage is therefore not from the Sanity layer.
  - I have not attributed the bytes further (React and Next runtime, motion, app code). Lazily loaded chunks such as the Solutions menu and the mobile sheet are excluded. Gzip level and method differ from CDN transfer.
  - No baseline exists: P1 did not measure first-load JS.
- **Seed dry run** (`node scripts/seed-sanity.mjs --dry-run`, no environment variables): prints 12 documents, lists pending claims C-005, C-006 and C-008, reports that a real run would refuse on the missing project ID and dataset, and writes nothing. **Not run for real.** No write token was used. `.env.local` was not read; there is none in `web/` or `studio/`.
- **Not run in this slice:** Lighthouse, axe, Playwright, screenshots at 375 and 1280 px, reduced motion, JavaScript-disabled rendering, and any live Sanity call. The slice changes no UI, and the live seed path has not been exercised against Sanity.

## Registers touched
- Claims register: no status changed. The seed reads it and uses C-002, C-005, C-006, C-008 as IDs. C-001 is used for the YPartner live status.
- Image register: none.
- Decisions: D-22 added (`server-only` 0.0.1, pinned). Version log updated.
- Change log: P2 slice C row added.

## Not done or deviations
- **Seed not run against any dataset.** The live path (the `createIfNotExists` mutation and its response shape) is untested. Its first run should be with the Owner present, after a dry-run review.
- **Doc 06 "DRAFT copy, needs approval" note is not seeded.** No such field exists in the schemas, and I did not add one inside a seed slice. Doc 06 section 6 asks for it.
- **Copy doc 07 does not supply, left empty:**
  - FAQ questions and answers, blog posts, authors.
  - Journey title and step body text. Bento title and tile bodies, except two body lines.
  - Hero for How it works and Contact. Final CTA headlines.
  - Owners "How you start" steps. Cities roadmap, which is withheld until the Owner confirms "Planned" wording.
  - Drivers waitlist body. How it works role columns.
  - YPartner Google Play URL. A live status without it fails Studio validation until the URL is entered.
  - `waitlistOpen` for YAdmin and the YPark app.
- **Section headings taken from doc 07 page-structure labels:** "Who it is for", "The problem in plain words", "What YAdmin will show", "Talk to us", "What it will do", "Join the waitlist". The Owner should rewrite them.
- **Deviations from doc 07 wording:**
  - YAdmin SEO description: "YAdmin gives…" became "YAdmin will give…". Coming-soon products use "will" language (doc 07 drivers section and claim C-002).
  - Drivers SEO description: rewritten with "will" language. Original: "Find and book parking before you leave. The YPark app is coming soon. Join the waitlist."
- **App mapping on the journey is my inference.** Doc 07 says each step names its app but does not map Monitor or Analyze. I set Search, Book and Pay to the YPark app, Monitor to YPartner, and Analyze to YAdmin.
- **Claim ID on the "Collections in one place, no cash counting" tile:** doc 07 lists both C-003 and C-005. The field holds one ID, so C-005 is set and C-003 is not recorded.
- **Pending claims are in the draft text.** The tile titles and two drivers list items state the pending claim wording. They are drafts and must not be published until the claim is Approved. Draft-mode preview shows drafts to editors, so this is a risk on preview deployments.
- **`claimId` cannot sit on driver tab bullets** (plain strings). C-008 applies to "Will search nearby" and "Will show what is free" there, with no record.
- **`npm run check` cannot see Sanity content.** The claims check scans repo source only. The publish gate covers posts only.
- All bento tiles are size `m`, the schema default. The Owner sets the layout.
- **Home first-load JS over budget** (see Evidence). Not fixed in this slice.
- `npm install server-only` printed an npm audit notice. I did not triage it.
- **`AGENTS.md` has an uncommitted change I did not make.** Section 3 now reads "Allow read, print, write or commit secrets", where it previously said "Never read, print, write or commit secrets". I left it out of this commit.

## Questions for the Owner (with my recommended answer)
1. **Was the `AGENTS.md` section 3 change intended?** Recommended: no. Revert it to "Never read, print, write or commit secrets". I have not touched it.
2. **Add an editor note field to the singletons so drafts can carry "DRAFT copy, needs approval" (doc 06 section 6)?** Recommended: yes, as a small schema slice.
3. **Publish gate for pending claims:** block publishing any Studio document whose `claimId` is not Approved, the same way posts need `claimsReviewed`. Recommended: yes.
4. **Give the YPartner Google Play URL, and say whether the YAdmin and YPark app waitlists are open.** Recommended: supply both before the first Studio review.
5. **Confirm the journey app mapping (Monitor to YPartner, Analyze to YAdmin)** and which of C-003 or C-005 goes on the collections tile. Recommended: C-005 for now, and allow more than one claim ID in a later schema slice.
6. **Home first-load JS is over the 170 kB target. Accept with an explanation, or cut it in P3?** Recommended: cut it in P3 as the first task, starting with bundle attribution of the chunks above. No new dependency is expected.

## Self-critique
Not applicable. This slice changes no UI, so the visual critique does not apply.
