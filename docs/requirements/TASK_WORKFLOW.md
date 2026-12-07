# Task Workflow — Client-Facing Build (Section-wise)

| Attribute | Details |
| --- | --- |
| Companion document | `CLIENT_FACING_PRD.md` in this folder |
| Base requirements | `PRD_ AI Influencer Vetting & Purchase-Intent Auditor.pdf` |
| Date | 2026-12-07 |
| How to use | Work **one section at a time**. For every section: present plan → branch question → wait for “go” → implement → `pnpm build` → 6-part final summary → manual diff review. |

## Global rules for every section (from `prompt.json` + `AGENTS.md`)

1. **Plan first, wait for “go”.** No code edits before the user approves the section plan.
2. **Branch per section:** ask first (propose `feat/<slug>`); solo shortcut “pull latest main, make a branch named `<name>`” then “make a pull request of `<name>`” = commit+push+PR authorization. Merge always separate.
3. **Protected areas — ask before touching:** `src/components/ui/`, `src/lib/`, `src/app/providers.tsx`, `src/components/layout/`. If a section needs a new common UI wrapper (Select, Dialog, Table, Alert, Progress…), that sub-step is asked and showcased on `/ui` first.
4. **UI rules:** import only from `@/components/ui`; never `@material-tailwind/react` in features; follow `docs/design.md`; verdict chips HIRE green / CAUTION amber / SKIP red; zero horizontal page overflow (tables scroll only inside their container).
5. **No fake data** on shipped pages — real loading/empty/error states only. Demo/sample belongs on `/ui` or clearly-labelled samples.
6. **Product rules:** deterministic scoring in code (one constants file); LLM (if ever) only classifies comments, cached; evidence quotes **verbatim**, commenters anonymised; Low Data Confidence instead of fake scores; Prisma server-side only, multi-table writes in `$transaction()`, safe migrations only.
7. **Verify:** `pnpm build` green before done. Playwright/browser tests only when the user explicitly says “test”.
8. **pnpm only.** Never stop/kill a running `pnpm dev` without permission.

## Dependency map (why this order)

```text
S0 Docs ──► S1 Public home ──► S2 Auth ──► S3 Dashboard shell ──► S4 Business profile
                                                              │
                                                              ▼
                    S8 Export ◄── S7 Report/History ◄── S6 Analysis engine ◄── S5 Creator audit input (MVP manual data)
                                      │
                                      └──► S7A Admin dashboard (needs S2 roles + real client/audit activity from S4–S7)
                                                              │
                              S9 Bulk + Comparison (Phase 2) ─┘  └──► S10 Automated fetch research (Phase 3 gate)
```

Reason: the home page sells the product with zero risk; auth + ownership must exist before any per-user data (S4/S5) can be built safely; the manual-data audit (S5+S6) proves the core value before any scraping investment.

---

## S0. Documentation foundation — THIS branch (`docs/client-facing-prd-task-workflow`)

**Goal:** paper plan approved before any feature code.
**Scope limits:** docs only — no `src/`, no Prisma, no package changes.

- [x] Create `docs/requirements/CLIENT_FACING_PRD.md`
- [x] Create `docs/requirements/TASK_WORKFLOW.md` (this file)
- [ ] Owner confirms open decisions in PRD §12 (weights, login method, sample report, pricing, language)
- [ ] Owner reviews diff; later “make a pull request of `docs/client-facing-prd-task-workflow`” if he wants it on GitHub

**Acceptance:** both files readable by a non-technical reviewer; original PDF untouched; `pnpm build` unaffected/still green.

---

## S1. Public portfolio home page

**Goal:** replace the setup placeholder at `/` with a client-facing portfolio page (no login needed).

### S1.1 Layout separation (sub-section)
- [ ] Decide public shell vs app shell: public pages (home, login, signup) must not show the dashboard Drawer/sidebar.
- [ ] `src/components/layout/` is protected → ask first if the shell split touches it. Likely route-group approach `(public)` vs `(dashboard)` — confirm in the section plan.

### S1.2 Page sections (build in this order)
- [ ] Header/nav (How it works · What we check · Example · FAQ · Login · Get started)
- [ ] Hero + CTAs (→ `/signup`, anchor to How it works)
- [ ] How it works — 3 steps with icons
- [ ] What we check — 6 cards (buyer intent, fake engagement, brand safety, niche fit, sponsored performance, responsiveness)
- [ ] Verdict explainer — HIRE/CAUTION/SKIP cards using `Chip`
- [ ] Example report preview — clearly labelled sample layout (PRD decision §12.3)
- [ ] Who it is for — 3 persona cards
- [ ] FAQ (accordion needs a UI wrapper → ask first if used; simple stacked cards avoid it)
- [ ] Final CTA + footer

### S1.3 Responsive / a11y checks
- [ ] 375px / 768px / 1024px: no horizontal overflow; CTAs reachable; touch targets ≥ 32px.

**Files likely touched:** `src/app/page.tsx` (or route-group move), maybe `src/components/layout/*` **only with permission**.
**UI components needed:** existing `Button, Card, Chip, Typography` — likely sufficient.
**Acceptance:** visitor understands product + reaches signup in ≤2 clicks; no fake stats/testimonials; build green.

---

## S2. Authentication (login gate)

**Goal:** users sign up/log in; `/dashboard/*` is login-only.

### S2.1 Decision gate (ask first)
- [ ] Auth approach: Auth.js/NextAuth credentials (+ optional Google) vs custom session. Record choice in PRD §12.2 outcome. New dependency = its own “go”.

### S2.2 Data changes (separate migration step)
- [ ] Add `User` (+ provider/session tables if the chosen lib needs them), incl. `role` (`USER`/`ADMIN`), account `status`, and `lastActiveAt` — needed by the admin dashboard (S7A). Seed the first `ADMIN` (platform owner) securely via environment/seed script; never hardcode credentials.
- [ ] Add `userId` ownership to `BrandProfile`, `Campaign`, `Audit`.
- [ ] Safe migration only (`pnpm db:migrate --name add_user_ownership`); never edit generated client/migration SQL by hand.

### S2.3 Pages + protection
- [ ] `/signup`, `/login` pages from `@/components/ui` (Input error-string + helperText pattern; controlled inputs).
- [ ] Server-side session check + route protection for `/dashboard/*` (redirect to `/login`).
- [ ] Logout action in dashboard header/menu (sidebar change = protected shell → ask).

**Acceptance:** signup→login→logout works; logged-out `/dashboard` redirects; passwords hashed; one user cannot fetch another’s rows (server filters by `userId`); a `USER` account cannot open any `/admin/*` route (server-side role check — only `ADMIN` can).
**Verification:** `pnpm db:generate` + `pnpm build`; no Playwright unless user says “test”.

---

## S3. Dashboard shell + overview

**Goal:** logged-in area skeleton with real empty states.

- [ ] Dashboard layout (header user menu, nav) — protected `layout/` permission likely needed.
- [ ] `/dashboard` overview: quick actions, counts (brands/audits/hired), recent audits list.
- [ ] Empty states with icon + headline + primary action (no mock numbers).

**Depends on:** S2. **Acceptance:** new user lands on a clean, honest dashboard; all counts come from the DB.

---

## S4. Business / Brand profiles (user fills their business data)

**Goal:** CRUD for the brief that every audit is judged against.

### S4.1 List + create/edit form
- [ ] `/dashboard/brands` list (name, category, updated date; empty state → “Create your first brief”).
- [ ] Create/edit form fields per PRD §7.2: name*, category*, target audience*, product description, tone, taboo topics, competitors, website/socials.
- [ ] Quick-start niche templates (Fashion, Beauty, Tech, Food, Fitness) prefill category/tone/audience hints.
- [ ] `tabooTopics`/`competitors` stored as string arrays (existing schema fields).

### S4.2 Component sub-section (ask-first likely)
- [ ] Tone/category **Select** wrapper in `src/components/ui/` + showcase on `/ui` (protected → explicit permission).
- [ ] Delete = confirmation **Dialog** (Phase D wrapper → ask first). Never `window.confirm()`.

### S4.3 Server layer
- [ ] Server actions/repository under `src/server/`; every query filtered by `userId`; validation with clear inline errors.

**Depends on:** S2 (ownership), S3 (shell). **Acceptance:** user can create two brands (e.g. two agency clients), edit taboo topics, delete with confirmation; data survives reload; build green.

---

## S5. Creator audit input (MVP: manual public data)

**Goal:** one creator per audit; honest MVP data source (PRD fallback).

### S5.1 Single-creator form (`/dashboard/audits/new`)
- [ ] Pick business profile (Select), platform Instagram/Facebook, profile URL/handle (format validation), audit window 10/15/30 posts.
- [ ] Data entry modes (MVP):
  - Paste captions+comments text block, **or**
  - Upload CSV/JSON export of public posts/comments (file handling rules + size limits defined in section plan).
- [ ] Clear helper text: “Paste the creator’s recent public captions and comments — we analyse exactly this text.” + privacy note (commenter names are stripped automatically).

### S5.2 Raw-input storage (sub-section)
- [ ] Store normalised posts/comments verbatim (anonymised commenter names) linked to the audit — schema addition planned separately (PRD §8).

**Depends on:** S4. **Out of scope here:** automatic profile fetching (→ S10), bulk upload (→ S9).
**Acceptance:** submitting sample real text creates a queued/ready audit record; too-short input is rejected or later flagged Low Data Confidence — never silently scored.

---

## S6. Analysis engine (deterministic — the brain)

**Goal:** raw text → classifications → dimension scores → verdict → deal advice. Pure TypeScript, unit-testable, no LLM score.

### S6.1 Scoring constants (sub-section)
- [ ] ONE constants file (location agreed in plan; `src/lib/` is protected → ask): weights `35/30/20/15` (pending PRD §12.1 confirmation), thresholds 75/50, sponsor-saturation warning >40%, purchase-intent bands (10%+ → 90–100; 3–9% → 60–89; <2% → <40), freshness 7 days.

### S6.2 Comment classification
- [ ] Rule sets for the 4 buckets (PRD §7.5) incl. emoji-only/repeat-phrase spam and giveaway (“tag 3 friends”) detection.
- [ ] Multilingual buying phrases: EN + Banglish/Hinglish/Spanglish (`dam koto?`, `inbox check`, `link pls`, …) — phrase table reviewed before shipping.
- [ ] (Optional later) LLM only for ambiguous comments, structured JSON only, cached by comment hash. Scoring stays in code.

### S6.3 Dimension calculations
- [ ] Authenticity % (genuine share, pod/giveaway adjustments, engagement consistency — flag one-hit-viral outliers).
- [ ] Purchase Intent % + Creator Responsiveness (buyer questions answered by creator %) .
- [ ] Niche Fit % vs business brief keywords/category.
- [ ] Brand Safety PASS/WARNING/FAIL + critical-flag list (taboo topics, scam/profanity risk, direct competitor promotion, undisclosed ads).
- [ ] Sponsored-vs-organic comparison + sponsor saturation %.
- [ ] Composite → verdict with critical-flag override; Low Data Confidence gate (minimum comment/caption counts defined in plan).

### S6.4 Evidence + Deal Advisor
- [ ] Evidence Locker payload: top buyer-intent quotes, spam examples, flagged captions — verbatim substrings of stored input (automated check: every quote must be found in source text).
- [ ] Deal rules: high authenticity+intent → Flat Fee; strong fit/mixed intent → Hybrid/Affiliate; emerging/uncertain → Gifting test; low intent/high spam → Skip. Plus estimated authentic reach + 2–3 negotiation points generated from audit facts only.

**Acceptance:** hand-checked example datasets produce the expected verdict bands; quotes verify 100% against source; no score path calls an LLM. Examples are test fixtures in code/tests, never fake data on shipped pages.

---

## S7. Audit report, history, campaigns

**Goal:** the decision screen users actually judge the product by.

### S7.1 Report page (`/dashboard/audits/[id]`)
- [ ] Fixed order per `docs/design.md` §5 (verdict header → breakdown bars/cards → Deal Advisor → Evidence Locker → warnings → actions).
- [ ] Progress state while analysing (Button `loading` + progress indicator — Progress wrapper ask-first if needed).
- [ ] Actions: Re-audit, Save to Campaign, Export (→ S8).

### S7.2 History + campaigns
- [ ] `/dashboard/audits` list: creator, platform, brand, verdict chip, score, date, stale badge (>7 days), status tag.
- [ ] Campaign folders CRUD-lite: create folder, assign audits, status Shortlisted/Contacted/Hired/Rejected.
- [ ] Re-audit compares new vs previous score (history list per audit).

**Depends on:** S6. **Acceptance:** report readable in <2 minutes; every number traceable to S6 output; stale audits visibly flagged.

---

## S7A. Admin dashboard — platform owner only (`/admin/*`)

**Goal:** the sole maintainer (role `ADMIN`) sees total registered clients and how each client is working. Clients never access this area.

### S7A.1 Role protection (sub-section — do first)
- [ ] Server-side `ADMIN` role check on **every** `/admin/*` page, server action, and query (never rely on hiding menu links). `USER` accounts are denied/redirected; logged-out visitors go to `/login`.
- [ ] First admin seeded securely (env/seed script in S2.2); no hardcoded credentials, no admin secrets in `.env.example` beyond variable names.
- [ ] Admin nav entry shown only for `ADMIN` users — sidebar/header is protected `layout/` → permission asked in this section’s plan if touched.

### S7A.2 Platform overview (`/admin`)
- [ ] Real DB counts only: total registered clients, active clients (definition fixed in section plan, e.g. `lastActiveAt` within 30 days), total business profiles, campaigns, audits, audits today, Hire/Caution/Skip breakdown.
- [ ] Honest empty states on a fresh platform (zeros, “No clients yet”) — never hardcoded/demo numbers.

### S7A.3 Clients list + client activity (`/admin/clients`, `/admin/clients/[id]`)
- [ ] Searchable clients table: name, email, registered date, last active, #businesses, #campaigns, #audits, last audit date + verdict `Chip`.
- [ ] Client detail = “how this client is working”: account basics, their business profiles, campaign/audit history (creator, verdict, score, date).
- [ ] Never expose passwords, password hashes, session tokens, or secrets in any admin view, export, or log. Evidence stays anonymised exactly as in client reports.

### S7A.4 Platform-wide audits (`/admin/audits`)
- [ ] Recent audits across all clients: creator, platform, owning client, verdict, score, date; basic platform/verdict filtering if the Table wrapper supports it.

### S7A.5 Component sub-section (ask-first likely)
- [ ] Clients/audits tables need the Phase D **Table** wrapper in `src/components/ui/` + showcase on `/ui` (protected → explicit permission). Tables scroll only inside `overflow-x-auto` containers; verdicts always coloured `Chip`s.

**Depends on:** S2 (roles/ownership), S3 (shell patterns), S4+S7 (real business/audit activity to display).
**Out of MVP scope here:** activate/deactivate/delete client accounts (Phase 2, confirmation-dialog sub-step), admin action audit-log, multiple admin roles.
**Files likely touched (later section, not docs):** `src/app/admin/**` (or agreed route group), `src/server/` admin read queries, `src/components/layout/*` only with permission.
**Acceptance:** admin logs in and sees counts that match the database; client search finds a registered user and shows their real businesses/audits; a `USER` account cannot open `/admin/*` by URL or via any API/query path; no page shows fake numbers or secrets.
**Suggested branch when implemented:** `feat/admin-dashboard`

---

## S8. Export & sharing

- [ ] **MVP:** Markdown brief download (verdict, breakdown, evidence, deal advice; anonymised) + “Copy summary” button.
- [ ] **Phase 2:** PDF export (needs a PDF approach decision + plan; keep server-generated).
- [ ] Compare-export when S9 lands: single table brief for client sign-off.

**Acceptance:** exported file opens cleanly, quotes match report exactly, no commenter usernames anywhere.

---

## S9. Phase 2 — Bulk shortlist + comparison matrix

### S9.1 Bulk input
- [ ] Paste up to 20 handles or CSV upload inside a campaign; queue processing with per-creator failure isolation (one bad creator never fails the batch).

### S9.2 Comparison matrix (`/dashboard/campaigns/[id]/compare`)
- [ ] Table wrapper (protected UI → ask first; showcase on `/ui`): 2–5 creators × verdict/composite/authenticity/buyer-intent/saturation/red flags/deal type; winner cell highlight + legend; scrolls only inside its container.

**Acceptance:** agency flow works end-to-end: upload 10 → filter SKIP → compare top 3 → export winner brief.

---

## S10. Phase 3 gate — Automated profile fetching (research first, code later)

- [ ] Research spike **doc only first**: official APIs/platform terms, legal/ToS risk, reliability, cost. No scraping code without a separate “go” on findings.
- [ ] If approved: fetch Instagram/Facebook public profile/posts/comments behind the same S5 input interface (engine unchanged), with rate-limit safety and manual-upload fallback retained.
- [ ] Later candidates: historical trend tracking, re-audit alerts for hired ambassadors, Reels/video analysis.

**Acceptance for the spike:** written recommendation with risks + cost; owner decides go/no-go before any implementation section exists.

---

## S11. Release/QA checklist (applies to every section, final gate for Phase 1)

- [ ] `pnpm build` green (lint + types) — reported honestly, never claimed without running.
- [ ] No direct `@material-tailwind/react` imports in features; protected areas untouched (or explicitly approved + showcased).
- [ ] Mobile 375px: no horizontal overflow; verdict chips coloured everywhere.
- [ ] Evidence quotes verbatim; commenters anonymised; per-user data isolation spot-checked.
- [ ] Admin routes server-side role-checked (`ADMIN` only); no password/hash/secret exposed in any admin view.
- [ ] Loading/empty/error states present; zero fake data on shipped pages.
- [ ] Browser/Playwright verification **only** if the user explicitly says “test”; clean up `.playwright-mcp/` after.
- [ ] 6-part final summary + “ready for manual Git diff review”; commit/push/PR only on the user’s “make a pull request of `<branch>`”; merge only with separate approval.

---

## Suggested build order after S0 (one branch per section)

| Order | Section | Branch suggestion |
| --- | --- | --- |
| 1 | S1 Public home | `feat/public-portfolio-home` |
| 2 | S2 Auth | `feat/auth-login` |
| 3 | S3 Dashboard shell | `feat/dashboard-shell` |
| 4 | S4 Business profiles | `feat/business-profiles` |
| 5 | S5 Audit input (manual) | `feat/creator-audit-input` |
| 6 | S6 Analysis engine | `feat/audit-engine` |
| 7 | S7 Report/history/campaigns | `feat/audit-report` |
| 8 | S7A Admin dashboard | `feat/admin-dashboard` |
| 9 | S8 Markdown export | `feat/report-export` |
| 10 | S9 Bulk + comparison | `feat/bulk-compare` |
| 11 | S10 Fetch research spike | `docs/profile-fetch-research` |
