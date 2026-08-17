# IMPLEMENTATION-PLAN.md — ShotSheet Landing Page (MVP v1.0.0)

**Day 12: Product Design to Responsive Startup MVP**

---

## 0. Current State & Pending Dependencies

- Repository: empty except `PRODUCT-BRIEF.md` and `data.txt` (task description). Git initialized, **no commits yet**, branch `master`.
- **Pending dependency:** `DESIGN-DIRECTION.md` — NOT yet created. The selected visual direction (colors, typography, personality) is required to finalize Phase 2 design tokens.
- **Pending dependency:** `UI-SPEC.md` — NOT yet created. The Figma-style wireframe spec (layout, spacing system, components) is required to lock down per-section structure before Phases 3–12.
- **Order of work:** complete `DESIGN-DIRECTION.md` and `UI-SPEC.md` (design/support artifacts, no code) before Phase 1 implementation begins. If they are not approved yet, Phases 1–2 can only scaffold structure and provisional tokens that will be reconciled later.

---

## 1. Global Constraints & Non-Negotiables

- **Stack:** plain HTML + CSS + vanilla JS only. No build tooling, no package.json, no frameworks, no CDN libraries, no fonts served from third parties unless approved.
- **No fiction:** zero fake testimonials, fake customer logos, fake statistics, or invented pricing amounts.
- **No placeholder copy** in the final version — every sentence is final product copy before release.
- **No secrets:** no API keys, tokens, endpoints, or credentials anywhere; the waitlist form is front-end only (simulated success/error, submission may be logged to console/analytics event only).
- **Accessibility & responsiveness:** WCAG-minded from Phase 1 (semantic HTML, keyboard operability, AA contrast, visible focus, `prefers-reduced-motion`, mobile-first at 320/375/768/1024/desktop).
- **Reuse:** borrow patterns from the Day 11 UI Kit only where they genuinely fit; document reused vs. new in README/AI-LOG.
- **Incremental workflow:** one major section per review step; STOP and report after each phase; user inspects before continuing.
- **Git:** branch-per-feature (see §20). Do not push, do not tag the release, do not deploy without explicit approval.

---

## 2. Target File Structure

```
day-12-startup-mvp-site/
├── index.html
├── privacy.html
├── terms.html
├── assets/
│   ├── css/
│   │   ├── tokens.css        # design tokens (Phase 2)
│   │   └── main.css          # global + component styles (mobile-first)
│   ├── js/
│   │   ├── nav.js            # mobile menu toggle + focus handling
│   │   ├── faq.js            # accessible accordion (progressive enhancement)
│   │   ├── waitlist.js       # form validation, success/error states
│   │   └── app.js            # entry point / wiring (optional; small)
│   ├── img/                  # hero/workflow imagery (approved assets only)
│   └── fonts/                # ONLY if a self-hosted font is approved
├── PRODUCT-BRIEF.md          # exists
├── DESIGN-DIRECTION.md       # PENDING — must be created before implementation
├── UI-SPEC.md                # PENDING — must be created before implementation
├── IMPLEMENTATION-PLAN.md    # this file
├── README.md                 # Phase 17
├── AI-LOG.md                 # Phase 17
├── QA-CHECKLIST.md           # Phase 16
├── ANALYTICS-PLAN.md         # Phase 17 (documentation of events; no code)
└── docs/ (optional)          # release notes, demo script, case study (Phase 17/18)
```

No package.json, no node_modules, no build steps. The site opens via `file://` or any static host.

---

## 3. Minimal Vertical Slice (smallest core path that must work first)

**Definition:** the path that proves the product story end-to-end before any polish:

1. `index.html` with semantic shell: `header`/`nav`/`main`/`footer`, one `h1`, `lang` attribute.
2. `assets/css/tokens.css` + minimal `main.css` (mobile-first base, type scale, buttons).
3. **Hero section** with the hook line "Your day is your notepad. It shouldn't be.", primary CTA "Join the early-access waitlist", secondary CTA "See how a day looks" (anchor to workflow).
4. Anchor navigation working (all section links resolve).
5. **Waitlist section** at the bottom of the page with a working form (name + email + optional team size): visible labels, consent language, success and error states — the ONLY functional interaction in the slice.
6. Footer with valid links to `privacy.html` and `terms.html` (placeholder pages may be minimal but present and clearly labeled).

**Success test for the slice:** on a phone-sized viewport a visitor can scroll hero → CTA → submit the waitlist form → see a success message, with no console errors and no broken anchors. Everything else (features, workflow, pricing, FAQ) layers on top of this slice.

---

## 4. Open Decisions Requiring User Input

Do NOT assume product info. These must be answered before the affected phases (or worked around with approved copy):

| # | Decision | Affects | Needed by |
|---|----------|---------|-----------|
| D1 | Final design direction (one of the three from DESIGN-DIRECTION.md) | Phase 2 tokens, all UI | Phase 2 |
| D2 | Waitlist email capture destination (form action URL / mailto / none — front-end only for MVP) | Phase 10 | Phase 10 |
| D3 | Contact email address shown in footer/contact links (e.g., hello@shotsheet.app) | Phase 11, 12 | Phase 11 |
| D4 | Team-size select values (e.g., "1 tech / 2–3 techs / 4+") and whether it stays optional | Phase 10 | Phase 10 |
| D5 | Imagery: use real photos (self-owned), abstract/generated illustration, or CSS-only visuals. No stock photos with unclear licenses. | Phase 4–7, img/ | Phase 4 |
| D6 | FAQ final list (recommend 5): offline/dead-zone use; phone compatibility; data ownership; "is it a full CRM?"; what happens after joining waitlist. Confirm wording — the brief implies these but not final text. | Phase 9 | Phase 9 |
| D7 | Pricing section wording: brief says no euro amounts, flat subscription later, waitlist price lock. Confirm exact copy (it must read honestly, not salesy). | Phase 8 | Phase 8 |
| D8 | Privacy/Terms placeholder level: 2–3 paragraph honest placeholders vs. skeleton sections. Confirm whether to include a mailto contact in them. | Phase 11 | Phase 11 |
| D9 | Favicon/brand mark: text-only "SS" monogram (safe, no assets) vs. custom graphic | Phase 1–4 | Phase 1 |
| D10 | Whether the waitlist success state shows a signup position number — brief mentions "you're # on the list"; only if we can truthfully produce it (front-end counter is invented data → default to NO) | Phase 10 | Phase 10 |
| D11 | Language: site copy in English (brief is English) — confirm no localization scope | Global | Phase 1 |

Unresolved decisions must not block the minimal slice; use the brief's approved copy where text exists (hero hook, CTAs, consent language are already defined).

---

## 5. Phase-by-Phase Plan

> Each phase: files affected / expected result / acceptance criteria / possible risks / manual verification. After each phase: STOP, report, wait for review.

### Phase 1 — Project Structure

- **Files affected:** `index.html`, `privacy.html`, `terms.html`, `assets/css/` (empty or min stubs), `assets/js/`, `assets/img/`, `.gitignore`
- **Expected result:** directory skeleton with valid empty-doc HTML files (`lang`, `charset`, `meta viewport`, title), empty asset dirs, `.gitignore` (OS junk, secrets, `node_modules` even though unused), everything committed on `feature/project-foundation`.
- **Acceptance criteria:** all target files exist; each HTML file opens without errors and shows an empty page with correct title; asset directories present; no dependencies, no secrets; git branch `feature/project-foundation` created with one small commit.
- **Possible risks:** stray build artifacts from Day 11 copied over; forgetting `.gitignore`; committing before branch exists.
- **Manual verification:** open each HTML in browser (no console errors); `git status` shows only intended files; `git log` shows the single foundation commit.

### Phase 2 — Design Tokens

- **Files affected:** `assets/css/tokens.css`
- **Expected result:** complete token layer per the approved DESIGN-DIRECTION.md: color (neutral ramp, primary/action, semantic error/success, focus ring), typography scale (fluid or stepped, min sizes for AA and 320px), spacing scale, radii, shadows, z-index, motion durations, container widths, breakpoints as comments. All with `--token` naming; no hex values used outside this file afterward.
- **Acceptance criteria:** every color pair used later can be verified AA (4.5:1 body / 3:1 large text + UI) against the token values; scale covers 320px hero heading without overflow; tokens file has zero product copy.
- **Possible risks:** chosen direction's colors fail contrast on mobile; too many tokens (unmaintainable) or too few (random values leak into main.css); Day 11 token values reused without checking fit.
- **Manual verification:** spot-check contrast pairs (manual calculator or contrast tool); grep `main.css` after later phases to confirm no raw hex colors outside tokens.css.

### Phase 3 — Navbar

- **Files affected:** `index.html` (nav), `assets/css/main.css` (nav styles), `assets/js/nav.js`
- **Expected result:** fixed/sticky header with brand, anchor links to all sections, primary CTA button (to waitlist anchor), mobile hamburger menu below tablet breakpoint; menu open/close keyboard-accessible, focus moves into menu, closes on Escape; does not overlap content; skip-to-content link first in DOM.
- **Acceptance criteria:** every anchor resolves to an existing `id`; 44×44px touch targets; visible `:focus-visible`; menu hidden state not `display:none` on desktop (mobile-only toggle); no JS = links still work (menu default-open fallback acceptable).
- **Possible risks:** broken anchors after section IDs renamed; hamburger not accessible (aria-expanded missed); fixed header overlapping section tops on anchor jump (scroll-margin-top).
- **Manual verification:** click every link at desktop and mobile; tab through menu with keyboard; check focus ring visible; resize through breakpoints; confirm no overlap after anchor jumps.

### Phase 4 — Hero

- **Files affected:** `index.html` (hero), `main.css`, possibly `assets/img/`
- **Expected result:** one `h1` with the hook; supporting line naming the target user ("independent espresso technician"); primary CTA button → waitlist; secondary outline CTA → `#workflow` ("See how a day looks"); fits 320px with no truncation/overflow; background per design direction (gradient/CSS pattern/approved image).
- **Acceptance criteria:** single h1; CTA contrast AA; touch targets 44px+; text scales fluidly; if image used, it has meaningful alt or `alt=""` if decorative; no fake stats.
- **Possible risks:** h1 too long at 320px; CTA text wrapping badly; decorative background harming contrast; image weight.
- **Manual verification:** viewport 320/375/768/1024/desktop — no horizontal scroll; tab order hero → nav CTA → secondary CTA is sensible; screenshot hero at 320px.

### Phase 5 — Problem / Value Proposition

- **Files affected:** `index.html` (problem section), `main.css`
- **Expected result:** concrete scenario (missed part → under-billed invoice) told in the technician's voice; states the "solo espresso technician" target implicitly; the core value proposition sentence from the brief present; no fake statistics; ties into hero hook.
- **Acceptance criteria:** value prop sentence matches brief §7; no numbers/invented claims; heading order h2 under single h1; readable line length; consistent tokens.
- **Possible risks:** generic "save time" filler creeping in; story too long on mobile; implying features not in MVP scope.
- **Manual verification:** read aloud as a stranger — can they name the user and problem in one sentence?; check no content promises the actual app (out-of-scope).

### Phase 6 — Features

- **Files affected:** `index.html` (features section), `main.css`
- **Expected result:** exactly three feature cards mapped to the three connected pieces — day sheet (job board), per-machine service log, quick quote builder; each card maps to a named problem from the brief; cards stack to one column at 320px; visual hierarchy clear.
- **Acceptance criteria:** three features only, none out of MVP scope; each links a named problem to a named feature; cards single-column under 768px; no filler icons/text; keyboard-friendly if any card is interactive (cards should be static text — no hidden links).
- **Possible risks:** drifting into the actual app's UI (job board mock with fake jobs = borderline invented data — keep it illustrative copy, not fake data); inconsistent card heights.
- **Manual verification:** at 320px cards read cleanly; verify no claim in features contradicts pricing/FAQ or the brief's out-of-scope list.

### Phase 7 — Workflow (How It Works)

- **Files affected:** `index.html` (workflow section, `id="workflow"`), `main.css`
- **Expected result:** 3-step story matching the key user journey: breakdown arrives → planned service logged with machine history → quote built and sent before leaving; short, scannable steps; anchor target for secondary CTA works.
- **Acceptance criteria:** exactly 3 steps; matches journey in brief §15; `#workflow` anchor valid; mobile-friendly vertical layout; no invented details (e.g., no named fake cafés or fake times).
- **Possible risks:** steps becoming a fake product screenshot; too much text; anchor target ID missing.
- **Manual verification:** click secondary CTA in hero → lands on workflow; scan steps on phone; confirm no fake names/data.

### Phase 8 — Pricing / Business Model

- **Files affected:** `index.html` (pricing section), `main.css`
- **Expected result:** honest model section: early access free while building → flat monthly subscription later (per tech, small-team tier) → no per-job fees, no contracts → waitlist members get locked-in launch rate; **no euro amounts**; value exchange explicit ("pay per tech, not per job").
- **Acceptance criteria:** zero invented prices; wording matches brief §11 (approved copy, not salesy); waitlist CTA repeated here; no fake "tiers" with fake prices; AA contrast maintained.
- **Possible risks:** pressure to invent numbers for visual appeal; card-style layout implying plans that don't exist; contradicting FAQ.
- **Manual verification:** read section and confirm a technician understands "what do I pay, when, and what do I get"; confirm no currency symbols anywhere.

### Phase 9 — FAQ

- **Files affected:** `index.html` (faq section), `assets/js/faq.js`, `main.css`
- **Expected result:** 4–6 real technician questions (offline/dead zones, phone compatibility, data ownership, is-this-a-CRM, what happens after joining waitlist, when does early access open) as `<button>` accordions with `aria-expanded`/`aria-controls`; content readable without JS (default open or full text in no-JS case).
- **Acceptance criteria:** buttons not headings; keyboard operable (Enter/Space, arrow keys optional); one open at a time optional but consistent; `prefers-reduced-motion` respected; answers useful, no filler; matches brief §15 objection list.
- **Possible risks:** accordion breaks when JS disabled (must degrade to visible content); focus ring lost on buttons; answer copy promising launch dates (D7-related — no invented dates).
- **Manual verification:** tab to each question, activate with keyboard; disable JS → all answers still visible; check focus states; check motion under reduced-motion setting.

### Phase 10 — Waitlist

- **Files affected:** `index.html` (waitlist section), `assets/js/waitlist.js`, `main.css`
- **Expected result:** short form — name, email, optional team-size select; visible `<label>` for each field; consent language ("we will only email you about ShotSheet early access"); `inputmode="email"`, `type="email"`; client-side validation with clear inline errors (`aria-describedby`, `aria-invalid`); success state via `role="status"` telling the user what happens next; error state for invalid/failed submit; **no backend, no secrets**; front-end only (form action left empty or `#` per decision D2).
- **Acceptance criteria:** every field labelled and keyboard accessible; success/error announced to screen readers; submission does not hit any network endpoint or expose anything; form still behaves when JS disabled (graceful message or mailto per D2); no invented "you're #123" position (per D10 default).
- **Possible risks:** validation messages not announced; autocomplete attributes missing (name/email); success state navigates away; accidental fake counter.
- **Manual verification:** submit empty → errors appear and focus moves to first invalid field; enter valid data → success message reads clearly; tab through entire form; check no console errors; inspect network tab — zero requests on submit.

### Phase 11 — Privacy and Terms

- **Files affected:** `privacy.html`, `terms.html`, `main.css`
- **Expected result:** two placeholder pages clearly labeled "MVP placeholder — not legal advice"; honest 2–4 paragraph scope (what data the waitlist collects, that we don't sell data, no real tracking yet per D8); valid links from navbar/footer; same header/footer + design system.
- **Acceptance criteria:** placeholder labels unmistakable; content truthful (no claims about real data handling beyond the waitlist fields); reachable from footer and navbar; one h1 per page; no fake company registration numbers, addresses, or legal boilerplate posing as finalized advice.
- **Possible risks:** accidental legal-sounding final text; broken cross-links; contact email (D3) unresolved → omit or use placeholder only if approved.
- **Manual verification:** navigate footer → privacy → back → terms; verify labels; verify no invented legal entities.

### Phase 12 — Footer

- **Files affected:** `index.html` footer (+ privacy/terms footers), `main.css`
- **Expected result:** brand line, valid links (Privacy, Terms, back-to-top), waitlist CTA link, contact email if decided (D3); complete mobile layout; no dead ends.
- **Acceptance criteria:** every footer link points to existing page/id; keyboard reachable; 44px targets; consistent tokens; no placeholder text like "lorem".
- **Possible risks:** anchors to sections that were renamed; duplicate ids; contact info invented.
- **Manual verification:** click all footer links on mobile and desktop; keyboard-tab through; check back-to-top works.

### Phase 13 — Responsive Behavior

- **Files affected:** `main.css` (+ fixes in any section markup)
- **Expected result:** full pass at 320 / 375 / 768 / 1024 / desktop; no horizontal overflow anywhere; navbar collapses correctly; all components single-column at small widths; images scale; forms full-width with comfortable tap height.
- **Acceptance criteria:** zero horizontal scroll at all five widths; hero h1 fits 320px; no overlapping fixed elements; touch targets ≥44px (48 preferred); line lengths readable; fluid type scale works without media-query explosion.
- **Possible risks:** long URLs/emails overflow; tables or code blocks (none planned) overflow; 320px edge cases like the consent checkbox line-wrapping awkwardly.
- **Manual verification:** checklist sweep at each breakpoint (see QA-CHECKLIST.md later); use browser devtools device toolbar; test with zoom 200%.

### Phase 14 — Accessibility Audit

- **Files affected:** all HTML/CSS/JS (fixes only, no redesign)
- **Expected result:** semantic landmarks, single h1 per page, heading order h2→h3, visible `:focus-visible` everywhere (never `outline: none`), form labels + `aria-describedby`, `role="status"` states, accordion `aria-expanded`/`aria-controls`, alt text policy, `prefers-reduced-motion`, button/link distinction, `lang` set, no color-only meaning (priority flags carry text labels).
- **Acceptance criteria:** keyboard-only traversal of every page works; axe/DevTools audit (if available) zero critical errors; contrast verified against tokens; focus never lost (especially after closing mobile menu).
- **Possible risks:** focus trap bugs in mobile menu; aria-expanded desync; contrast drift after copy edits.
- **Manual verification:** full keyboard walkthrough on all 3 pages; run automated scan; verify every fix logged with problem/root cause/fix/verification (per task rule).

### Phase 15 — Content Audit

- **Files affected:** copy in all HTML files
- **Expected result:** one coherent story: Problem → User → Solution → Benefits → How It Works → Business Model → FAQ → Waitlist; no generic copy, no lorem, no contradictions, no repeated content, no confusing terminology, CTA clear, zero fake testimonials/statistics.
- **Acceptance criteria:** cross-check every claim against PRODUCT-BRIEF.md; verify no mention of the actual app features as available; verify no invented dates/numbers; stranger-test passes (one sentence: who it's for, what it does).
- **Possible risks:** copy drift between sections; hero promises more than waitlist delivers; accidental reuse of Day 11 boilerplate text.
- **Manual verification:** read top-to-bottom in one pass on mobile; list each fact and match it to the brief.

### Phase 16 — Testing (QA)

- **Files affected:** none (test-only) + fixes to any file where QA finds real bugs; produces `QA-CHECKLIST.md`
- **Expected result:** practical QA checklist covering functional (navigation, CTAs, form, FAQ, privacy/terms/footer links), responsive (320/375/768/desktop), accessibility (keyboard, focus, labels, headings, alt, contrast), visual (spacing, alignment, tokens), performance/basic quality (console errors, broken assets/links, no unused dependencies); every failed test recorded with problem → cause → fix → re-test → result.
- **Acceptance criteria:** checklist fully filled; zero unfixed failures; no new features added during QA; result document committed to `feature/documentation` or a `qa-fixes` commit on the working branch.
- **Possible risks:** treating "looks fine" as pass; missing console errors on pages opened via `file://` (CORS-less JS still runs).
- **Manual verification:** execute checklist twice (once after all fixes); capture screenshots at each breakpoint for README.

### Phase 17 — Documentation

- **Files affected:** `README.md`, `AI-LOG.md`, `QA-CHECKLIST.md` (created in Phase 16, finalized here), `ANALYTICS-PLAN.md`
- **Expected result:** README with overview, problem, target user, value prop, features, tech stack, project structure, setup (open index.html / any static server), design section (direction + reused Day 11 patterns + new concepts), responsive, accessibility, testing/QA results, screenshot placeholders, deployment placeholder, limitations, analytics reference, AI usage reference, future backlog — nothing claimed that isn't real. AI-LOG documents the actual process (prompt, decisions, accepted/rejected AI suggestions with reasons, tasks, errors, manual corrections, learnings, any generated dependency and why — expected: none). ANALYTICS-PLAN documents conceptual events (page_view, hero_cta_click, feature_section_view, pricing_view, faq_open, waitlist_start, waitlist_submit, waitlist_success, waitlist_error) with trigger/purpose/properties/privacy notes — **no analytics code implemented**.
- **Acceptance criteria:** every claim in README verifiable in repo; AI-LOG contains only real events; analytics plan mentions no personal data beyond email/name and privacy-friendly defaults.
- **Possible risks:** fabricated AI-LOG entries; README claiming deployed state when not; screenshots absent with no placeholder.
- **Manual verification:** walk README against repo file-by-file; confirm no dead links in README.

### Phase 18 — Deployment Preparation (release v1.0.0 prep)

- **Files affected:** repo-level only (no code changes unless release blockers found); optional `docs/RELEASE-NOTES.md`, `docs/DEMO-SCRIPT.md`, `docs/CASE-STUDY.md` (portfolio artifacts per data.txt)
- **Expected result:** pre-release checklist run: open site, run tests (manual QA), check console, check links, check responsive + accessibility basics, README accurate, AI-LOG + QA evidence exist, no secrets committed, git status clean, repo == deployable bundle. Concise release note (version v1.0.0, main features, QA status, known limitations, next improvement). No push, no tag, no publish without explicit approval.
- **Acceptance criteria:** all release checks PASS or documented; `git status` clean on the release branch; no `.env`/key files ever committed; branch history shows small meaningful commits; release not created if critical issues remain.
- **Possible risks:** tagging without approval; staging environment differences (paths, file:// vs https); forgetting the deployment decision (user picks host: Netlify/GitHub Pages/other — no action until chosen).
- **Manual verification:** re-run final acceptance audit from data.txt; confirm every artifact (brief, design direction, UI spec, plan, QA, analytics plan, README, AI-LOG) exists and is consistent with the deployed content.

---

## 6. Phase Dependency Map

```
[Design direction D1] ─► [UI spec] ─► P1 structure ─► P2 tokens ─► P3 navbar
                                                          │
                 minimal vertical slice: P3 + P4 hero + P10 waitlist + P12 footer shell
                                                          │
P5 problem ─► P6 features ─► P7 workflow ─► P8 pricing ─► P9 FAQ ─► P10 waitlist
P11 privacy/terms ─► P12 footer ─► P13 responsive ─► P14 a11y ─► P15 content
P16 QA ─► P17 docs ─► P18 release prep
```

- Blocking dependencies: P2 needs D1; P4–P7 need the design direction's hero/card style; P10 needs D2/D4/D10; P11 needs D3/D8; P8 needs D7; P16 needs P13–P15 done.
- The minimal vertical slice (P3 + P4 + P10 + P12) proves the loop early; P5–P9 fill the funnel afterwards.

---

## 7. Branch-per-Feature Git Plan

Current state: branch `master`, no commits. First commit creates the base; then feature branches are created from the latest reviewed state, merged back after each user review.

| Branch | Phases | Contents |
|--------|--------|----------|
| `feature/project-foundation` | P1 (+P2 tokens if direction approved) | structure, .gitignore, tokens.css, main.css base, first commit |
| `feature/hero` | P3–P4 | navbar + hero (includes minimal vertical slice setup) |
| `feature/features-workflow` | P5–P7 | problem, features, workflow sections |
| `feature/pricing-faq` | P8–P9 | pricing/business model + FAQ accordion |
| `feature/waitlist` | P10–P12 | waitlist form JS, privacy/terms pages, footer |
| `feature/responsive-accessibility` | P13–P15 | responsive sweep, accessibility audit fixes, content audit fixes |
| `feature/documentation` | P16–P17 | QA-CHECKLIST.md, README.md, AI-LOG.md, ANALYTICS-PLAN.md |
| `master`/release prep | P18 | final review, release note, v1.0.0 prep (tag only after approval) |

Rules: small meaningful commits; branch per feature; merge only after user review of each phase; never push unless asked; never rewrite history; no secrets; no release until final QA complete.

---

## 8. Sequencing Recommendation (execution order)

1. Resolve D1 → create `DESIGN-DIRECTION.md` and `UI-SPEC.md` (separate step, review).
2. `feature/project-foundation`: P1 + P2.
3. `feature/hero`: P3 + P4 → **minimal vertical slice complete** → user review.
4. `feature/features-workflow`: P5 + P6 + P7.
5. `feature/pricing-faq`: P8 + P9.
6. `feature/waitlist`: P10 + P11 + P12.
7. `feature/responsive-accessibility`: P13 + P14 + P15.
8. `feature/documentation`: P16 + P17.
9. P18 release prep (no publish without approval).
