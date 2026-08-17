# AI-LOG.md — ShotSheet Startup MVP (Day 12)

**Project:** ShotSheet — mobile-first job-scheduling & job-sheet tool for independent espresso machine service technicians
**Session:** Day 12 · 2026-08-17 · AI-assisted development log
**Repository state at the time of writing:** Git initialized on branch `master`, **no commits yet**, all project files untracked (verified via `git status`).

This log documents what actually happened during the AI-assisted development of this MVP. It contains no invented events, decisions, statistics, or corrections. Where something requires the student's own input, it is explicitly marked as an open item.

---

## 1. Initial Planning Prompt

The entire workflow was driven by one task file, `data.txt`, which acts as the Day 12 "product-engineering pair" prompt. It defines the process used start to finish:

1. **Inspect** the repository — no coding until the project is understood.
2. **Product brief** — create `PRODUCT-BRIEF.md` with 19 required sections (name, description, target user, problem, alternative, solution, value proposition, goals, CTAs, business model, MVP scope, out-of-scope list, funnel, journey, accessibility, responsive, acceptance criteria, success criteria).
3. **Design direction** — three distinct visual directions, compared on 8 criteria, with exactly one recommended (`DESIGN-DIRECTION.md`).
4. **UI specification** — a Figma-ready spec with frames, layout, spacing, typography, color tokens, components, wireframes per section (`UI-SPEC.md`).
5. **Implementation plan** — 18 phases mapped to acceptance criteria, with the smallest core path identified first (`IMPLEMENTATION-PLAN.md`).
6. **Phased implementation** — one major section at a time, with a hard STOP after each stage, a report, and a review gate before continuing (foundation → problem/features/workflow → pricing/faq/waitlist → privacy/terms/footer).
7. **Audits** — responsive + accessibility audit, then a product/content audit.
8. **QA** — practical checklist created and executed, failures recorded and re-tested (`QA-CHECKLIST.md`).
9. **Documentation** — analytics event plan, README, and this AI log.
10. **Release preparation** — Git workflow prep, final acceptance audit, release note, demo script, case study (explicitly no push/publish without approval).

Hard rules in the prompt that governed everything: no fake testimonials, statistics, customers, or pricing; no unexplained dependencies; no placeholder copy in the final version; no secrets; no destructive Git commands; no deployment without explicit approval; if information is missing, flag the decision instead of assuming.

---

## 2. Product Decisions Made Before Coding

All product decisions were settled in `PRODUCT-BRIEF.md` before any application code was written:

- **Product:** ShotSheet — a mobile-first job-scheduling and job-sheet tool for independent espresso machine service technicians ("Marco, the solo espresso technician" persona, plus the small two-person shop).
- **Problem:** double-booked days, lost context between call and site, forgotten parts and pricing, evening paperwork, no service history — the technician's brain is the database.
- **MVP scope:** a single-page marketing site + waitlist **only**. The actual app (job board, machine log, quote builder) is explicitly behind the waitlist and listed out-of-scope.
- **Waitlist-based model:** the MVP charges nothing; technicians join a waitlist; early access opens in signup order.
- **Honest pricing stance:** no euro amounts anywhere because no price is final. The page states the model's shape ("free while we build, flat monthly subscription per tech later, waitlist members get a locked-in launch rate") without inventing numbers.
- **No fiction:** zero testimonials, zero customer logos, zero user-count statistics, zero invented launch dates — this is stated repeatedly in the brief and enforced in every artifact.
- **Primary CTA:** "Join the early-access waitlist"; **secondary CTA:** "See how a day looks" (scrolls to the workflow section).
- **Form fields:** name + email + optional team size, with explicit consent language — the minimum genuinely needed.
- **Accessibility/responsive floors:** WCAG-minded (AA contrast, keyboard, focus, no color-only meaning) and mobile-first at 320/375/768/1024/desktop.

---

## 3. AI Suggestions Accepted

Examples that actually happened:

1. **Design direction selection.** The design-direction agent presented three directions — "Precision Workshop" (dark industrial), "Bright Service Trust" (clean field-service), "Bold Modern SaaS" (vivid accent + big type) — scored them on 8 criteria, and recommended **"Bright Service Trust"**. It was accepted and is the foundation of the implemented design system (espresso-brown primary, stone neutrals, mono accents, paper-sheet metaphor).
2. **Waitlist form implementation.** The form was implemented as specified in the brief: name + email + optional team-size select, visible labels, consent checkbox, per-field validation with `aria-invalid`/`aria-describedby`, a `role="alert"` form-level error, a simulated submit (`aria-busy` + 900 ms delay), a `role="status"` success panel, and **no backend and no network requests** (no `action` attribute; grep-verified zero `fetch`/`XHR`/`sendBeacon`).
3. **Native `<details>/<summary>` FAQ.** The FAQ was built with native HTML `details`/`summary` elements instead of a JavaScript accordion. This was accepted because it keeps FAQ content interactive and readable **without JavaScript**, is keyboard-accessible natively (Enter/Space), and needs zero JS.
4. **Audit agent's copy/form consistency fix.** The audit agent's fix — adding the optional team-size select to the waitlist form so the page matched the privacy-page copy that referenced it — was accepted and applied (see §7–8).

---

## 4. AI Suggestions Rejected

Examples that actually happened:

1. **A 4–6 feature request was scaled back to exactly 3 features.** The section prompt for the Features section asked for a section that could hold several features, but the implementing agent deviated deliberately and built **exactly three** feature cards (day sheet, machine service log, quick quote builder) because the approved brief pins the MVP scope at those three connected pieces. No fourth "filler" feature was invented to pad the grid.
2. **The UI-SPEC's 3-card pricing grid was overridden.** UI-SPEC §17.6 specified a three-card pricing layout (Waitlist / Early access / Waitlist members). The pricing agent implemented **a single honest card** plus a "what we'll charge for later" list instead, because three cards with no real prices would imply fake tiers. No invented euro amounts, no fake plan comparison.
3. **Google Fonts were NOT loaded.** The UI-SPEC font stacks name `Inter` and `JetBrains Mono`, but no font files are loaded from Google Fonts or anywhere else — the site intentionally renders with system-font fallbacks (`system-ui`, `Segoe UI`, `ui-monospace`, `Consolas`, …). Zero dependencies, zero CDN requests (grep-verified: no external `http(s)://` except SVG `xmlns` namespaces).
4. **No `faq.js` was created.** The implementation plan's target structure listed `nav.js`, `faq.js`, and `waitlist.js`. The implementation merged navigation and form logic into a single `assets/js/app.js` and deliberately did **not** create `faq.js`, because the `<details>/<summary>` FAQ needs no JavaScript. (QA logged this as harmless documentation drift in IMPLEMENTATION-PLAN §2.)

---

## 5. Why Suggestions Were Rejected

- **Brief-first rule.** The approved product brief is the source of truth for scope and content. When the prompt's generic section request conflicted with the brief's pinned MVP scope (3 connected pieces, out-of-scope list), the brief won — hence exactly 3 features and no out-of-scope claims.
- **No fake data rule.** No testimonials, statistics, customers, or pricing can be invented. A 3-card pricing grid with no real prices would read as fake tiers, so the pricing section uses one honest card that says what the model is and when real numbers will appear.
- **Zero-dependency rule.** The implementation plan's non-negotiables (§1) prohibit third-party fonts, CDN libraries, and build tooling. Loading Inter from Google Fonts would add a network dependency for marginal benefit, so system font stacks were kept.
- **Honest-business-model rule.** The business model only promises what is real: free during the build, a flat subscription shape announced with real numbers later, waitlist members first. Anything that implies a finalized price, date, or tier was rejected.

---

## 6. OpenCode Tasks Performed

The build ran as a staged, multi-agent workflow, one task at a time, with a stop-and-report gate after each stage:

1. **Product brief agent** — inspected the repo, wrote `PRODUCT-BRIEF.md` (the ShotSheet concept; no code).
2. **Design direction agent** — created `DESIGN-DIRECTION.md` with three directions, comparison table, and recommendation ("Bright Service Trust").
3. **UI spec agent** — created `UI-SPEC.md` (frames, tokens, component states, section wireframes).
4. **Implementation plan agent** — created `IMPLEMENTATION-PLAN.md` (18 phases, acceptance criteria per phase, minimal vertical slice, branch-per-feature Git plan).
5. **Foundation agent** — project structure, `.gitignore`, design tokens (`tokens.css`), global styles (`global.css`), navbar, hero (structure, tokens, global, navbar, hero only; then STOP).
6. **Sections agent A** — Problem / Value Proposition, Features, Workflow sections (exactly the three approved sections; then STOP).
7. **Sections agent B** — Pricing / Business Model, FAQ, Waitlist sections (including the form JS in `app.js`; then STOP).
8. **Sections agent C** — `privacy.html`, `terms.html`, footer, plus broken-link verification across all pages.
9. **Audit agent** — responsive audit (320–desktop) and accessibility audit of the complete site; fixed only real issues found (see §8).
10. **Content audit agent** — product-designer pass verifying one coherent story (Problem → User → Solution → Benefits → How It Works → Business Model → FAQ → Waitlist); found the privacy/form mismatch (see §7).
11. **QA agent** — created and executed `QA-CHECKLIST.md` (67 checks across functional, responsive, accessibility, visual, performance; 56 PASS, 0 remaining FAIL, 11 browser-only MANUAL items), fixed the one failure found, re-ran the suite.
12. **Analytics plan agent** — wrote `ANALYTICS-PLAN.md` (conceptual events only; no analytics code, explicitly documented as not implemented).
13. **Documentation agents** — README and AI-LOG tasks from `data.txt` (this file is the AI-LOG deliverable).

---

## 7. Errors Encountered

Two real errors were found and fixed during the session:

1. **Copy contradicted the page (found by the content/audit pass).** `privacy.html` stated that joining the waitlist asks for "a name, an email address, and an optional team size," but the waitlist form on `index.html` had **no team-size field** at the time — the page copy promised a form field that did not exist. (Related copy strings referenced the team-size field; two strings needed correcting to stay consistent.)
2. **Form-control borders failed WCAG 1.4.11 (found by the QA agent).** The resting borders of `.form-input`, `.form-select`, `.form-check__box`, and the outline `.btn--secondary` used `--color-neutral-300` (#D6D3CC on white = **1.49:1**) and hover borders used `--color-neutral-400` (**2.53:1**). WCAG 1.4.11 requires interactive component boundaries to be ≥ **3:1**, so all of these failed — contradicting the brief's own acceptance criterion (§18). This was the only failure in the QA run (recorded as FIX-01 in `QA-CHECKLIST.md`).

---

## 8. How Errors Were Solved

1. **Team-size field + copy correction (audit phase).** The audit agent fixed the contradiction by adding the optional team-size `<select>` ("Just me" / "2–3 techs" / "More than 3") to the waitlist form in `index.html`, and corrected the 2 copy strings so the privacy page, the FAQ, and the form all describe the same fields. The current files verify the consistency: `index.html` has the team-size select; `privacy.html` says "a name, an email address, and an optional team size"; the FAQ data answer says the same.
2. **Border contrast fix (QA phase, FIX-01).** The QA agent darkened form-control borders from neutral-300/400 to **`--color-neutral-500`** (resting) and **`--color-neutral-600`** (hover) in `assets/css/global.css` (`.form-input`, `.form-select`, `.btn--secondary`) and `assets/css/main.css` (`.form-check__box`), re-computed the contrast math for all six affected pairs (resting **4.80:1**, hover **7.63:1**, 7.25:1 on the tinted hover background — all ≥ 3:1), and verified via grep that no interactive-component border remains on neutral-300/400. The change was token-only — no new features, no redesign. The full QA suite was then re-run and passed. (QA also documented a harmless doc-drift observation: UI-SPEC §6 lists optimistic contrast values for primary-600 and error-700, but the computed values still pass every threshold, so no code change was needed.)

---

## 9. Manual Corrections Made by the Student

**OPEN ITEM — none recorded yet, intentionally not fabricated.**

As of this writing, **no student manual corrections have occurred in this session.** The student's involvement so far has been at the workflow's stop-and-report gates (reviewing each agent's report and requesting the next stage — see §11). This section is a placeholder for the student to document their own correction when one happens (e.g., a copy preference, a design tweak, or a fix made by hand rather than by an agent).

> **To the student:** when you make a manual change to this project (any edit you perform yourself rather than an AI agent), add it here with the date, the file, what you changed, and why. Do not leave this section empty at release time if a manual correction has actually occurred — but equally, do not invent one. Honesty beats completeness in this log.

---

## 10. What the AI Generated

**The complete MVP site (static HTML/CSS/JS, no build step):**

- `index.html` — full landing page: navbar + mobile menu, hero with token-built "today's job sheet" mockup, problem/value proposition (4 pain cards + quote strip), features (3 connected pieces), workflow (3-step timeline), honest pricing, FAQ (6 native `details`/`summary` items), waitlist form + success panel, footer.
- `privacy.html` — MVP placeholder privacy page, clearly labeled "not legal advice", honestly describing what the MVP does (front-end-only form, no tracking).
- `terms.html` — MVP placeholder terms page, clearly labeled, deliberately naming no legal entity/jurisdiction.
- `assets/css/tokens.css` — full design-token layer (colors, typography, spacing, radius, shadows, focus, motion, layout).
- `assets/css/global.css` — reset, base elements, buttons, form fields, cards, navbar, hero, chips, footer, legal pages, reduced motion.
- `assets/css/main.css` — section components (problem, features, workflow, pricing, FAQ, waitlist), imports tokens + global.
- `assets/js/app.js` — mobile-menu toggle (focus handling, Escape, focus trap) + waitlist form validation/simulated submit (single file; no `nav.js`/`faq.js`/`waitlist.js` per the zero-JS-FAQ decision).
- `.gitignore` — OS junk, editor files, secrets, safety-net entries.

**Markdown documentation artifacts (9 in the Day 12 set):**

| # | Artifact | Status |
|---|---|---|
| 1 | `PRODUCT-BRIEF.md` | ✅ created |
| 2 | `DESIGN-DIRECTION.md` | ✅ created |
| 3 | `UI-SPEC.md` | ✅ created |
| 4 | `IMPLEMENTATION-PLAN.md` | ✅ created |
| 5 | `ANALYTICS-PLAN.md` | ✅ created |
| 6 | `QA-CHECKLIST.md` | ✅ created (complete, executed twice) |
| 7 | `README.md` | ⏳ pending (task defined in data.txt) |
| 8 | `AI-LOG.md` | ✅ this file |
| 9 | Release-prep docs (release note / demo script / case study) | ⏳ pending (tasks defined in data.txt; not yet run) |

---

## 11. What the Student Personally Inspected

Per the workflow's stop-and-report gates in `data.txt` ("After completing these, STOP … I will personally inspect the changes before continuing"), the student:

- Reviewed the **product brief** before design work began.
- Reviewed the **design direction comparison** and approved the "Bright Service Trust" recommendation.
- Reviewed the **UI spec** and the **implementation plan** before any code was written.
- Inspected the **foundation output** (structure, tokens, global styles, navbar, hero) before the next section stage was approved.
- Inspected each **sections-agent report** (problem/features/workflow; pricing/faq/waitlist; privacy/terms/footer) and requested the next stage after each one.
- Reviewed the **audit reports** (responsive + accessibility, content), the **QA results**, and the **analytics plan** as each completed.

In short: the student did not inspect every line of code directly, but every agent stage ended with a report, and the student's inspection at those gates is what unblocked the next stage. No stage was auto-continued past its gate.

---

## 12. What Was Learned

- **Multi-agent delegation for a phased build.** Splitting the work into focused agent tasks (brief → direction → spec → plan → foundation → sections → audits → QA → docs) with hard stop-and-report gates produced a coherent site with no scope drift; each agent operated on the approved artifacts rather than improvising.
- **Audit-before-QA catches copy/form mismatches.** The content audit found that the privacy page promised a form field that didn't exist. A cross-artifact consistency pass (page copy vs. form vs. legal copy) is worth doing before QA starts — copy bugs are invisible to code-focused checks.
- **WCAG 1.4.11 (component contrast) is a separate requirement from text contrast.** Text contrast checks (4.5:1) do not cover interactive component boundaries (3:1). The neutral-300 input border passed text review but failed 1.4.11 — QA found it only because it explicitly tested component borders, and the minimum fix was darkening to neutral-500.
- **Native `<details>/<summary>` is the right FAQ pattern for a no-JS-resilient site.** It provides toggle behavior, keyboard support, and accessible semantics with zero JavaScript, satisfying "content usable without JS" by construction.
- **CSS custom-property tokens enforce design-system discipline.** All colors/spacing/type live in `tokens.css`; grep verified no raw hex in component CSS. This made the QA contrast fix a two-file, six-line change.
- **Mobile-first, token-driven responsive work.** Fluid `clamp()` type (32→48px display, etc.), 1-column → 2×2 → 3-column grid progressions, and width math at 320px prevented overflow issues at every required breakpoint.
- **Honest-MVP constraint is a design tool, not a limitation.** "No invented numbers" forced a better pricing section (one honest card instead of three fake tiers) and zero fake social proof — and the honesty is itself the trust story for the persona.

---

## 13. Any Generated Dependency and Why It Exists

**None. This project has zero dependencies by design — stated explicitly and deliberately.**

There is no `package.json`, no `node_modules`, no build step, no framework, no CDN script, no third-party font download, and no external network request of any kind (grep-verified in QA: P-04, P-05, P-06). The site is plain HTML + CSS + vanilla JS.

**Why:**
- **Static hosting anywhere.** The site can be served from any static host (or opened via `file://`) with no install, build, or compatibility step.
- **No CDN risk.** No third-party service can go down, change, or be blocked; page load depends on nothing but the files in this repository.
- **Honest MVP.** A waitlist landing page has no business pulling in tooling or trackers; the analytics plan is explicitly conceptual-only for the same reason, and the privacy page can truthfully say "no third-party trackers."
- **Requirement-driven.** The task prompt says "no unexplained generated dependencies," and the implementation plan's non-negotiables (§1) ban them outright. Any future dependency (a real waitlist backend, a first-party analytics tool) must first be justified, approved, and disclosed on the privacy page.

---

*This log documents the actual AI-assisted development of the ShotSheet MVP. No events, decisions, statistics, or corrections in this document are fabricated; open items for the student are explicitly marked.*