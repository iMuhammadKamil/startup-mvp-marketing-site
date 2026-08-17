# CASE-STUDY.md — ShotSheet Startup MVP Marketing Site (Day 12)

**Project:** ShotSheet — mobile-first job-scheduling & job-sheet tool for independent espresso machine service technicians
**Deliverable:** Single-page MVP marketing site + waitlist form, with placeholder Privacy and Terms pages
**Date:** 2026-08-17

> **Honesty statement.** This case study is written from the actual project artifacts in this repository
> (`PRODUCT-BRIEF.md`, `DESIGN-DIRECTION.md`, `UI-SPEC.md`, `IMPLEMENTATION-PLAN.md`, `ANALYTICS-PLAN.md`,
> `QA-CHECKLIST.md`, `AI-LOG.md`, `README.md`, and the site code). No metrics, results, or events are invented.
> Anything planned but not yet real is explicitly marked with a placeholder.

---

## 1. Project Overview

ShotSheet is an MVP marketing site for a mobile-first job-scheduling and job-sheet tool built for independent
espresso machine service technicians. The Day 12 project took the product from a written brief to a fully
implemented, responsive, accessible static site in one working session, using a multi-agent AI-assisted workflow
with a human review gate after every stage.

The MVP is deliberately small and honest: **a single-page landing site with a front-end waitlist form, plus
placeholder Privacy and Terms pages.** The actual ShotSheet app (job board, machine service log, quote builder)
is explicitly out of scope and sits behind the waitlist.

**Stack:** plain HTML + CSS + vanilla JavaScript. Zero dependencies, zero build tooling, no `package.json`,
no CDN libraries, no third-party fonts, no network requests of any kind.

**Scope control:** the project's hard rules prohibited fake testimonials, invented statistics, fake customer
logos, and invented pricing amounts. Every artifact in the repo carries a version of the line: *"No
testimonials, statistics, customers, or pricing figures in this document are real or claimed to be real."*

---

## 2. Product Brief

`PRODUCT-BRIEF.md` is the source of truth for the whole project. Created first, it defines:

- **Product name:** ShotSheet — "Shot" refers to espresso shots and on-site work; "Sheet" refers to the job
  sheet / work order that is the core artifact of a service call.
- **One-sentence description:** a mobile-first job-scheduling and job-sheet tool that helps independent
  espresso technicians plan their day, log service work, and build quotes without juggling phone calls,
  texts, and paper.
- **Target user:** "Marco, the solo espresso technician" (see section 3).
- **Problem:** double-booked days, lost context between call and site, forgotten parts and pricing, evening
  paperwork, no service history — "the technician's brain is the database, and the database has no backup."
- **Alternative today:** phone calls + text messages (the calendar is the text thread), a paper notepad in
  the van, Google Calendar with no job details, a generic invoicing tool, and Excel-or-nothing quotes.
- **Solution:** three connected pieces — the day sheet (job board), the per-machine service log, and the
  quick quote builder. MVP principle: *one screen per job type, not a full CRM.*
- **Core value proposition:** "ShotSheet turns the technician's brain and text thread into one job sheet,
  so no call gets missed, no part gets forgotten, and no invoice gets under-billed."
- **CTAs:** primary "Join the early-access waitlist"; secondary "See how a day looks" (scrolls to the
  workflow section).
- **Business model:** honest MVP-stage model — free during the build, a tentative flat monthly subscription
  per technician announced only when real, waitlist members get a locked-in launch rate. No euro amounts.
- **MVP scope:** 9-section landing page (Navbar, Hero, Problem/Value Proposition, Features, How It Works,
  Pricing/Business Model, FAQ, Waitlist/CTA, Footer) + working front-end waitlist form + placeholder
  Privacy/Terms pages + anchor navigation, keyboard-accessible FAQ, mobile-first responsiveness.
- **Explicit out-of-scope list:** the actual app, authentication, backend/database/email integration,
  payments, a mobile app/PWA, café-facing portal, parts inventory, fleet tracking, localization, and all
  fake social proof.
- **Acceptance criteria and success criteria:** a pass/fail checklist per section (all required sections
  present, AA contrast, responsive at 320/375/768/1024/desktop, zero fake content), plus success signals
  defined as *targets, not claims* (e.g., real-signal proxy = signups from technician communities).

**Placeholder — product brief screenshot:**

> `docs/screenshots/product-brief.png` — not captured yet. Add a screenshot or export of
> `PRODUCT-BRIEF.md` here when available.

---

## 3. Target User

The brief defines a single primary persona, used consistently across every artifact and the site copy:

**Persona: "Marco, the solo espresso technician"**

- Age ~28–45; runs a one- or two-person espresso machine repair and maintenance business (e.g., "Marco's
  Espresso Service") serving cafés, coffee shops, and restaurants within a 50–80 km radius.
- Works alone or with one employee/partner. No dispatcher, no office manager, no CRM.
- Tech-savvy enough for WhatsApp, Google Calendar, and invoicing apps, but explicitly rejects "enterprise"
  software with onboarding calls, training, or admin overhead.
- Works from a van; **his phone is his primary computer**. He manages the business while standing in a
  café kitchen.
- Typical week: 15–25 service calls, a mix of scheduled maintenance (descaling, recalibration) and
  emergency breakdowns ("machine is down, line is dying").
- Currently runs the business from memory, a physical notepad, texts, and phone calls.

**Secondary persona (same product, same page):** a two-person shop where the owner coordinates a single
technician partner on shared jobs — the reason the waitlist form asks the optional "How many techs in your
team?" question and the pricing model includes a small-team tier for 2–3 techs.

The site never names Marco explicitly; it speaks directly to him ("Your day is your notepad. It shouldn't
be.", "Built for espresso machine technicians.").

---

## 4. Problem

From `PRODUCT-BRIEF.md` §4 — the concrete pains the site's Problem section dramatizes:

1. **Double-booked days.** Jobs arrive by phone call, text message, and café owners stopping the tech at
   the bar. There is no single source of truth for "what am I doing at 10:00 today?"
2. **Lost context between call and site.** The urgency (grinder dead vs. slow descale), the café's address,
   the machine model, and the parts situation live scattered across voicemails, texts, and sticky notes.
3. **Forgotten parts and pricing.** "I quoted €180 for a group gasket swap over the phone, but the model
   needed a different gasket" — technicians under-quote or re-drive because they cannot see what they
   quoted before, what parts the machine needs, or what the last service cost.
4. **End-of-day paperwork eats the evening.** Job sheets, parts lists, and invoices are typed up at night
   from memory, so jobs get under-billed and write-ups are inconsistent.
5. **No history.** When a café calls back three months later ("that leak is back"), the technician cannot
   pull up what was done, with which parts, and under which warranty terms.

The pain is real money: "each call is a promise of money: missed jobs cost a day of income, and
under-quoted jobs cost margin."

The site renders this as the hero hook, a scenario lead ("It's 6:45 a.m. and the phone is already
ringing…"), four pain cards, and a mono quote strip: *"I quoted €180 over the phone, but the model needed
a different gasket."*

---

## 5. Value Proposition

**Core value proposition (verbatim from the brief, and the page's Problem section):**

> "ShotSheet turns the technician's brain and text thread into one job sheet, so no call gets missed, no
> part gets forgotten, and no invoice gets under-billed."

Supporting value claims, all tied to the three connected pieces (day sheet → machine service log → quick
quote builder):

- One screen per job type, not a CRM — no onboarding calls, no admin overhead (directly answers the
  persona's "no enterprise software" requirement).
- The paper job sheet the technician already trusts, digitized.
- "Pay per tech, not per job — the tool only works if you keep using it" (pricing aligned with daily
  usage, not per-job fees).
- The value proposition is honest by construction: the MVP promises only the waitlist, and the site says
  so in the Pricing section and FAQ ("no client portal, no fleet tracking, no inventory warehouse — just
  the day, the machine, and the money").

---

## 6. Design Exploration

`DESIGN-DIRECTION.md` defines three distinct visual directions, compared on eight criteria (user clarity,
trust, conversion potential, accessibility, responsive feasibility, development complexity, consistency
with product, reusability of UI patterns), each scored 1–5:

### Direction 1 — "Precision Workshop" (Dark Industrial)
- **Personality:** machine-room confidence — dark graphite surfaces, brushed-metal tones, warm brass
  fittings, hairline rules, machined precision.
- **Color:** near-black slate/charcoal base with off-white text; single brass accent (`#c9a227` family);
  amber breakdown tags and steel-blue planned tags, always paired with text.
- **Typography:** neutral grotesk (Inter/Archivo) + monospace machine-readout labels (IBM Plex Mono /
  JetBrains Mono) — the signature device: "07:45 — GRINDER DOWN", "SEC.02 / THE PROBLEM".
- **Layout:** dense, grid-locked, panel-based; 1px hairlines instead of whitespace; the hero is a dark
  day-sheet UI mock.
- **Why it fits:** looks like it belongs in the van next to the tools; strongly differentiates from
  consumer apps.
- **Complexity:** Hard — dark themes are unforgiving on contrast; dual-type and hairline density need
  deliberate 320px refinement.

### Direction 2 — "Bright Service Trust" (Clean Field-Service)
- **Personality:** daylight and competence — the front desk of a well-run service business; paper, not
  pixels; "a tool, not a toy."
- **Color:** white / warm-light-gray base; primary trust blue (`#1e6fd9` family); green for done states;
  amber reserved strictly for breakdown alerts.
- **Typography:** one humanist sans (Inter/Figtree), two weights, one scale, fluid `clamp()` sizing;
  readability over character.
- **Layout:** standard 12-col grid, generous whitespace, rounded-xl cards with soft shadows; calm
  numbered story (Problem → Features → Workflow).
- **Why it fits:** Marco is skeptical of "one more app"; a clean professional look says "made for working
  professionals," and the paper-sheet metaphor is the artifact he already trusts.
- **Complexity:** Easy — the most forgiving direction for AA contrast, responsiveness, and MVP speed.

### Direction 3 — "Bold Modern SaaS" (Vivid Accent + Big Type)
- **Personality:** start-up launch volume — oversized type, one electric copper-orange accent
  (`#c2561f` family), bento cards, motion hints.
- **Typography:** display-first oversized headlines (clamp-scaled) with a distinctive display face.
- **Layout:** asymmetric hero, bento feature grid, large numbered workflow steps, hover lifts and
  entrance motion (respecting `prefers-reduced-motion`).
- **Why it fits:** stops the scroll in the Facebook group where he'll first see it; risk: generic-SaaS
  styling can feel "not for tradespeople."
- **Complexity:** Medium.

---

## 7. Rejected Directions

Two directions were explored in full and rejected in `DESIGN-DIRECTION.md`:

### Rejected: Direction 1 — "Precision Workshop" (Dark Industrial)
**Kept as the strongest visual concept, but rejected as primary.** Reasons documented:
- Dark industrial aesthetics read "enterprise tool" — which the persona explicitly rejects (no onboarding
  calls, no overhead).
- AA contrast and 320px density carry the highest failure risk of the three directions.
- A live dark day-sheet mock is the most complex hero to implement correctly within MVP scope.
- **Recommended instead if** the brand later targets multi-tech regional companies instead of solo techs.

### Rejected: Direction 3 — "Bold Modern SaaS" (Vivid Accent + Big Type)
**Kept for its scroll-stopping power, but rejected as primary.** Reasons documented:
- The generic-modern SaaS look contradicts the deliberate "not enterprise software" and "no invented
  numbers" positioning.
- Its energy raises skepticism with exactly the audience that distrusts startup hype.
- **Recommended instead if** a future launch campaign tests purely for feed-level signup volume, or
  targets a broader audience beyond technicians.

**Placeholder — rejected direction visuals:**

> `docs/design/rejected-precision-workshop.png` and `docs/design/rejected-bold-modern-saas.png` — not
> captured yet. Add visual explorations of the two rejected directions here if created.

---

## 8. Selected Direction

**Direction 2 — "Bright Service Trust" (Clean Field-Service)** was selected and is the foundation of the
implemented design system.

**Why (from the direction document's recommendation):**
- ShotSheet's success depends on a skeptical tradesperson leaving an email — not on a designer's wow.
- The brief's positioning is honest, plain-spoken, and anti-hype ("no fake numbers," "not another
  enterprise CRM"), and Marco's stated fear is "one more app with admin overhead." A clean, professional,
  paper-sheet-adjacent look directly neutralizes that fear.
- It offers the most forgiving path to the WCAG AA and 320px responsive acceptance criteria.
- It is the easiest direction to build well within MVP scope.
- Distinctiveness is borrowed where it matters — the honest copy, the day-sheet mock, and the
  machine-model detail — rather than from a skin.

The comparison table scored Bright Service Trust highest overall (5s on user clarity, trust, accessibility,
responsive feasibility, and pattern reusability), with Precision Workshop winning only on niche
authenticity/product consistency and Bold Modern SaaS on feed-level attention.

One documented adaptation: the direction's generic "trust blue" became an **espresso-brown primary** in
`UI-SPEC.md` and `tokens.css`, to ground the trust aesthetic in the product's coffee context while keeping
the same clean field-service personality.

---

## 9. Figma Design

**Honest note:** this repository contains **no actual Figma file or exported Figma frames.** The UI
specification (`UI-SPEC.md`) was written to serve as the Figma handoff spec — it defines the frames, the
token system, component states, and section wireframes that a Figma build would follow, including a
"Figma Implementation Notes" section (name styles exactly like tokens, build 4 button variants, reuse the
hero phone mockup as a component, keep a Tokens page).

What the spec defines for a Figma build:

- **Two top-level frames:** `SS / Desktop 1440` (1440 × ~4,300) and `SS / Mobile 390` (390 × ~6,700),
  with per-section height guides (e.g., Navbar 80px, Hero 640px on desktop; Navbar 64px, Hero 620px on
  mobile) and 320/375 artboards for overflow checks only.
- **Layout system:** 1140px max container, 12-col desktop / 4-col mobile grids, 24/32/40px gutters,
  65ch body measure.
- **Component library spec:** buttons (primary/secondary/ghost × default/small), form fields
  (resting/hover/focus/error/success/disabled), cards, chips, the hero phone mockup with reusable
  job-row sub-components, and the full token layer with WCAG-verified contrast values.

**Placeholder — Figma desktop frame:**

> `docs/figma/ss-desktop-1440.png` — not in the repo. Export the `SS / Desktop 1440` frame from Figma
> here when the design is built in Figma.

**Placeholder — Figma mobile frame:**

> `docs/figma/ss-mobile-390.png` — not in the repo. Export the `SS / Mobile 390` frame from Figma here
> when the design is built in Figma.

---

## 10. Design System

The design system is implemented as a CSS custom-property token layer (`assets/css/tokens.css`), with all
values specified in `UI-SPEC.md` and verified for WCAG AA in `QA-CHECKLIST.md`:

**Color — espresso primary (`--color-primary-*`):**
- `--color-primary-700` = **#6B3F25** (espresso brown) — primary buttons, links, brand mark; white text
  on it = 8.89:1.
- Ramp: `50 #FAF6F2` (tints) → `600 #8A5331` (focus ring, 6.25:1 on white) → `700` → `800 #53301C`
  (hover) → `900 #3E2414` (dark waitlist band, white text 14.31:1) → `950 #2B180C`.

**Neutral — warm stone ramp (`--color-neutral-*`):** `50 #FAF9F7` → `900 #1C1917`, used for structure
and text. Text floors: body uses `neutral-600/700` (7.63:1 / 10.27:1 on white), headings `neutral-800`
(15.17:1), helper text `neutral-500` (4.80:1 — the lightest token that passes AA).

**Semantic colors:** success `-50/-600/-700` (#F0FDF4/#16A34A/#15803D), error `-50/-600/-700`
(#FEF2F2/#DC2626/#B91C1C), warning `-600/-700` (#D97706/#A16207), focus `#8A5331`. Message text always
uses the `-700` shade (error-700 6.47:1, success-700 5.02:1 on white).

**Typography:** `--font-sans` = Inter → system-ui → Segoe UI → Roboto → Arial; `--font-mono` = JetBrains
Mono → ui-monospace → Menlo → Consolas. **No font files are loaded** — the site renders with system-font
fallbacks by design (zero-dependency rule). Fluid `clamp()` scale: display 32→48px (800 weight),
h2 24→36px, h3 18→20px, lead 17→20px, body 16px (prevents iOS form zoom), mono eyebrow/timestamp 12→13px
uppercase. Line heights 1.1–1.6, display tracking -0.02em.

**Spacing:** 4-based scale — `4/8/12/16/20/24/32/40/48/64/80/96/128` as `--space-*` tokens; card padding
24 (mobile) / 32 (desktop), section rhythm 64 mobile / 96 desktop, 128 around the dark band.

**Layout:** `--container-max: 1140px` (≥1200px viewports, centered), gutters 24/32/40px at
mobile/tablet/desktop.

**Radii:** sm 6 / md 10 / lg 12 / xl 16 / full 999. **Shadows:** 5 levels from rgba(28,25,23,α)
(= neutral-900) + a focus shadow companion.

**Motion:** 120–150ms transitions, ease-out; all safe under `prefers-reduced-motion`.

**Breakpoints (mobile-first, min-width):** 480 (behavior only), **768** (desktop nav, 2-col grids,
gutter 32), **1024** (full type scale, 3-col grids, gutter 40), 1440 (container caps at 1140px).

Discipline rule enforced by QA grep: **no raw hex values outside tokens.css** (only `theme-color` metas
and SVG `data:` URIs, which cannot use `var()`).

---

## 11. Implementation

The site is implemented as plain static files with zero dependencies:

| File | Role |
|---|---|
| `index.html` | Full landing page — 9 sections, 465 lines |
| `privacy.html` | Privacy placeholder page, clearly labeled "MVP placeholder — not legal advice" |
| `terms.html` | Terms placeholder page, same labeling |
| `assets/css/tokens.css` | Design token layer (colors, type, spacing, radii, shadows, motion, layout) |
| `assets/css/global.css` | Reset, base elements, shared components (buttons, forms, cards, navbar, hero, chips, footer, legal, reduced motion) |
| `assets/css/main.css` | Entry stylesheet — `@import`s tokens + global, then section component styles |
| `assets/js/app.js` | All interaction logic — mobile menu (focus trap, Escape, focus return) + waitlist form validation and success/error states |

**Stack choices (all deliberate, documented in the plan's non-negotiables):** plain HTML + CSS + vanilla
JS; no build tooling; no `package.json`; no CDN libraries; no fonts from third parties; no secrets; the
waitlist form is front-end only (no `action` attribute, zero network APIs — grep-verified).

**Build process:** implemented in stages per `IMPLEMENTATION-PLAN.md`, section-by-section with a hard
STOP + report + review gate after each stage:
1. **Foundation** — project structure, `.gitignore`, tokens, global styles, navbar, hero (the minimal
   vertical slice: hero → CTA → waitlist form → success message).
2. **Sections A** — Problem / Value Proposition, Features, Workflow.
3. **Sections B** — Pricing / Business Model, FAQ, Waitlist (form JS).
4. **Sections C** — Privacy, Terms, Footer, plus broken-link verification.
5. **Audits** — responsive + accessibility, then content/product audit (found the team-size bug).
6. **QA** — full checklist, one real failure found and fixed (border contrast), re-run passed.

**Documented implementation decision:** the plan's target structure listed `nav.js` / `faq.js` /
`waitlist.js`; the shipped site merges all JS into one `app.js` and has **no FAQ JS at all** (native
`<details>/<summary>`). QA records this as harmless documentation drift.

---

## 12. Responsive Strategy

Mobile-first, per `PRODUCT-BRIEF.md` §17 and `UI-SPEC.md` §14: styles authored for the smallest screen
first and enhanced upward with `min-width` media queries.

| Width | Behavior |
|---|---|
| Base 320–479 | Single column; hero h1 clamps to 32px; gutter 24px; buttons full-width; drag handles hidden; job rows wrap within `min-width: 0` flex children |
| 480–767 | Small tablet — button groups go horizontal (behavior only, no structural change) |
| 768 (tablet) | Desktop nav bar appears (hamburger hidden), 2×2 problem grid, 4-col footer, gutter 32px |
| 1024 (small desktop) | Full type scale (h1 48px via `clamp`), 3-col feature/workflow grids, 2-col hero, gutter 40px |
| Desktop ≥1200 | Container caps at 1140px, centered |

**Stacking behavior:** problem cards 1-col → 2×2 at 768; features 1-col → 3-col at 1024; workflow
vertical timeline (48px mono-time rail) → 3-col cards at 1024; pricing and FAQ single column always
(FAQ capped at 720px); footer stacks on mobile, 4-col at 768; hero 1-col stacked → 2-col split at 1024.

**Overflow prevention (QA-verified by width math):** `overflow-x: hidden` on html/body; all grids
1-column at base; the only `nowrap` elements are short mono timestamps, chips, and toggle lines inside
flex children with `overflow-wrap: anywhere`; hero h1 ≈ 704px of glyphs at 32px renders as ~3 balanced
lines within 272px of content width; navbar fits 320px (146px used of 272px).

Browser viewport sweeps (320/375/768/1024/1440) and 200% zoom checks are recorded as MANUAL items in
QA (R-12 to R-14) since the QA environment had no browser — none are known to fail.

---

## 13. Accessibility

Implemented per `PRODUCT-BRIEF.md` §16 and `UI-SPEC.md` §16, verified by the QA accessibility suite
(14 checks, all PASS or MANUAL-with-instructions):

- **Skip link** — first element in DOM, visually hidden until focused, targets `#main-content`
  (`tabindex="-1"`).
- **Semantic landmarks** — `header`/`nav`/`main`/`section`/`footer`; one `h1` per page and no heading
  skips, script-verified on all three pages.
- **Visible focus** — global 2px `--color-focus` ring (#8A5331) + 2px offset on all interactive
  elements; form fields replace `outline: none` with a 2px primary-600 border + focus shadow; never
  removed on interactive controls (the only exception is `#main-content:focus`, a landing target).
- **AA contrast** — 31 text/state pairs + 6 component-border pairs computed with the WCAG formula; all
  pass. Body text ≥ 4.5:1 (lightest: neutral-500 at 4.80:1), UI components ≥ 3:1.
- **WCAG 1.4.11 fix (the one real QA failure)** — interactive component boundaries (form inputs,
  select, custom checkbox, outline button) originally used neutral-300/400 borders at 1.49:1–2.53:1,
  below the 3:1 requirement. Fixed with token-only changes to neutral-500 (rest) / neutral-600 (hover),
  recomputed to 4.80:1 / 7.63:1. (Details in section 19.)
- **FAQ** — native `<details>/<summary>` elements: keyboard-operable by construction (Enter/Space),
  fully readable without JavaScript, 48px-tall summaries, open state conveyed natively + chevron
  rotation (never color-only).
- **Forms** — visible associated labels, `aria-describedby` error linking, `aria-invalid`, `role="alert"`
  form-level errors, `role="status"` success panel (focused on show), `aria-busy` during the simulated
  submit, values preserved on error, `inputmode="email"`, 16px base text (no iOS auto-zoom).
- **Reduced motion** — `prefers-reduced-motion: reduce` zeroes animation/transition durations and
  disables smooth scroll; all motion is opacity/transform/color, no parallax, no auto-scroll.
- **Touch targets** — 44×44 minimum everywhere (48px preferred): nav links 48px rows, hamburger 44×44,
  buttons 48px (44px small), inputs/select 48px, consent row 44px, FAQ summaries 48px, skip link 44px.
- **No color-only meaning** — priority chips always pair color with text ("Breakdown", "Planned",
  "Quote sent"); decorative SVGs are `aria-hidden`; the hero mockup is `role="img"` with a full
  descriptive `aria-label`.
- **Buttons ≠ links** — `.btn` elements are never underlined; text links are.

---

## 14. AI-Assisted Development

The project ran as a staged, multi-agent OpenCode workflow with a hard stop-and-report gate after each
stage (per `AI-LOG.md` §6). Each agent operated on the approved artifacts of the previous stage:

1. **Product brief agent** — inspected the repo, wrote `PRODUCT-BRIEF.md` (19 required sections; no code).
2. **Design direction agent** — created `DESIGN-DIRECTION.md` (three directions, 8-criterion comparison,
   recommendation: Bright Service Trust).
3. **UI spec agent** — created `UI-SPEC.md` (frames, layout/spacing systems, typography, color tokens,
   component states, per-section wireframes, Figma implementation notes).
4. **Implementation plan agent** — created `IMPLEMENTATION-PLAN.md` (18 phases, acceptance criteria per
   phase, minimal vertical slice, branch-per-feature Git plan, 11 open decisions requiring user input).
5. **Foundation agent** — structure, `.gitignore`, `tokens.css`, `global.css`, navbar, hero; STOP.
6. **Sections agent A** — Problem, Features, Workflow; STOP.
7. **Sections agent B** — Pricing, FAQ, Waitlist (form JS in `app.js`); STOP.
8. **Sections agent C** — `privacy.html`, `terms.html`, footer, broken-link verification.
9. **Audit agent** — responsive (320–desktop) and accessibility audit of the complete site; applied the
   team-size form fix (see section 19).
10. **Content audit agent** — product-designer pass verifying one coherent story
    (Problem → User → Solution → Benefits → How It Works → Business Model → FAQ → Waitlist); found the
    privacy-page/form mismatch.
11. **QA agent** — created and executed `QA-CHECKLIST.md` (67 checks, executed twice), fixed the one
    failure found (FIX-01 border contrast), re-ran the suite.
12. **Analytics plan agent** — wrote `ANALYTICS-PLAN.md` (conceptual events only; no analytics code).
13. **Documentation agents** — README and AI-LOG.

The human (student) reviewed every stage report and approved each next stage; no stage auto-continued
past its gate.

---

## 15. AI Suggestions Accepted

Real accepted suggestions, documented in `AI-LOG.md` §3:

1. **"Bright Service Trust" design direction.** The design-direction agent presented three directions,
   scored them on 8 criteria, and recommended Bright Service Trust. Accepted; it is the foundation of
   the implemented design system (espresso-brown primary, stone neutrals, mono accents, paper-sheet
   metaphor).
2. **Validated waitlist form with consent.** The form implemented per the brief: name + email + optional
   team-size select, visible labels, consent checkbox, per-field validation with `aria-invalid` /
   `aria-describedby`, `role="alert"` form-level error, simulated submit (`aria-busy` + 900ms delay),
   `role="status"` success panel, and zero network requests (grep-verified: no `fetch`/`XHR`/
   `sendBeacon`).
3. **Native `<details>/<summary>` FAQ instead of a JS accordion.** Accepted because it keeps FAQ content
   interactive and readable without JavaScript, is keyboard-accessible natively (Enter/Space), and needs
   zero JS.
4. **Audit agent's copy/form consistency fix.** The audit agent's fix — adding the optional team-size
   select to the waitlist form so the page matched the privacy-page copy that referenced it — was
   accepted and applied.

---

## 16. AI Suggestions Rejected

Real rejected suggestions, documented in `AI-LOG.md` §4, and why (§5):

1. **The UI-SPEC's 3-card pricing grid → a single honest card.** UI-SPEC §17.6 specified a three-card
   pricing layout (Waitlist / Early access / Waitlist members). The pricing agent implemented **one
   honest emphasized card** plus a "What we'll charge for later" list instead, because three cards with
   no real prices would imply fake tiers. No invented euro amounts, no fake plan comparison.
2. **A 4–6 feature request → exactly 3 features.** A section prompt allowed several features, but the
   implementing agent built exactly three cards (day sheet, machine service log, quick quote builder)
   because the approved brief pins the MVP scope at those three connected pieces. No fourth "filler"
   feature was invented to pad the grid.
3. **Google Fonts → system font stacks.** The UI-SPEC stacks name Inter and JetBrains Mono, but no font
   files are loaded — the site intentionally renders with system-font fallbacks. Zero dependencies,
   zero CDN requests (grep-verified).
4. **No `faq.js` created.** The plan's target structure listed `nav.js`/`faq.js`/`waitlist.js`; the
   implementation merged navigation and form logic into a single `app.js` and deliberately skipped
   `faq.js` because the native-details FAQ needs no JavaScript.

**Rationale themes:** brief-first (the approved brief beats generic prompts); no fake data (fake tiers
and invented numbers are worse than honest gaps); zero-dependency rule (no third-party fonts or CDNs);
honest-business-model rule (only promise what is real).

---

## 17. Manual Corrections

**OPEN ITEM — none recorded yet. This section is intentionally not fabricated.**

Per `AI-LOG.md` §9: as of this writing, **no student manual corrections have occurred in this session.**
The student's involvement so far has been at the workflow's stop-and-report gates (reviewing each
agent's report and approving the next stage). The audit agent's team-size fix (section 19) was an
**AI-side correction**, not a manual student edit.

> **To the student:** when you make a manual change to this project (any edit you perform yourself
> rather than an AI agent), record it here with the date, the file, what you changed, and why — for
> example a copy preference, a design tweak, or a hand-made fix. Do not leave this section empty at
> release time if a manual correction has actually occurred — but do not invent one either. Honesty
> beats completeness.

---

## 18. QA Findings

`QA-CHECKLIST.md` was created and executed **twice** (initial run + post-fix re-run) using real tooling
where no browser was available: static analysis, `node --check`, link/asset resolution scripts, WCAG
contrast math scripts, and grep verification. Checks requiring a rendered browser are marked `[MANUAL]`
with exact instructions.

**Results summary (post-fix run):**

| Category | Tests | PASS | FAIL | MANUAL |
|---|---|---|---|---|
| Functional | 25 | 22 | 0 | 3 |
| Responsive | 14 | 11 | 0 | 3 |
| Accessibility | 14 | 11 | 0 (1 fixed → PASS) | 3 |
| Visual | 7 | 6 | 0 | 1 |
| Performance / basic quality | 7 | 6 | 0 | 1 |
| **Total** | **67** | **56** | **0 remaining** | **11** |

- **Failures found:** 1 — **FIX-01, WCAG 1.4.11**: interactive component borders below 3:1
  (see section 19).
- **Fix applied + re-tested:** 6 border token changes in 2 CSS files → re-computed 4.80:1 / 7.63:1
  (≥ 3:1) → PASS. Full suite re-run: 53/53 static checks PASS, JS syntax re-checked.
- **The two real fixes in the project:** (1) the **team-size copy-vs-form mismatch** found by the
  content audit (fixed before QA); (2) the **border contrast failure** found and fixed by QA (FIX-01).
  Both are described in section 19.
- **Files changed during QA:** `assets/css/global.css` and `assets/css/main.css` only. No HTML or JS
  files changed; no features added.
- **Notable static-check coverage:** all 23 index hrefs + 11 legal-page hrefs resolve; one `h1` per page
  and no heading skips; zero `<img>` tags (visuals are token-built HTML/SVG); zero raw hex outside
  tokens.css; zero `console.`/`fetch`/`XHR`/`sendBeacon`/`location.` in JS; zero external URLs/CDNs;
  `node --check` clean (Node v24.18.0).

**Placeholder — QA evidence:**

> `docs/screenshots/qa-evidence.png` — not captured yet. Add a screenshot of the executed checklist
> (or the QA console run) here. Full evidence already lives in `QA-CHECKLIST.md`.

---

## 19. Bug Fixed

**The privacy.html / team-size copy-vs-form mismatch** (found by the content audit agent; the QA border
fix is documented separately below).

- **Problem:** `privacy.html` stated that joining the waitlist asks for "a name, an email address, and
  an optional team size," but the waitlist form on `index.html` had **no team-size field** at the time.
  The page copy promised a form field that did not exist. (Two related copy strings also referenced the
  team-size field and needed correcting for consistency.)
- **Root cause:** the form and the legal-page copy were written by different section agents without a
  cross-artifact consistency pass in between — a copy-vs-code contradiction invisible to code-focused
  checks.
- **Fix:** the audit agent added the optional team-size `<select>` ("Just me" / "2–3 techs" / "More
  than 3") to the waitlist form in `index.html`, and corrected the two copy strings so the privacy page,
  the FAQ, and the form all describe the same fields.
- **Verification:** current files confirm consistency — `index.html` has the team-size select;
  `privacy.html` says "a name, an email address, and an optional team size"; the FAQ data answer says
  the same. QA check F-22 and the content-audit pass both re-verified the page.

**Second real bug — FIX-01 (found by the QA agent):**
- **Problem:** resting borders of `.form-input`, `.form-select`, `.form-check__box`, and the outline
  `.btn--secondary` used `--color-neutral-300` (#D6D3CC on white = **1.49:1**); hover borders used
  `--color-neutral-400` (**2.53:1**). WCAG 1.4.11 requires interactive component boundaries ≥ **3:1**.
- **Root cause:** the UI-SPEC design designated neutral-300 as "input borders (resting)" — a choice
  that cleared text-contrast review (4.5:1 applies to text, not component boundaries) but was never
  checked against 1.4.11.
- **Fix (token-only, no features):** borders → `--color-neutral-500` (rest) / `--color-neutral-600`
  (hover) in `global.css` and `main.css`. neutral-500 is the lightest neutral token reaching 3:1.
- **Verification:** all six affected pairs recomputed (resting 4.80:1, hover 7.63:1, 7.25:1 on the
  tinted hover background — all ≥ 3:1); grep confirmed no interactive-component border remains on
  neutral-300/400; full QA suite re-run passed.

---

## 20. Final Product

The shipped MVP is a **9-section single-page landing site + 2 legal placeholder pages**:

1. **Navbar** — sticky, wordmark + 5 anchor links + waitlist CTA; hamburger with in-flow accessible
   panel below 768px; no-JS fallback via `<noscript>`.
2. **Hero** — hook h1 "Your day is your notepad. It shouldn't be.", lead naming the three pains, both
   CTAs ("Join the early-access waitlist" / "See how it works"), and a **token-built "today's job
   sheet" phone mockup** (3 jobs: 06:45 breakdown at Café Bloom, 10:00 descale at Roast Works, 14:30
   quote at Daily Grind) — pure HTML/CSS/SVG, no image files.
3. **Problem / Value Proposition** — scenario lead, 4 pain cards (double-booked days, lost context,
   forgotten parts & pricing with the €180-gasket quote strip, evening paperwork), and the core value
   proposition.
4. **Features** — exactly 3 cards mapped to the 3 connected pieces (day sheet, machine service log,
   quick quote builder) with "connects to" mono lines and an honesty footnote (no portal/fleet/
   inventory).
5. **How It Works / Workflow** — 3-step timeline (06:45 breakdown → 10:00 machine log → 14:30 quote
   sent) with mini job-strips, the anchor target of the secondary CTA.
6. **Pricing / Business Model** — one honest emphasized card ("The model, plainly: waitlist now,
   subscription later.") + "What we'll charge for later" list; **zero euro amounts**; waitlist price
   lock; "pay per tech, not per job" note.
7. **FAQ** — 6 real technician questions as native `<details>/<summary>` items (device, offline/dead
   zones, early-access date, cost, data, client privacy).
8. **Waitlist / CTA** — dark band with centered form card: name + email (required, validated) +
   optional team size + consent checkbox; per-field errors, `role="alert"` form error, simulated
   submit, `role="status"` success panel; front-end only, zero network requests.
9. **Footer** — brand, product links, legal links (Privacy/Terms placeholders + back to top), contact
   note, MVP note, © 2026.

Plus `privacy.html` and `terms.html` — both clearly labeled "MVP placeholder — not legal advice", both
honest about what the MVP does (front-end-only form, no tracking, no legal entity invented).

**Honest feature list:** everything above works as shipped — anchor navigation (23 verified hrefs),
mobile menu with focus management, form validation with accessible states, keyboard-usable FAQ,
responsive layout at all required widths. **Not included, by design:** any real app functionality, any
backend, any analytics, any images, any external resources.

**Placeholder — final website screenshots:**

> `docs/screenshots/desktop-1440.png`, `docs/screenshots/tablet-768.png`,
> `docs/screenshots/mobile-320.png`, `docs/screenshots/mobile-375.png`, `docs/screenshots/mobile-1024.png`
> — none captured yet (no browser in the QA environment). Add screenshots of the final site at each
> breakpoint, per `IMPLEMENTATION-PLAN.md` Phase 16.

---

## 21. Live Deployment

**NOT deployed — honestly.** There is no live URL and no hosting decision yet. Per
`IMPLEMENTATION-PLAN.md` Phase 18, the deployment target (Netlify, GitHub Pages, or other) is a user
decision, and **no push, tag, or publish happens without explicit approval.**

The site is a fully static bundle that can be hosted anywhere a static server runs once that decision
is made. For local review:

```
npx serve .
```

then open the printed URL (default `http://localhost:3000`), or simply open `index.html` directly —
the site works over `file://` (JS runs normally, verified in QA P-07 notes).

**Placeholder — live URL:**

> `https://shotsheet.example.com` — add the real deployed URL here when the site is deployed and
> approved.

---

## 22. Limitations

Honest limitations of the current MVP (per the brief's out-of-scope list and QA observations):

- **Front-end-only waitlist form** — no backend, database, or email-sending integration. Submissions
  show a success state client-side but are not stored or sent anywhere. This is stated on the form, in
  the Privacy page, in `ANALYTICS-PLAN.md`, and in this case study.
- **Placeholder legal pages** — Privacy and Terms are clearly labeled MVP placeholders, not legal
  advice; no legal entity, jurisdiction, or contact address exists yet.
- **No analytics code** — `ANALYTICS-PLAN.md` is a conceptual event plan only (9 events defined);
  no analytics library is installed and no data has been collected.
- **No screenshots** — the QA environment had no browser, so no breakpoint screenshots exist yet
  (placeholders in sections 2, 7, 9, 18, 20).
- **System fonts, not Inter/JetBrains Mono** — the CSS declares the Inter/JetBrains Mono stacks per the
  UI spec, but no font files are loaded, so the site renders with system-font fallbacks (an intentional
  zero-dependency choice).
- **No backend, period** — no auth, no accounts, no storage, no email, no analytics endpoint.
- **Browser-only checks pending** — 11 QA checks are MANUAL items (viewport sweeps, keyboard
  walkthrough, screen-reader spot check, network-tab check); none are known to fail, but they have not
  been executed in a real browser.
- **Team-size field is optional** — present but not required for submission.
- **No real product yet** — the ShotSheet app (job board, service log, quote builder) is behind the
  waitlist and not part of this MVP.
- **Cosmetic edge case (QA observation):** the mobile-menu `aria-expanded` can stay `"true"` if the
  viewport is resized from open-mobile to desktop; the toggle is hidden at ≥768px, so it is
  inconsequential.
- **Unused CSS residue (QA observation):** `.form-helper`, `.btn--ghost`, `.form-input--success`,
  `.form-select--success`, `.form-message--success`, and a few unused tokens remain — harmless
  component-library residue.

---

## 23. Future Backlog

From the out-of-scope list in `PRODUCT-BRIEF.md` §13 and open decisions in `IMPLEMENTATION-PLAN.md` §4.
None of it is built, shown, or promised on the page:

- **Backend waitlist storage** — a real signup backend that stores submissions and lets the conversion
  count be trusted (the prerequisite for any real analytics reporting, per `ANALYTICS-PLAN.md` §5).
- **The actual ShotSheet app** — job board / day sheet, per-machine service log, quick quote builder
  (sits behind the waitlist).
- **Real pricing tiers** — a tentative flat monthly subscription per technician with a small-team tier
  for 2–3 techs; announced only when real, with the waitlist price lock honored.
- **Client portal / café-facing booking** — café/customer-facing booking portal or status tracking for
  café owners.
- **Fleet tracking** — vehicle tracking, route optimization, GPS (explicitly rejected for the MVP).
- **Real authentication, accounts, or dashboards** for technicians.
- **Payment processing, billing, or invoicing functionality.**
- **A technician mobile app or PWA.**
- **Parts inventory management** or supplier ordering.
- **Localization / multi-language support.**
- **Testimonials, customer logos, or user-count statistics** — only when real data exists.
- **Analytics implementation** per `ANALYTICS-PLAN.md` (deferred by design; first-party, cookieless,
  no PII in events).
- **Screenshots at all breakpoints** and **deployment** (user decision pending).

---

## 24. Key Learnings

Real learnings from this project, recorded in `AI-LOG.md` §12 and the QA/README documentation:

1. **Brief-first decisions beat prompt-driven improvisation.** When a generic section prompt conflicted
   with the approved brief's pinned MVP scope (exactly 3 features, out-of-scope list), the brief won —
   and the page stayed coherent because every agent operated on approved artifacts rather than
   improvising.
2. **Audit-before-QA catches copy/form contradictions.** The content audit found that the privacy page
   promised a team-size form field that didn't exist. A cross-artifact consistency pass (page copy vs.
   form vs. legal copy) is worth doing before QA starts — copy bugs are invisible to code-focused
   checks.
3. **WCAG 1.4.11 (UI-component contrast) is a separate requirement from text contrast.** The 4.5:1
   text rule does not cover interactive component boundaries (3:1). The neutral-300 input border passed
   text review but failed 1.4.11 — QA found it only because it explicitly tested component borders, and
   the minimal fix was darkening to neutral-500.
4. **Native `<details>/<summary>` is the right FAQ pattern for a no-JS-resilient site.** It provides
   toggle behavior, keyboard support, and accessible semantics with zero JavaScript, satisfying
   "content usable without JS" by construction — and it removed an entire JS file from the plan.
5. **CSS custom-property tokens enforce design-system discipline.** All colors/spacing/type live in
   `tokens.css`; grep verified no raw hex in component CSS. This made the QA contrast fix a two-file,
   six-line change instead of a hunt through hardcoded values.
6. **Multi-agent, phased delivery with stop-and-report gates keeps scope in check.** Split the work
   into focused agent tasks (brief → direction → spec → plan → foundation → sections → audits → QA →
   docs) with hard gates; the result was a coherent site with no scope drift, and the human review
   points caught or unblocked real issues.
7. **Honest-MVP constraints are a design tool, not a limitation.** "No invented numbers" forced a
   better pricing section (one honest card instead of three fake tiers) and zero fake social proof —
   and the honesty is itself the trust story for the persona.
8. **Mobile-first, token-driven responsive work prevents overflow by construction.** Fluid `clamp()`
   type (32→48px display), 1-col → 2×2 → 3-col grid progressions, and width math at 320px kept every
   required breakpoint overflow-free.

---

*This case study reflects the actual repository state of the ShotSheet Day 12 MVP. Every claim is
verifiable against the files in this repo; everything planned but not yet real is marked as a
placeholder. No metrics, corrections, or results are invented.*