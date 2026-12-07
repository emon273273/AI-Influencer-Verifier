# Influencer Auditor — Frontend UI/UX Design System & Guidelines

**Location:** `docs/design.md`
**Target Application:** AI Influencer Vetting & Purchase-Intent Auditor (Instagram/Facebook creator vetting)
**Target Audience:** Frontend Developers, UI Engineers, AI Agents
**Version:** 1.0.0

> [!IMPORTANT]
> **MANDATORY:** All UI/UX work, component creation, mobile responsiveness, forms, buttons, and status styling MUST follow this document. Any agent must read it (and `AGENTS.md`) before writing UI code. Components come from `@/components/ui` — the common UI layer wrapping Material Tailwind. **Never edit `src/components/ui/` without asking the user first.**

---

## 1. Domain Context & UX Philosophy

This is a **decision tool**: a busy brand owner or agency manager opens a report and must decide **Hire / Caution / Skip** in under 2 minutes, trusting the evidence.

1. **Verdict first, evidence second.** Every report leads with the verdict + composite score, then the score breakdown, then verbatim evidence. Never bury the decision in charts.
2. **Proof over decoration.** Real quoted comments/captions (Evidence Locker) are the product's credibility. Present them clearly, exactly as collected, with commenter names anonymized.
3. **Plain language for non-technical marketers.** Labels like "Buyer questions", "Fake-looking comments", "Posts about this product" beat jargon like "engagement velocity".

---

## 2. Applied UX Principles

### 2.1 Affordances (Don Norman)
- A button must look clickable; inputs must look editable. No ambiguous text-links for primary actions.
- Prevent errors: disable unavailable actions (e.g. "Run Audit" with no creator entered), show inline field errors instead of submitting bad data.
- Destructive actions (delete brand/campaign/creator) always need an explicit confirmation dialog. Never `window.confirm()`.

### 2.2 Scan, don't read (Steve Krug)
- Reports use visual anchors: big verdict badge, score bars, status chips, mono-style quotes for evidence.
- Button labels are action verbs: "Run Audit", "Save Brand Profile", "Export PDF" — never "OK"/"Submit"/"Proceed".

### 2.3 Hierarchy first, color second (Refactoring UI)
- Establish hierarchy with size/weight/spacing before color. Reserve color for meaning (see §4.2).
- Consistent spacing scale: form gaps `space-y-4`/`gap-4`, section padding `p-4 sm:p-6`, buttons `px-4 py-2` (default).
- Subtle depth: light borders (`border-blue-gray-100` / gray-200) + soft shadows (`shadow-sm`); avoid heavy drop shadows.

### 2.4 Mobile first (Luke Wroblewski)
- Touch targets minimum 32px, 44px preferred on mobile.
- Layouts start `grid-cols-1`, scale at `sm:`/`lg:`. Critical actions (Run Audit, form submit) stay reachable in the thumb zone (bottom of forms/drawers on mobile).
- Sidebar navigation is a Drawer on all sizes (opens from the header menu button).

### 2.5 Visibility of status (Nielsen Norman)
- Audit runs show progress: `Button` with `loading` while running + a progress indicator; never leave the user guessing.
- Inline field errors appear directly under the field (`Input`/`Textarea` `error` prop, red `text-xs`).
- Success/failure feedback after saves, exports, and audits (toast or inline alert — Phase D).

---

## 3. Mobile Responsiveness Rules

Every page must work at 375px, 768px, and 1024px+.

### 3.1 Zero horizontal page overflow
- Page root/body must never overflow horizontally.
- Only dedicated data containers (tables) may scroll horizontally: wrap tables in `overflow-x-auto` with `min-w-full`; keep concise columns `whitespace-nowrap`, long text `truncate`.

### 3.2 Responsive grids
- Stats and score cards: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` (or 4).
- Forms: single column on mobile, `sm:grid-cols-2` for paired fields.

### 3.3 Drawer & dialogs
- Navigation Drawer slides from the left (Material Tailwind default) and closes on item tap.
- Future form drawers/dialogs: full-width on mobile, sticky action footer at the bottom so Submit/Cancel are always visible.

---

## 4. Component Standards (use `@/components/ui` only)

Import everything from `@/components/ui` (barrel). Feature code must **never** import `@material-tailwind/react` directly. If a needed component is missing from `ui/` (Select, Dialog, Table, Alert, Progress — Phase C/D), stop and ask to add a wrapper first.

### 4.1 Buttons — hierarchy

| Level | Component / variant | Usage | Example |
|---|---|---|---|
| Primary | `Button` (default filled) | Main action of the screen | "Run Audit", "Save Brand Profile" |
| Secondary | `Button variant="outlined"` | Secondary/cancel-level actions | "Cancel", "Export" (when not primary) |
| Ghost / row actions | `Button variant="text"`, `IconButton variant="text"` | Table-row quick actions, close buttons | View, Edit, Delete, Close (X) |
| Emphasis (sparingly) | `Button variant="gradient"` | One highlight action per screen max | "Export PDF" on a finished report |
| Destructive | `Button color="red"` + confirmation dialog | Delete actions only | "Delete Brand Profile" |

- Sizes: `sm` (compact toolbars/rows), `md` (default), `lg` (hero/primary page action).
- States: use `loading` prop for async actions (button disables automatically); `disabled` for unavailable actions.
- Icon-only buttons (`IconButton`) always need `aria-label`.

### 4.2 Status chips & verdict colors (semantic, never decorative)

Use `Chip` from `@/components/ui`:

| Meaning | Color | Examples |
|---|---|---|
| Success / hire | `green` | Verdict **HIRE**, status HIRED, PASS |
| Warning / caution | `amber` | Verdict **CAUTION**, status CONTACTED, sponsor saturation warning |
| Danger / skip | `red` | Verdict **SKIP**, critical brand-safety flag, FAIL |
| Neutral / info | `blue` or `blue-gray` | SHORTLISTED, tags, categories, "Soon" |
| Competitor / flagged | `red` outlined | Competitor mention tags in evidence |

Verdict display standard: **HIRE = green, CAUTION = amber, SKIP = red** — everywhere (reports, lists, comparison). Never show a verdict as plain unstyled text.

### 4.3 Cards

- Page sections and entity summaries use `Card` + `CardBody` (+ `CardHeader`/`CardFooter` when needed), `shadow-sm`, light border.
- One card = one topic (e.g. "Score Breakdown", "Evidence Locker", "Deal Recommendation").
- Card footers hold the card's actions (right-aligned buttons, `size="sm"`).

### 4.4 Forms

Forms are built only from the common UI primitives (`Input`, `Textarea`, and Phase C `Select`/`Checkbox`/`Switch`):

1. **Labels**: every field has a visible label. Required fields append `*` in the label text (e.g. `label="Brand Name *"`), with a "* Required" legend when a form mixes required/optional.
2. **Errors & hints**: pass `error="message"` (red text under the field, Material error styling) or `helperText="hint"` — never generic top-of-form alerts for field errors. The wrapper shows the error instead of the helper while an error exists.
3. **Controlled inputs**: always controlled (`value` + `onChange`); never leave `value={undefined}`.
4. **Grouping**: group related fields with a `Typography` sub-heading + a responsive grid (`grid gap-4 sm:grid-cols-2`); long-text fields span full width.
5. **Booleans**: use the Phase C `Switch` wrapper consistently — no one-off checkbox styles per page.
6. **Textarea ref caveat**: Material Tailwind forwards Textarea's ref to its container `<div>` (no `textareaRef`). Form libraries must control Textarea via `value`/`onChange` (e.g. React Hook Form `Controller`), not ref registration. `Input` forwards ref to the real `<input>` and supports normal ref registration.
7. **Submit footer**: Cancel (outlined/text) first, primary action ("Save Brand Profile") last; primary button uses `loading` while submitting.

### 4.5 Typography

Use `Typography` from `@/components/ui`: `h1` page title, `h2`–`h3` report section titles, `h5` card/section headings, default paragraph, `small` for hints/captions. Headings `color="blue-gray"`, body copy gray. Keep sentences short and plain (see §1).

### 4.6 Tables (Phase D wrapper — until then, ask first)

- Bulk shortlist results and the comparison matrix live inside `overflow-x-auto` containers.
- Verdict cells always render the colored `Chip` (§4.2), never plain text.
- Winner-highlighting in comparisons: subtle background (`bg-green-50`) + bold, with a legend.

### 4.7 Loading, empty & error states

- **Loading:** button `loading` for actions; skeletons/spinners for page data (Phase D `Spinner`); audit progress indicator during runs.
- **Empty:** never a blank page — icon + headline + one-line explanation + primary action (e.g. "No brand profiles yet — Create your first brief").
- **Error:** inline field errors for forms; a clear `Alert`-style message (Phase D) for page-level failures, with the failed action named.

---

## 5. Report Page Standard (product-specific)

Every audit report follows this order:

1. **Header:** creator handle + platform chip, follower count, audit date, big **Verdict chip** (HIRE/CAUTION/SKIP), **composite score** (0–100).
2. **Score breakdown:** cards/bars for Authenticity, Purchase Intent, Niche Fit, Brand Safety (PASS/WARNING/FAIL chip), Responsiveness.
3. **Deal Advisor:** recommended deal type (Flat Fee / Hybrid-Affiliate / Gifting), estimated authentic reach, 2–3 negotiation points.
4. **Evidence Locker:** verbatim buyer-intent quotes, spam/pod examples, flagged captions/competitor mentions. Quotes are exact source text; commenter names anonymized.
5. **Warnings:** Low Data Confidence, sponsor saturation >40%, re-audit prompt when data is older than 7 days.
6. **Actions:** Export PDF/Markdown, Copy Summary, Re-Audit, Save to Campaign.

---

## 6. Component Checklist (before shipping UI)

- [ ] All imports from `@/components/ui` (no direct `@material-tailwind/react` in features)
- [ ] `src/components/ui/` untouched (or user explicitly approved the change)
- [ ] Buttons use the hierarchy in §4.1; icon buttons have `aria-label`
- [ ] Verdict/status always colored chips (§4.2), never plain text
- [ ] Form fields: labels, required `*`, inline `error`/`helperText`, controlled values
- [ ] No horizontal page overflow at 375px; tables scroll only inside their container
- [ ] Loading (button `loading`), empty, and error states present — no fake data
- [ ] `pnpm build` green
