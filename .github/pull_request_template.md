## Phase
Phase: P__   (approval: paste the `APPROVED P__` message or link)

## What changed and why (plain language)

## Scope check
- [ ] Only the approved phase scope is changed; anything extra is raised as a question
- [ ] Branch is `feat/P#-short-name`, targeting `main`

## Evidence
- [ ] Screenshots (mobile 375 px and desktop 1280 px) for any visual change
- [ ] `npm run lint`, `npm run typecheck`, `npm run test`, `npm run check` results pasted or CI green
- [ ] Lighthouse mobile numbers for affected pages (Performance, Accessibility, SEO, Best Practices)
- [ ] Checked with `prefers-reduced-motion: reduce`

## Impact (write "none" if none)
- SEO:
- Accessibility:
- Security and privacy:
- Claims affected (claims register updated?):
- Images added (image register updated?):
- New dependencies (listed in docs/02-architecture.md?):

## Rollback
Steps to undo this change (usually: revert the merge commit, or promote the previous Vercel deployment):

## Docs
- [ ] `docs/change-log.md` updated
