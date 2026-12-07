# AI Influencer Vetting & Purchase-Intent Auditor

Single Next.js application (frontend + server in one repo) that audits Instagram/Facebook creators against a brand brief and produces evidence-backed **Hire / Caution / Skip** reports. Product requirements: `PRD_ AI Influencer Vetting & Purchase-Intent Auditor.pdf` in the repo root.

> [!IMPORTANT]
> **MANDATORY WORKFLOW (from `prompt.json`):** Always present a clear step-by-step plan first, explain how existing features stay protected, and **WAIT for the user to say "go"** before editing any code. Simple explanations with easy examples. Clean summary at the end. Details in `prompt.json`.

---

## Quick Start

```bash
pnpm install
pnpm dev            # http://localhost:3000  (UI component preview: /ui)
```

Database is optional for the current pages (no page queries it yet):

```bash
pnpm db:up          # PostgreSQL 16 via Docker (docker-compose.yml), port 5432
pnpm db:migrate     # apply Prisma migrations
```

### Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `next dev` | Dev server |
| `build` | `next build` | Production build (includes lint + type-check) |
| `start` | `next start` | Run production build |
| `lint` | `next lint` | ESLint |
| `db:up` / `db:down` | `docker compose ... db` | Start/stop local PostgreSQL |
| `db:generate` | `prisma generate` | Regenerate Prisma client |
| `db:migrate` | `prisma migrate dev` | Create + apply migration |
| `db:deploy` | `prisma migrate deploy` | Apply migrations (production-style) |
| `db:studio` | `prisma studio` | Visual DB browser |

### Environment

| Variable | Default | Description |
| --- | --- | --- |
| `DATABASE_URL` | `postgresql://postgres:postgres@localhost:5432/influencers?schema=public` | PostgreSQL connection string (see `.env.example`) |

**Package manager is pnpm only. Never use npm, yarn, or bun in this repo.**

---

## Tech Stack & Compatibility Pins

| Dependency | Version | Purpose |
| --- | --- | --- |
| `next` | 14.2.35 (patched) | App Router full-stack framework |
| `react` / `react-dom` | ^18 | Required by Material Tailwind 2.1 (peer: React 16–18) |
| `typescript` | 5.4.5 (pinned) | Compatibility pin — do not upgrade casually |
| `@types/react` / `@types/react-dom` | 18.2.14 / 18.2.6 (pinned) | Material Tailwind's generated types break on newer React types |
| `tailwindcss` | ^3.4 | Wrapped with Material Tailwind `withMT()` |
| `@material-tailwind/react` | 2.1.10 | Only used inside `src/components/ui/` |
| `@prisma/client` + `prisma` | 6.19.3 (matching pair) | PostgreSQL ORM |
| `lucide-react` | ^1 | Icons |
| `clsx` + `tailwind-merge` | ^2 / ^3 | `cn()` helper in `src/lib/utils.ts` |

> [!WARNING]
> Do **not** upgrade Next.js, React, TypeScript, `@types/react`, or Material Tailwind versions without asking the user and verifying `pnpm build`. These versions are pinned as a compatible set.

---

## Project Structure

```text
influencers/
├── docs/
│   └── design.md               # UI/UX design system (mandatory reading for UI work)
├── prisma/
│   ├── schema.prisma           # BrandProfile, Campaign, Creator, Audit
│   └── migrations/             # SQL migrations (generated — never edit by hand)
├── skills/system/run-workflow/ # Agent workflow skill (same pattern as pharmacy-b)
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout: Providers + AppSidebar shell
│   │   ├── providers.tsx       # Material Tailwind ThemeProvider (client)
│   │   ├── page.tsx            # Home / setup dashboard placeholder
│   │   └── ui/page.tsx         # Common-UI preview page (/ui)
│   ├── components/
│   │   ├── ui/                 # COMMON UI wrappers around Material Tailwind — PROTECTED
│   │   │   ├── button.tsx, icon-button.tsx, input.tsx, textarea.tsx
│   │   │   ├── card.tsx, typography.tsx, chip.tsx
│   │   │   └── index.ts        # Barrel export — import from "@/components/ui"
│   │   └── layout/
│   │       └── app-sidebar.tsx # Header + Drawer navigation (shared shell)
│   └── lib/
│       └── utils.ts            # cn() helper — PROTECTED common module
├── AGENTS.md                   # This file
├── prompt.json                 # Agent guide the user sends with each task (prompt field = task)
├── docker-compose.yml          # Local PostgreSQL 16 only
└── PRD_ AI Influencer Vetting & Purchase-Intent Auditor.pdf
```

### Current status

Implemented: project setup (Next.js + TS + Tailwind + Material Tailwind + Prisma/PostgreSQL), common UI layer (`Button`, `IconButton`, `Input`, `Textarea`, `Card`, `Typography`, `Chip`), Drawer sidebar navigation, database schema + first migration, `/ui` preview page.

Not implemented yet (PRD phases): Brand Profile CRUD, creator audit engine (authenticity/purchase-intent classification), scoring/report pages, campaign folders UI, comparison matrix, PDF/Markdown export, authentication, Select/Dialog/Table/Alert/Progress UI wrappers (Phase C/D of the UI plan).

---

## Database (Prisma + PostgreSQL)

Models: `BrandProfile` (brand brief), `Campaign` (project folder), `Creator` (influencer, unique per platform+handle), `Audit` (one vetting result: verdict, scores, status, `evidence` Json).

Rules:

1. **Never edit generated code** (`node_modules/.prisma`, Prisma client output) or migration SQL by hand.
2. **Safe migrations only** — never drop/rename columns or change types casually. Schema change → `pnpm db:migrate` → commit migration.
3. Primary keys stay `cuid()` (existing schema decision). Fields are camelCase.
4. **Multi-table writes run in `prisma.$transaction()`** (e.g. creating a campaign + audits together).
5. Keep all Prisma database access in server-side code (server components, route handlers, server actions, or repository helpers under `src/server/`) — never import Prisma in client components.
6. `evidence` Json stores verbatim quotes/examples. **Every quoted comment/caption must exist exactly as collected — never fabricate or paraphrase quotes (PRD anti-hallucination rule).**
7. Anonymize/strip individual commenter usernames before storage display and in all exports (PRD privacy rule).

---

## Product / PRD Rules (non-negotiable)

1. **Deterministic scoring in code.** The composite score and Hire/Caution/Skip verdict are calculated by plain TypeScript from classification counts — never by an LLM/free-form text.
2. **LLM classifies, code decides.** If an LLM is used, it only categorizes comments (High Purchase Intent / Genuine / Spam / Negative) and returns structured JSON. Cache results by comment hash.
3. **Low Data Confidence:** scarce comments/captions → show a clear warning instead of misleading scores.
4. **Multilingual slang:** purchase-intent checks must understand Banglish/Hinglish/Spanglish buying phrases (`dam koto?`, `inbox check`, `link pls`).
5. Thresholds (PRD): HIRE 75–100, CAUTION 50–74, SKIP below 50 **or any critical safety flag** (critical flags override the numeric score). Note: the PRD contains two different score-weight tables — confirm/keep the chosen weights in one constants file when implementing scoring, don't duplicate magic numbers.

---

## UI Rules

> [!IMPORTANT]
> **MANDATORY DESIGN SYSTEM:** All UI work must follow [`docs/design.md`](docs/design.md). Read it before writing UI code.

1. **Protected Common UI:** `src/components/ui/**` is the shared component layer. **NEVER edit it without asking the user first.** Same protection applies to common modules: `src/lib/**`, `src/app/providers.tsx`, and the shared shell in `src/components/layout/**`.
2. **Import from `@/components/ui` only.** Feature pages/components must never import `@material-tailwind/react` directly. (Temporary exceptions until Phase D wrappers exist: `Drawer`/`List` inside `layout/app-sidebar.tsx`, `ThemeProvider` in `providers.tsx`.)
3. If a needed component doesn't exist in `ui/` yet (e.g. Select, Dialog, Table), **stop and ask** to add a wrapper to `ui/` first — don't import Material Tailwind directly in a feature.
4. Use our wrappers' patterns: `Input`/`Textarea` take `error` as a **message string** and optional `helperText`; `Button` takes `loading` for async actions (e.g. Run Audit).
5. **Never `window.confirm()`.** Destructive actions need a confirmation dialog (Dialog wrapper, Phase D).
6. **Zero horizontal page overflow** — only table containers may scroll horizontally.
7. Mobile-first responsive layouts (`grid-cols-1` → `sm:`/`lg:`), touch targets at least 32px (44px preferred on mobile).

---

## Critical Rules

1. **Plan first, wait for "go".** Present a simple step-by-step plan + breakage check, then STOP. Only edit files after the user says "go".
2. **Protected common UI/modules** (`src/components/ui/`, `src/lib/`, `src/app/providers.tsx`, `src/components/layout/`) — ask before touching.
3. **Git is approval-gated (see Git Workflow below).** Never commit, push, or open a PR without the user's explicit authorization — the user's "make a pull request of `<branch>`" is the single authorization covering commit + push + PR for that branch. Merge always needs a separate explicit approval. Never modify `main`/`master`/production directly. For every feature, ask in the plan whether to create a feature branch first.
4. **NEVER stop/kill/restart a running dev server** (`pnpm dev`) without permission. First check if it's already running (port check) and work with it. For debugging, use a different port.
5. **Browser/Playwright testing is opt-in only.** Never launch Playwright/browser automation unless the user explicitly says "test" / "test with playwright". Clean up `.playwright-mcp/` artifacts afterwards. Otherwise verify with `pnpm build`.
6. **Keep `pnpm build` green** (lint + types + build). Run it before calling any task done. Schema changes: also `prisma validate`/`generate` via `pnpm db:generate`.
7. **Never commit `.env`.** Keep `.env.example` current. No secrets in code or logs.
8. **Never add fake/mock data to shipped pages.** Show real loading/empty/error states. (Demo content belongs only on the `/ui` preview page.)
9. **pnpm only.** Never run npm/yarn/bun commands in this repo.
10. **Simple explanations, easy examples.** Avoid jargon; give a practical example when a concept is tricky.
11. **Post-task summary.** End every completed task with a clean summary: what was done, which files changed, verification result.
12. **Keep the folder shape.** New pages go in `src/app/<route>/`, shared UI only in `src/components/ui/`, shared logic only in `src/lib/` or `src/server/`.

---

## Git Workflow & Branch/PR Rules

> [!IMPORTANT]
> **For EVERY feature, the plan MUST ask: "Should I create a feature branch for this, or continue on the current branch?"** All branch creation must be asked first (including the proposed branch name). Never do feature/branch/PR work directly on `main`, `master`, or production. **Solo shortcut (user's standard flow):** "pull latest main, make a branch named `<name>`" starts the work safely (status check → pull → branch), and "make a pull request of `<name>`" is ONE authorization for commit + push + PR on that branch. Merge always needs a separate explicit approval.

### 1. Git Safety
- Never commit or push automatically (no authorization = no commit/push/PR). The user's "make a pull request of `<branch>`" is the single authorization covering commit + push + PR for that branch. Never merge a Pull Request without a separate explicit approval.
- Never modify `main`, `master`, or production branch directly — always work on a separate feature branch or Git worktree (when the user approved a branch).
- If the user says **no branch**, continue on the current branch only if it is **not** `main`/`master`/production; if currently on mainline, stop and ask again (recommend a feature branch).
- Branch naming: propose `feat/<short-slug>` (or `fix/<short-slug>`) in the plan and create/checkout only after the user confirms.
- Start/PR flow: check `git status` (clean/safe) → pull latest `main` → create the branch the user named (or propose `feat/<slug>` and confirm) → implement module-by-module with the user's diff review before commits → when the user says "make a pull request of `<branch>`", commit + push + open the PR → **merge only with a separate explicit approval**.
- Never run destructive Git commands (`reset --hard`, `checkout --`, `clean`, force-push, `branch -D`, ...) without explicit permission. Never overwrite or discard existing user changes — check `git status` before branching/committing.

### 2. Code Review
- After implementation, provide a summary of **all modified and created files**.
- Explain important architectural, business logic, and database changes.
- Clearly identify potential breaking changes and security implications.
- Wait for the user's manual Git diff review before considering the task complete. Do not hide, discard, or revert changes without permission.

### 3. Testing and Validation
- Run relevant tests, lint, and build checks before requesting approval (here: `pnpm build`).
- Report which checks passed and which failed. **Never claim tests passed if they were not executed.** If tests cannot be executed, explain why.

### 4. Revision and Approval
- If the user requests changes after reviewing the diff, implement them, present the updated diff, and wait for another review.
- Commit/push/PR only when explicitly authorized (a "make a pull request of `<branch>`" instruction authorizes all three for that branch). Never merge without a separate explicit approval.
- Code implementation and code review are separate steps — implementation finishing is **not** task completion until the user approves the diff.

### 5. Final Response (after implementation)
1. Summary of changes.
2. List of modified and created files.
3. Important implementation details.
4. Test and validation results.
5. Known issues or remaining work.
6. Confirmation that changes are ready for manual Git diff review.

---

## Adding Features (after "go")

**New page:** plan first (including the branch question — see Git Workflow) → create `src/app/<route>/page.tsx` (App Router) → build only from `@/components/ui` → follow `docs/design.md` → add nav entry in `layout/app-sidebar.tsx` (ask if sidebar edit is needed) → `pnpm build`.

**New database model/field:** plan first → edit `prisma/schema.prisma` → `pnpm db:migrate` → DB access in server code only → `pnpm build`.

**New common UI component:** ask first (protected) → add wrapper in `src/components/ui/` + export in `index.ts` → showcase it on `/ui` → `pnpm build`.

**Audit/scoring logic:** deterministic TypeScript functions (unit-testable), scoring weights in one constants file, LLM used only for comment classification with caching, verbatim evidence pulled from stored source text.

---

## Notes

- `prompt.json` (repo root) mirrors the mandatory workflow rules in this file, and its top-level `"prompt"` field may hold the user's current task. The user may send/attach `prompt.json` **every time, once, or only sometimes**: **if its contents are already in your context, follow them directly without re-reading the file; if you are not aware of its contents in context, you MUST read `prompt.json` from the repo root before starting any task and always follow its instructions.** Use the `"prompt"` field as the task only when it is non-empty (e.g. in an attached copy) — an empty field never overrides the user's chat instruction. When both files apply, follow the `prompt.json` workflow + this `AGENTS.md` for project details.
- Docker is used **only** for local PostgreSQL (`docker-compose.yml`). No other infra without asking.
- The `/ui` preview page is a development showcase — remove or hide it before production launch.
