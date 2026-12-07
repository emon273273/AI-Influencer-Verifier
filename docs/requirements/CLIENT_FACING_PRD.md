# Client-Facing PRD — AI Influencer Vetting & Purchase-Intent Auditor

| Attribute | Details |
| --- | --- |
| Product name | AI Influencer Vetting & Purchase-Intent Auditor |
| Document | Client-facing product requirements (Version 2.0 draft) |
| Date | 2026-12-07 |
| Source requirements | `PRD_ AI Influencer Vetting & Purchase-Intent Auditor.pdf` in this folder |
| Target platforms | Instagram, Facebook |
| Status | Draft for owner review — this branch is **docs only**, no feature code |

> This document rewrites the PDF PRD into a clear client-facing product plan:
> a public portfolio home page, login, a private dashboard where a logged-in
> user fills in their business data + a creator and gets an evidence-backed
> answer to one question — **“Is this influencer suitable to run an ad for my business?”** —
> plus a separate **admin dashboard** where the platform owner sees all registered
> clients and how each client is using the product.

---

## 1. Problem in simple words

Small businesses and agencies waste money on influencers who look popular but
sell nothing. Follower counts and likes can be fake (bots, engagement pods,
giveaway loops). Checking a creator by hand takes 30–60 minutes: reading posts,
reading comments, checking past ads, checking competitors.

**Example:** A skincare shop owner finds a Facebook creator with 80k followers.
Are her followers actually asking “price?”, “link pls?”, “how to order?” — or
only leaving “nice pic 🔥” spam? Did she recently promote a rival cream?
This product answers those questions with real quoted evidence, in minutes.

## 2. Product promise

> Give us your business brief and a creator’s public data. We tell you
> **HIRE / CAUTION / SKIP**, why, with the exact comments and captions as proof,
> plus a fair deal suggestion (flat fee, affiliate/commission, or gifting only).

## 3. Target users

| Persona | What they need |
| --- | --- |
| D2C brand owner / e-commerce marketer | Fast, trustworthy vetting before paying a micro-influencer ($50–$1,000/post) or sending PR products |
| Boutique agency manager | Audit shortlists of 10–20 creators for several clients, share client-ready reports |
| Freelance social media manager | Objective data + fair-price guidance to justify recommendations and negotiate rates |

## 4. Product areas (three zones)

```text
PUBLIC WEBSITE (no login)          AUTH                 CLIENT DASHBOARD (USER)       ADMIN DASHBOARD (ADMIN only)
─────────────────────────          ────                 ───────────────────────       ─────────────────────────────
/  Portfolio home page      ──►    /login          ──►  /dashboard  Overview    ──►   /admin  Platform overview
   hero, how it works,             /signup              /dashboard/brands             /admin/clients  All clients
   what we check, sample           /logout              /dashboard/audits             /admin/audits   All audits
   report, FAQ, CTA                                     /dashboard/campaigns
                                                       /dashboard/settings
```

Rules:

- The home page is a **portfolio/marketing page**. Anyone can view it. Its job is to explain the product and bring the visitor to login/signup.
- **Using the product requires login.** Audit features are never public.
- After login the user lands in their **own dashboard**. One user never sees another user’s brands, audits, or campaigns.
- A separate **admin dashboard** (`/admin/*`) exists only for the platform owner (role `ADMIN`). It shows platform-wide numbers and every client’s activity (see §7.10). Normal clients can never open it.

## 5. Public portfolio home page (`/`)

The current home page is a setup placeholder. It will be replaced entirely.

| Section | Content (plain language) |
| --- | --- |
| Header | Product name/logo, links: How it works, What we check, Example report, FAQ — and **Login** + **Get started** buttons |
| Hero | Headline (“Know if an influencer will actually sell for your business”), one-line explanation, primary CTA “Start free audit” → signup, secondary CTA “See how it works” |
| How it works (3 steps) | 1. Fill your business brief 2. Add the creator 3. Get Hire/Caution/Skip with proof |
| What we check | Buyer intent in comments · Fake/bot engagement · Brand safety & competitor conflicts · Niche fit · Past sponsored-post performance · Creator replies to buyers |
| Verdict explanation | HIRE (green) 75–100 · CAUTION (amber) 50–74 · SKIP (red) below 50 or any critical safety flag |
| Example report preview | A clearly labelled **sample illustration** of the report layout (verdict header, score bars, evidence quotes). Must be labelled “Sample” — never presented as a real audit |
| Who it is for | Brand owners, agencies, freelance managers (short cards from §3) |
| FAQ | Is login needed? Which platforms? Where does creator data come from? Is my data private? How fresh is an audit? |
| Final CTA + Footer | “Check your next influencer” → signup. Footer: product name, small nav, copyright |

Home page rules:

- No fake statistics, fake testimonials, or fake customer logos.
- Mobile-first, zero horizontal overflow, touch targets ≥ 32px (44px preferred), per `docs/design.md`.
- Built only from `@/components/ui` primitives; if a needed component is missing, ask first (protected common UI rule).

## 6. Authentication

| Requirement | MVP behaviour |
| --- | --- |
| Sign up | Email + password (minimum rules + inline field errors) **or** Google — *owner decision, see §12* |
| Log in / log out | Session-based login; logout from dashboard header/menu |
| Roles | `USER` = normal client. `ADMIN` = platform owner (the sole maintainer) — the only role allowed in `/admin/*`. The first admin account is seeded securely (environment/seed script), never hardcoded credentials in code |
| Protected area | Every `/dashboard/*` route requires login; logged-out visitors are redirected to `/login`. Every `/admin/*` route additionally requires the `ADMIN` role, checked on the server for every page and query — a client opening `/admin` is denied/redirected |
| Passwords | Stored only as secure hashes — never plain text, never logged |
| Account data | Name, email, created date. Password reset can be a Phase 2 addition |

## 7. Private dashboard

### 7.1 Dashboard overview (`/dashboard`)

- Welcome + quick actions: “New audit”, “New business profile”.
- Simple counts from the user’s **real** data: business profiles, audits run, creators hired/shortlisted.
- Recent audits list (creator, verdict chip, score, date) with empty state: “No audits yet — Run your first audit”.
- If audit data is older than 7 days it is marked “Stale — Re-audit”.

### 7.2 Business / Brand profile — the “fill your data” step

Reusable per user (an agency keeps one profile per client). Fields:

| Field | Required | Notes |
| --- | --- | --- |
| Brand / business name | Yes | e.g. “Glow Skin BD” |
| Product category / niche | Yes | e.g. Beauty & Skincare (quick-start templates: Fashion, Beauty, Tech, Food, Fitness) |
| Product description | No | What exactly is being sold |
| Target audience | Yes | e.g. “Women 18–30 in Bangladesh, budget skincare buyers” |
| Desired tone | No | e.g. Friendly, premium, funny — common UI Select needed later |
| Restricted / taboo topics | No | e.g. politics, gambling, profanity (list input) |
| Direct competitors | No | Competitor brand names/handles (list input) — used for conflict detection |
| Business website / social links | No | Optional context |

Behaviour: create / edit / delete (delete always needs a confirmation dialog — never `window.confirm()`), list with search-by-name basics, inline validation errors under fields.

### 7.3 Creator audit input — the “add the influencer” step

**Single creator audit (MVP):**

1. Choose a saved business profile (or create one inline).
2. Enter creator platform: **Instagram** or **Facebook**.
3. Enter creator profile URL or handle (validated format).
4. Choose audit window: last 10 / 15 / 30 posts.
5. Provide the creator’s public post data (MVP source — see §7.4).

**Bulk shortlist (Phase 2):** paste up to 20 handles or upload CSV; each becomes its own audit in a campaign.

### 7.4 Where creator data comes from (important MVP honesty)

Facebook/Instagram restrict automated profile fetching. The PDF itself requires a fallback, so MVP works like this:

| Source | MVP | Later |
| --- | --- | --- |
| Creator profile link/handle | Yes — identifies the creator | Yes |
| Recent captions + comments | User pastes text **or uploads CSV/JSON export** of public posts/comments | Automated fetch research spike (platform rules/legal check first) |
| Follower count etc. | Entered/visible from the pasted data where available | Automated fetch |

If too little data is provided, the report shows **Low Data Confidence** instead of inventing a score.

### 7.5 Analysis engine (what the score is based on)

Deterministic TypeScript decides everything. No LLM free-form scoring.

1. **Normalise + anonymise:** strip individual commenter usernames before storage display and in all exports. Store source text exactly as given.
2. **Classify every comment** into one of 4 buckets:
   - **High Purchase Intent** — “price?”, “link pls”, “dam koto?”, “inbox check”, “how to order?”, sizing/shipping questions (English + Banglish/Hinglish/Spanglish slang).
   - **Genuine Engagement** — real questions, stories, authentic praise.
   - **Generic / Bot / Pod Spam** — emoji-only, “nice pic”, “follow back”, repeated copy-paste praise.
   - **Negative** — complaints, skepticism, backlash about past promoted products.
   Rule-based first; an LLM may only classify ambiguous comments later, with caching by comment hash.
3. **Score dimensions** (weights — see decision in §12, one constants file, never duplicated magic numbers):
   - Audience Authenticity — spam/pod/giveaway-adjusted genuine engagement.
   - Purchase Intent Strength — share of buyer comments (10%+ scores 90–100; 3–9% scores 60–89; under 2% scores below 40) boosted by creator replies to buyers.
   - Niche & Brand Fit — posts/bio/audience talk vs the business brief.
   - Brand Safety & Ad Health — controversies, profanity/scam risk, competitor promotions, sponsor saturation (>40% sponsored = warning).
4. **Verdict:** HIRE 75–100 · CAUTION 50–74 · SKIP below 50 **or any critical safety flag** (critical flags override the number).
5. **Extras:** creator responsiveness score, sponsored-vs-organic comparison, estimated authentic reach, recommended deal (Flat Fee / Hybrid-Affiliate / Gifting only / Skip) with 2–3 negotiation talking points grounded in the audit.

### 7.6 Audit report page

Fixed order (per `docs/design.md` §5): verdict header (creator, platform, followers, date, big verdict chip, composite score) → score breakdown → Deal Advisor → **Evidence Locker** (3–5 verbatim buyer-intent quotes, spam examples, flagged captions/competitor mentions — exact source text, never fabricated or paraphrased) → warnings (Low Data Confidence, sponsor saturation, stale data) → actions (Export, Re-audit, Save to Campaign).

Verdict colours everywhere: **HIRE green, CAUTION amber, SKIP red** — never plain text.

### 7.7 Campaigns, history, re-audit

- Organise audits into campaign folders (e.g. “Eid Sale 2026 Shortlist”) with status tags: Shortlisted / Contacted / Hired / Rejected.
- Full audit history per creator; instant view of saved reports (no forced re-run).
- One-click **Re-audit** refreshes data; score history over time.
- Freshness: audits older than 7 days are flagged stale.

### 7.8 Comparison matrix (Phase 2)

Select 2–5 audited creators in one campaign → one table: verdict, composite, authenticity %, purchase-intent %, sponsor saturation %, red flags, deal type. Best per metric highlighted.

### 7.9 Exports & sharing

- MVP: **Markdown export** + copy-summary for email/WhatsApp.
- Phase 2: clean **PDF export** for client sign-off.
- All exports: verbatim quotes only, commenter names anonymised.

### 7.10 Admin dashboard — platform owner only (`/admin/*`, role `ADMIN`)

The admin (sole maintainer) needs to run the business side of the platform:
see how many clients registered and how each client is working. This is **not**
part of the client dashboard and is never visible to clients.

**Example:** Admin opens `/admin` → “128 clients registered · 3 business profiles
today · 12 audits today” → opens a client → “Registered 2 Jan · last active today ·
3 businesses · 9 audits (4 Hire, 3 Caution, 2 Skip)”.

| Admin page | What it shows (real DB data only) |
| --- | --- |
| `/admin` Overview | Total registered clients, active clients (logged in recently — definition fixed in the section plan), total business profiles, total campaigns, total audits, audits today, Hire/Caution/Skip breakdown |
| `/admin/clients` | Searchable clients table: name, email, registered date, last active, counts of businesses/campaigns/audits, last audit date + verdict chip |
| `/admin/clients/[id]` | One client’s activity: account basics, their business profiles (name/category), campaign/audit history with verdicts and dates — so the owner can see how that client is using the product |
| `/admin/audits` | Recent audits across **all** clients (creator, platform, verdict, score, date, owning client), filterable at least by platform/verdict later |

Admin rules:

- **Server-side role check on every admin page and query.** Hiding a menu link is never the protection.
- Admin sees activity/metadata and the same anonymised evidence as reports — **never passwords, password hashes, sessions, or secrets**.
- MVP admin is **read-only** (numbers, lists, client activity). Deactivating/deleting client accounts is a Phase 2 control with confirmation dialogs (see §12 decision 6).
- Counts must come from the database — no hardcoded or fake numbers; a brand-new platform honestly shows zeros/empty states.

## 8. Data needed later (schema changes — separate planned steps, not this branch)

Current schema (`BrandProfile, Campaign, Creator, Audit`) has no owner and nowhere to store raw posts/comments. Later, each with its own plan + safe migration:

- `User` model (incl. `role` USER/ADMIN, account `status`, `lastActiveAt` for the admin dashboard) + `userId` ownership on BrandProfile/Campaign/Audit (auth choice decides session tables).
- Raw input storage for audits (posts/captions/comments as collected, e.g. an `AuditInput`/JSON evidence structure) so quotes can be verified verbatim.
- Optional cached classification by comment hash.

## 9. Non-functional requirements

- **Speed target:** single audit under ~45 seconds end-to-end (MVP with uploaded data should be far faster).
- **Zero/low AI cost:** rule-based classification first; free-tier LLM only for ambiguous comments, cached.
- **Evidence accuracy:** 100% of quoted comments/captions must exist exactly as collected.
- **Privacy/ethics:** only publicly available profile data; anonymise commenters everywhere.
- **Usability:** a non-technical marketer understands the verdict + reason in under 2 minutes.
- **Mobile-first** layouts; **pnpm only**; `pnpm build` green before any task is called done.

## 10. Release phasing

| Phase | Goal | Includes |
| --- | --- | --- |
| **Phase 0 (this branch)** | Paperwork first | This PRD + `TASK_WORKFLOW.md` section-wise plan |
| **Phase 1 — Client-facing MVP** | Usable product end-to-end | Portfolio home page, login/signup, protected dashboard, business profile CRUD, single-creator audit with manual data input, deterministic scoring, report + Evidence Locker, Markdown export, history, **basic read-only admin dashboard** (platform stats + client list/activity) |
| **Phase 2 — Agency workflow** | Shortlist → decision → client sign-off | Bulk CSV/paste audits, campaigns polish, comparison matrix, PDF export, deal advisor polish, password reset, admin account controls (activate/deactivate) with confirmation dialogs |
| **Phase 3 — Automation** | Less manual data entry | Automated public-profile fetching (after platform/legal research), trend tracking, re-audit alerts, video/Reels analysis |

## 11. Acceptance highlights (detail in TASK_WORKFLOW.md)

- Visitor with no login can fully understand the product on `/` and reach signup in ≤ 2 clicks.
- Logged-out access to any `/dashboard/*` URL redirects to login.
- User can create a business profile, submit one creator with captions/comments, and see a Hire/Caution/Skip report whose every quote matches the submitted text exactly.
- No page shows fake/mock data; empty and error states are real and helpful.
- A normal client account cannot open any `/admin/*` page (server-side role check), the admin overview/client counts match the database, and no admin page ever shows passwords or hashes.

## 12. Open decisions for the owner (confirm before Phase 1 coding)

1. **Score weights:** PDF contains both `35/30/25/10` and `35/30/20/15`. Recommendation: adopt **`35 Authenticity / 30 Purchase Intent / 20 Niche Fit / 15 Brand Safety & Ad Health`** (the detailed second table) in one constants file.
2. **Login method:** email+password only for MVP, or also Google sign-in from day one?
3. **Homepage example report:** labelled sample illustration OK, or keep the home page purely descriptive?
4. **Pricing section** on the home page in MVP, or later?
5. **Language:** English UI only for MVP (with Banglish/Hinglish understanding inside comment analysis), or bilingual UI later?
6. **Admin controls:** recommendation is **read-only admin in MVP** (stats, clients, activity); activate/deactivate client accounts in Phase 2. Confirm, or do you need deactivation in MVP?

## 13. Out of scope for MVP

Guaranteed automatic Facebook/Instagram scraping · payments/subscriptions ·
video/audio analysis · posting or messaging creators on the user’s behalf ·
team/multi-seat accounts · multiple admin roles/fine-grained admin permissions
(single owner-admin only for now).
