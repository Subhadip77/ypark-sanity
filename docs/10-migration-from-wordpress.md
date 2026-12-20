# 10. Migration from WordPress (v0.1)

WordPress is retired for this project (D-01). This document lists what to remove, what to keep and how to avoid losing search traffic.

## 1. Recommended approach
Start a **fresh repository** for the Next.js site and copy this documentation pack into it. Rename the old repository `ypark-website-wp-archive` and keep it read-only for 90 days, then archive it.

## 2. Remove (do not carry over)
From the old repository:
- `wp-content/` (theme `ypark-theme`, `style.css`, `theme.json`, templates, parts, `functions.php`, header script)
- `composer.json`, `phpcs.xml.dist`, `.wp-env.json`, anything PHP or WordPress Coding Standards
- `config/plugins.lock.json`, `config/forms/`, `config/wp-cli/`
- `scripts/check_block_markup.py`
- The PHP and markup jobs in the old `ci.yml`, the deploy stubs, and the `change-request.yml` issue form (replaced by the phase gate)
- `docs/change-requests/CR-000.md`, `CR-001.md`, `CR-TEMPLATE.md` (archive them in the old repo)
- All references to Yoast, ACF, Site Editor, block patterns, `ypark-core` mu-plugin, `ypark_` PHP prefixes, `wp-env`

## 3. Keep (already carried into this pack)
- Product naming, status rules, retired line, claims discipline (`AGENTS.md`, doc 01)
- Claims register rows C-001 to C-004, image register format, change log
- URL structure (doc 01 section 4), header and footer content (Solutions menu, Company, Legal, contact line)
- Brand blue placeholder `#1F5BFF`, Geist replaces Plus Jakarta Sans and Inter (D-03), Play Store link for YPartner (`com.ypark.partner`, confirm)
- Performance and accessibility budgets
- Never-commit rules and `.claude/settings.json` approach (updated)

## 4. Dropped or changed on purpose
| Old (WordPress era) | New | Why |
|---|---|---|
| CR per change, `APPROVED CR-###` | Phase gate, `APPROVED P#` | Faster for an AI agent. Safety rules kept |
| Branches `main`, `staging`, `feature/CR-###` | `main` plus short-lived branches, Vercel preview per PR | Fewer moving parts |
| Amber button, green and amber pills | White and blue buttons, quiet pills | Premium look (doc 04) |
| Pill-shaped buttons | 10 px radius buttons | More fintech, less consumer-app |
| Content in WordPress admin | Content in Sanity Studio | Typed, previewable, no plugins |
| Forms plugin | Own API route | Control, spam protection, own data |
| Cloudflare in front of the site | Cloudflare DNS only | Avoid double CDN |

## 5. Redirects and SEO continuity
Before cutover, the agent produces a **redirect map** from the live WordPress site:
1. Crawl `https://ypark.in/` (sitemap and internal links) and list every public URL.
2. Keep identical slugs where the new site has the same page (doc 01 section 4).
3. For removed or renamed URLs add `redirect` documents in Sanity (permanent).
4. WordPress system URLs: `/wp-admin`, `/wp-login.php`, `/xmlrpc.php`, `/feed/`, `/?p=ID`, `/category/...`, `/tag/...`, `/author/...`, `/wp-content/uploads/...`. Return 404 or 410 for the first three, redirect `/feed/` to `/blog/rss.xml`, map `?p=` and category URLs to their new equivalents if they had traffic.
5. Trailing slash policy: match the old site (`trailingSlash: true`), and redirect `www` to apex or the reverse, whichever the live site uses.
6. After launch, check Search Console coverage and 404s weekly for the first month.

## 6. Content migration
- Export existing WordPress pages and posts (Tools > Export). Review by hand. Re-enter into Sanity using the structured fields rather than pasting HTML.
- Download images from the WordPress media library only if they are real and approved. Log them in the image register. Do not re-use generated images that lack a recorded source.
- Anything on the live site marked `[COPY TBD]` is not copy. It is a gap.

## 7. Cutover plan (summary, detail in P8)
1. Final content freeze on WordPress, take a full backup (files and database).
2. Lower DNS TTL one day before.
3. Add `ypark.in` and `www.ypark.in` to Vercel, verify.
4. Switch DNS records (DNS-only in Cloudflare). Verify HTTPS and redirects.
5. Submit sitemap, check forms and Play Store links.
6. Keep WordPress hosting alive for 30 days at a hidden URL for rollback and reference, then cancel.
