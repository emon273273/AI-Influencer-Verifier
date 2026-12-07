# AI Influencer Vetting & Purchase-Intent Auditor

Evidence-backed **Hire / Caution / Skip** auditing for Instagram and Facebook
creators, built against the project PRD in this folder.

## Stack

- **Next.js 14.2.35 + React 18 + TypeScript** (App Router) — pinned because
  `@material-tailwind/react` requires React 16–18
- **Tailwind CSS 3.4** wrapped with Material Tailwind's `withMT()`
- **@material-tailwind/react 2.1.10** (the Drawer navigation lives in
  `src/components/app-sidebar.tsx`)
- **PostgreSQL 16 + Prisma 6.19** (`prisma/schema.prisma`)
- **pnpm** as the package manager — do not use npm/yarn in this repo
- **Compatibility pins:** `@types/react`/`@types/react-dom` are pinned to
  18.2.14/18.2.6 and TypeScript to 5.4.5. Material Tailwind 2.1's generated
  types were built against that era; upgrading the React types breaks its
  component props (missing `placeholder` / pointer-capture props). Likewise,
  Prisma is pinned to 6.19.3 (client + CLI must match).

## AI Agent Setup

This repo uses the same controlled AI-agent workflow as the pharmacy
projects:

- [AGENTS.md](/home/emon/Documents/emonsss/influencers/AGENTS.md) — project
  guide and critical rules (plan first → wait for "go", ask before creating
  a feature branch / never work on `main`, protected common UI, Playwright
  opt-in only, commit/push/PR/merge only with explicit approval, never kill
  a running dev server)
- [prompt.json](/home/emon/Documents/emonsss/influencers/prompt.json) — the
  per-task agent file: put the task text in its top-level `"prompt"` field
  and send it to the agent
- [docs/design.md](/home/emon/Documents/emonsss/influencers/docs/design.md) —
  UI/UX design system for the Material Tailwind common UI layer
- `skills/system/run-workflow/SKILL.md` — dynamic workflow skill

## Getting started

```bash
# 1. Install dependencies
pnpm install

# 2. Start PostgreSQL (Docker) and apply the schema
pnpm db:up
pnpm db:migrate

# 3. Run the dev server
pnpm dev
```

Open http://localhost:3000 and click the menu button (top-left) to open the
Material Tailwind navigation Drawer.

## Database commands

| Command | Description |
| --- | --- |
| `pnpm db:up` | Start PostgreSQL 16 in Docker (port 5432) |
| `pnpm db:down` | Stop the database container |
| `pnpm db:migrate` | Create/apply Prisma migrations |
| `pnpm db:generate` | Regenerate the Prisma client |
| `pnpm db:studio` | Open Prisma Studio |

Copy `.env.example` to `.env` when setting up on a new machine; the default
`DATABASE_URL` matches `docker-compose.yml`.

## Scripts

```bash
pnpm dev     # development server
pnpm build   # production build
pnpm start   # run the production build
pnpm lint    # ESLint via next lint
```

## Project layout

```text
prisma/schema.prisma        BrandProfile, Campaign, Creator, Audit models
src/app/layout.tsx          Root layout (ThemeProvider + sidebar shell)
src/app/page.tsx            Setup dashboard placeholder
src/app/providers.tsx       Material Tailwind ThemeProvider (client)
src/components/app-sidebar.tsx  Material Tailwind Drawer navigation
docker-compose.yml          PostgreSQL 16 for local development
```
