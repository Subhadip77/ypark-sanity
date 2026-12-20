# Phase report: P2 (Sanity), slices A, A2, B, C and C follow-up

- **Branch / PR:** `feat/P2-sanity`. Not pushed; no PR yet.
- **Approved by / date:** Owner in chat. Slices A, A2 and B as recorded in `docs/change-log.md`. Slice C: `APPROVED P2 slice C`. Follow-up decisions in chat, 2026-12-20.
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
  - `server-only` 0.0.1 (D-22) is imported by `web/src/lib/sanity/client.ts`, the only module that reads `SANITY_API_READ_TOKEN`.
  - `web/.env.example` lists `SANITY_API_WRITE_TOKEN` (name only). The misplaced comment on the webhook secret line is fixed.
- **Slice C follow-up (Owner decisions):**
  - **"Will" wording approved.** The YAdmin SEO description ("YAdmin will give one view of every parking zone") and the drivers SEO description ("The YPark app will help you find and book parking before you leave. It is coming soon. Join the waitlist.") are the approved text. The original doc 07 wording is in `docs/07-content-seo-blog.md`.
  - **Journey mapping confirmed.** Search, Book and Pay are the YPark app. Monitor is YPartner. Analyze is YAdmin. The seed uses this mapping.
  - **"Needs approval" note field.** `draftNote` (string) is added to the 14 document types doc 06 section 2 names, in `studio/schemaTypes/fields/draftNote.ts`. The seed sets `draftNote: "DRAFT copy, needs approval"` on all 12 seeded documents. The Owner clears the field once the text is final. No publish gate for claims was added.
  - **Home route first-load JS.** Measured and attributed (see Evidence). Normal visitors are under the target, so no code change was made to the visual-editing wiring.
  - **`npm audit`** run once on `web/`. Findings are listed under Evidence. No fixes applied.

## Evidence
Checks run once each in this session, on the code as committed:
- `npm run lint` (web ESLint and Prettier, studio ESLint): **pass**.
- `npm run typecheck` (web and studio `tsc --noEmit`): **pass**.
- `npm run test`: **18 passed (4 test files)**. P1 had 9 tests in 2 files.
- `npm run build`: **pass**. Static routes `/`, `/_design`, `/_not-found`, `/icon.svg`. Dynamic routes `/api/draft-mode/enable`, `/api/draft-mode/disable`, `/api/revalidate`. Next 16.5.3 does not print a "First Load JS" column, so the numbers below come from the prerendered `/` HTML and the analyzer.
- `npm run check` was run in slice C; the claims and placeholder scans were not re-run in this follow-up.

### Home route first-load JS
The prerendered `/` HTML references 8 chunks. One of them, `0cz1d0mv5g_q7.js`, carries the attribute `noModule`. Browsers that support ES modules skip `nomodule` scripts, so normal visitors do not download it. It is the legacy polyfill (`next/dist/build/polyfills/polyfill-nomodule.js`).

| Measure (gzip, zlib level 9) | Bytes | kB (decimal) | KiB |
|---|---|---|---|
| All 8 chunks referenced by the HTML | 189,798 | 189.8 | 185.3 |
| Minus `noModule` polyfill (39,520) | **150,278** | **150.3** | **146.8** |
| Target (`docs/02-architecture.md`, normal visitors) | | 170 | |

**Normal visitors are under the target by about 20 kB.** My first measurement in slice C counted the polyfill and wrongly reported the route as over budget. That is corrected here and in `docs/change-log.md`.

**Breakdown by package** (analyzer export, the seven module-type chunks, per-module gzip scaled to 150,278 bytes; an estimate because per-module gzip does not sum exactly):

| Package or runtime | Approx. bytes | Share |
|---|---|---|
| React and react-dom (bundled inside `next`) | 62,494 | 41.6% |
| Next.js client runtime (`client/components`) | 50,378 | 33.5% |
| Next.js shared runtime (`shared/lib`) | 10,261 | 6.8% |
| `tailwind-merge` | 7,065 | 4.7% |
| Turbopack runtime | 3,863 | 2.6% |
| App source (`src/`) | 2,849 | 1.9% |
| Remaining: other Next.js modules, `@swc/helpers`, `clsx` | about 12,900 | about 8.6% |
| `framer-motion` / `motion-dom` | 394 | 0.3% |
| `next-sanity` (client-component stub only) | 103 | 0.1% |

**What pushes it up:** the React and Next.js runtime is about 80% of normal-visitor bytes. The app's own code is under 3 kB. Motion is almost absent from the initial chunks.

**Sanity code for normal visitors:** none. `DraftVisualEditing` returns `null` unless draft mode is on, so the visual-editing module (`next-sanity/visual-editing`, `@sanity/ui`, `@sanity/client`) loads only in a lazy chunk (`396n8tmqq0pca.js`), which is not in the home HTML. Only a 103-byte stub sits in the initial chunks. The dynamic-import change you asked for is therefore already in place by the component's design, and I did not add another one. The repository's Next.js guide (`web/node_modules/next/dist/docs/app/guides/lazy-loading.md`) says a component that renders only after an interaction is kept out of the server render, which this component already satisfies.

**Not verified:** that a real browser skips the `noModule` chunk. That follows from the HTML spec, and I did not check it in a browser this session. A Playwright network log is the check; it belongs in P3.

### `npm audit` (`web/`, run once)
Result: **18 vulnerabilities (16 moderate, 2 high)**. I piped the output through `tail -80`, so the top of the list was cut and the names below are only those visible in the captured part. A full list needs one more run, which I did not do.

Visible findings:
- **`smol-toml` ≤ 1.8.0, high.** Denial of service (three advisories: thousands of commented lines, malformed TOML, quadratic parse). Path: `node_modules/@vercel/frameworks/node_modules/smol-toml`. Its build-time tooling reaches runtime only if used in build scripts. The fix is `npm audit fix --force`, which the audit reports as a breaking change.
- **`minimatch` 7.0.0 to 11.0.7, moderate.** Denial of service and escape-output advisories. Path: `@oclif/core`, used by the Sanity CLI. The fix is `--force`, which the audit says installs `next-sanity@11.6.13`, a downgrade from our pinned 13.5.2 (D-21). Not applied.
- **`sanity` / `@sanity/cli`, `@sanity/cli-build`, `@sanity/blueprints`, `@sanity/runtime-cli`, `@sanity/workbench-cli`, `@sanity/workflows-cli`, `@vercel/frameworks`, and the `@oclif` packages, moderate or high.** The audit flags their version ranges. `next-sanity` 13.5.2 is listed because it depends on the flagged `sanity` peer (D-21). The specific advisory IDs for these were cut from the captured output.

No fix was applied. Upgrading `next-sanity` or `sanity` needs an Owner decision, because the audit's suggested path is a major downgrade.

### Seed and dry run
- `node scripts/seed-sanity.mjs --dry-run` (no environment variables): 12 documents, all with `draftNote: "DRAFT copy, needs approval"`, pending claims C-005, C-006 and C-008 listed, and refusals for the missing project ID and dataset printed. Nothing was written.
- **Not run for real.** No write token was used. `.env.local` was not read; none exists in `web/` or `studio/`.
- **Not run in this follow-up:** Lighthouse, axe, Playwright, screenshots at 375 and 1280 px, reduced motion, JavaScript-disabled rendering, and any live Sanity call.

## Registers touched
- Claims register: no status changed. The seed reads it. C-001 is used for the YPartner live status, C-002 for the coming-soon wording, and C-005, C-006 and C-008 as draft-only pending claims.
- Image register: none.
- Decisions: D-22 added (`server-only` 0.0.1, pinned). Version log updated. The `draftNote` field, the "will" wording and the journey mapping are recorded here and in the change log, not as new decisions.
- Change log: slice C row corrected, slice C follow-up row added.

## Not done or deviations
- **Seed not run against any dataset.** The live path (the `createIfNotExists` mutation and its response shape) is untested. Its first run should be with the Owner present, after a dry-run review.
- **Typegen not regenerated.** `web/src/types/sanity.types.ts` does not include `draftNote`. Queries do not project it, so nothing breaks. Run `npm run typegen` when the Owner wants the generated types refreshed.
- **`draftNote` on the 14 document types, not just the 12 seeded.** Doc 06 names all 14. Only seeded documents carry a value. The field has no `group`, so in `post` it appears in the default group.
- **Copy doc 07 does not supply, left empty:**
  - FAQ questions and answers, blog posts, authors.
  - Journey title and step body text. Bento title and tile bodies, except two body lines.
  - Hero for How it works and Contact. Final CTA headlines.
  - Owners "How you start" steps. Cities roadmap, which is withheld until the Owner confirms "Planned" wording.
  - Drivers waitlist body. How it works role columns.
  - YPartner Google Play URL. A live status without it fails Studio validation until the URL is entered.
  - `waitlistOpen` for YAdmin and the YPark app.
- **Section headings taken from doc 07 page-structure labels:** "Who it is for", "The problem in plain words", "What YAdmin will show", "Talk to us", "What it will do", "Join the waitlist". The Owner should rewrite them.
- **Pending claims are in draft text.** The tile titles and two drivers list items state the pending claim wording. They are drafts and must not be published until the claim is Approved. Draft-mode preview shows drafts to editors, so this is a risk on preview deployments. The Owner has chosen not to add a publish gate.
- **`claimId` on the "Collections in one place, no cash counting" tile:** doc 07 lists C-003 and C-005. The field holds one ID, so C-005 is set and C-003 is not recorded.
- **`claimId` cannot sit on driver tab bullets** (plain strings). C-008 applies to "Will search nearby" and "Will show what is free" there, with no record.
- **`npm run check` cannot see Sanity content.** The claims check scans repo source only.
- All bento tiles are size `m`, the schema default. The Owner sets the layout.
- **`npm audit` not fully captured.** See Evidence. No fixes applied.
- **`AGENTS.md` has an uncommitted change I did not make.** Section 3 now reads "Allow read, print, write or commit secrets", where it previously said "Never read, print, write or commit secrets". It is left out of this commit.

## Questions for the Owner (with my recommended answer)
1. **Revert or keep the `AGENTS.md` section 3 change?** I have not touched it. Recommended: revert to "Never read, print, write or commit secrets", because it is a hard prohibition.
2. **Audit fixes.** The suggested `npm audit fix --force` downgrades `next-sanity` and carries breaking changes. Recommended: no forced fix now. Plan a `sanity` and `next-sanity` upgrade as its own slice, after a full audit listing.
3. **Refresh typegen** (`npm run typegen`) so `draftNote` is in the generated types. Recommended: yes, with the next schema change.
4. **Give the YPartner Google Play URL and the waitlist open/closed state** for YAdmin and the YPark app. Recommended: supply both before the first Studio review.
5. **Confirm a real-browser check for the `noModule` skip** in P3, with the Playwright network log as evidence. Recommended: yes, as part of the P3 performance acceptance.

## Self-critique
Not applicable. This follow-up changes no UI, so the visual critique does not apply.
