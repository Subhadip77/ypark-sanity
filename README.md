# YPark website

Marketing website for YPark (a product of Prothom Analytica India). Next.js (App Router) + TypeScript + Tailwind CSS + Motion, content in Sanity, hosted on Vercel.

- **AI agents and developers: read `AGENTS.md` first.**
- All project documents are in `docs/`. Start with `docs/README.md`.
- Content (pages, posts, FAQs, product status) is edited in Sanity Studio. Code, design and integrations change only through this repository.

## Layout

Two independent npm packages, no workspaces:

- `web/` — the Next.js site (`.nvmrc` at root pins Node 24).
- `studio/` — the Sanity Studio, deployed separately with `sanity deploy`.

`docs/`, `scripts/`, `.github/` and the root `package.json` (which delegates the `AGENTS.md` section 6 commands to both packages) sit at the root.

## Local development

1. Copy `web/.env.example` to `web/.env.local` and `studio/.env.example` to `studio/.env.local`, then fill in the values (never commit `.env.local`).
2. Install both packages: `npm ci --prefix web && npm ci --prefix studio`.
3. Run `npm run dev` and open `http://localhost:3000`. For the Studio locally: `npm --prefix studio run dev`.

Status (2026-12-20): P0 bootstrap done, draft for review. Next: P1 (`docs/09-build-plan.md`).
