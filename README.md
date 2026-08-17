# Startup MVP Marketing Site

**Day 12 Weekly Integration — Product Design to Responsive Startup MVP**

This repository is the Day 12 Weekly Integration project: it takes a startup idea from product brief and design exploration through to a responsive, coded MVP marketing site. The product is **ShotSheet**, a mobile-first job-scheduling and job-sheet tool for independent espresso machine service technicians. The MVP is a complete landing page with a working front-end waitlist form — the actual product sits behind the waitlist.

> Every claim in this README was verified against the actual files in this repository. Planned-but-not-real items are explicitly labeled as such. No fake testimonials, statistics, pricing, or URLs are used.

---

## Overview

The project followed a full product-engineering workflow (documented in `AI-LOG.md` and `IMPLEMENTATION-PLAN.md`):

1. Product brief — problem, target user, value proposition, MVP scope
2. Design exploration — three visual directions, one selected
3. UI specification — design tokens, layout, wireframes (Figma handoff spec)
4. Phased implementation — one section at a time, each reviewed before continuing
5. Audits — responsive, accessibility, and content/story audits with fixes
6. QA — 67-point checklist executed and recorded
7. Documentation — README, AI log, analytics plan, release notes, case study

The site is a static bundle of plain HTML, CSS, and vanilla JavaScript — zero dependencies, zero build tooling — and can be opened directly in a browser or served from any static host.

---

## Product Brief

Source: `PRODUCT-BRIEF.md` (the full brief is the source of truth for all site content).

| Item | Detail |
|---|---|
| **Product name** | ShotSheet — "Shot" for espresso shots and on-site work, "Sheet" for the job sheet that is the core artifact of a service call |
| **Target user** | "Marco, the solo espresso technician" — ~28–45, runs a one- or two-person espresso machine repair business within a 50–80 km radius, works from a van, phone-first, explicitly rejects "enterprise" software |
| **Problem** | Independent technicians run their business from memory, text threads, a paper notepad, and a generic calendar: days get double-booked, context (machine model, parts) is lost between call and site, quotes are under-billed because history isn't searchable, and end-of-day paperwork eats the evening. "The technician's brain is the database, and the database has no backup." |
| **Solution** | One mobile-first tool with three connected pieces: a day-sheet job board, a per-machine service log, and a quick quote builder — deliberately not a full CRM |
| **Value proposition** | "ShotSheet turns the technician's brain and text thread into one job sheet, so no call gets missed, no part gets forgotten, and no invoice gets under-billed." |
| **Primary CTA** | "Join the waitlist" — leads to the waitlist form (name + email + optional team size, with consent language) |
| **Business model** | Waitlist → early-access subscription (tentative flat monthly fee per technician, price locked for early waitlist members). No invented pricing is shown — pricing will only be announced when real |

---

## Features

Only implemented features are listed. All are live in this repository:

- **Responsive navigation** — sticky header with section anchors, accessible mobile hamburger menu (focus trap, Escape, focus return), no-JS fallback via `<noscript>`
- **Hero section** — problem-naming headline, primary CTA ("Join the waitlist"), secondary CTA ("See how it works"), and a CSS/SVG-built "today's job sheet" phone mockup
- **Problem / value proposition** — a concrete technician's morning scenario, the honest current workaround (phone + text + paper), pain cards, and the core value proposition
- **Features** — three cards (day sheet, machine service log, quick quote builder), each mapped to a named problem, with inline SVG icons
- **Workflow / how it works** — three-step "one day with ShotSheet" story matching the hero's sample jobs
- **Pricing / business model** — a single honest card: free during early access, flat subscription later, no fake euro amounts
- **FAQ** — six real technician questions built on native `<details>/<summary>` (keyboard-operable, works without JavaScript)
- **Waitlist form** — name + email (required, validated) + optional team-size select + mandatory consent checkbox; inline errors, success state, zero network requests (front-end only by design)
- **Privacy placeholder** (`privacy.html`) — clearly labeled "MVP placeholder — not legal advice"
- **Terms placeholder** (`terms.html`) — clearly labeled "MVP placeholder — not legal advice"
- **Responsive design** — mobile-first at 320/375/768/1024/desktop breakpoints
- **Accessibility** — semantic landmarks, skip link, one `h1` per page, visible focus states, AA-verified contrast, reduced-motion support, 44px+ touch targets

---

## Design Process

- **Product brief** (`PRODUCT-BRIEF.md`) — defined the product story, persona, funnel, MVP scope, and acceptance criteria before any code was written
- **Wireframe** — section-by-section wireframe specifications (navbar, hero, problem, features, workflow, pricing, FAQ, waitlist, footer) are documented in `UI-SPEC.md`
- **Design exploration** — three distinct visual directions were created and compared in `DESIGN-DIRECTION.md` (user clarity, trust, conversion, accessibility, responsive feasibility, complexity)
- **Selected design direction** — **"Bright Service Trust" (Clean Field-Service)**: white/warm-light-gray base with generous negative space, espresso-brown primary accent, monospace accents echoing job sheets (timestamps, job numbers, section eyebrows), rounded cards, soft shadows
- **Figma refinement** — `UI-SPEC.md` is the Figma handoff specification: desktop/mobile frames, container widths, spacing system, typography scale, color tokens with computed contrast ratios, buttons, form fields, cards, navigation, breakpoints, and interactive states. No `.fig` file exists in this repository — the spec is the design source
- **Reused Day 11 UI patterns** — **honest note:** the Day 11 UI Kit is not present in this repository, so no patterns were copied from it. Shared patterns (cards, buttons, form fields, focus states, mobile menu) were built fresh from `UI-SPEC.md`, `DESIGN-DIRECTION.md`, and `PRODUCT-BRIEF.md` §16–17
- **Newly learned concepts** — design tokens as CSS custom properties (single source of truth, no raw hex in component CSS); mobile-first authoring with `clamp()`-based fluid type; native `<details>/<summary>` accordions instead of a JS FAQ; accessible form validation (`aria-invalid`, `aria-describedby`, `role="alert"`/`role="status"`, focus management); CSS-only SVG illustrations (the site contains zero `<img>` tags); single-file vanilla JS architecture

---

## Tech Stack

No dependencies are installed — there is no `package.json`, no framework, no CDN library, no external font, and no build tooling.

| File | Role |
|---|---|
| `index.html`, `privacy.html`, `terms.html` | Semantic HTML pages |
| `assets/css/tokens.css` | Design token layer — all colors, type scale, spacing, radii, shadows, and motion as CSS custom properties |
| `assets/css/global.css` | Reset, base elements, and shared components (buttons, forms, cards, navbar, footer, helpers) |
| `assets/css/main.css` | Entry stylesheet; `@import`s tokens + global, then section styles |
| `assets/js/app.js` | Vanilla JS: mobile menu toggle, sticky-header shadow, waitlist form validation and states |

---

## Project Structure

```
day-12-startup-mvp-site/            (repository: week-02-startup-mvp-site)
├── index.html                      # Landing page (9 sections)
├── privacy.html                    # Privacy placeholder page
├── terms.html                      # Terms placeholder page
├── assets/
│   ├── css/
│   │   ├── tokens.css              # Design tokens (CSS custom properties)
│   │   ├── global.css              # Base + shared components
│   │   └── main.css                # Entry point + section styles
│   ├── js/
│   │   └── app.js                  # Mobile menu + waitlist form logic
│   └── img/
│       └── .gitkeep                # No image assets — visuals are CSS/SVG-built
├── PRODUCT-BRIEF.md                # Product brief (source of truth for content)
├── DESIGN-DIRECTION.md             # Three visual directions + selection
├── UI-SPEC.md                      # UI/component specification + wireframes
├── IMPLEMENTATION-PLAN.md          # Phase-by-phase implementation plan
├── ANALYTICS-PLAN.md               # Conceptual analytics plan (not implemented)
├── QA-CHECKLIST.md                 # QA results (67 tests)
├── ACCEPTANCE-AUDIT.md             # Final acceptance audit (24 PASS / 1 NEEDS REVIEW)
├── RELEASE-NOTES.md                # v1.0.0 release preparation
├── AI-LOG.md                       # AI-assisted development log
├── DEMO-SCRIPT.md                  # Two-minute demonstration script
├── CASE-STUDY.md                   # Portfolio case study
├── README.md                       # This file
└── .gitignore
```

---

## Getting Started

There is **no `package.json`** in this project, so there are no dependencies to install and no production build step. The commands below are the only ones needed.

**1. Clone the repository**

```bash
git clone https://github.com/<your-username>/week-02-startup-mvp-site
```

(Replace `<your-username>` with the actual GitHub account. The local folder created by the clone is `week-02-startup-mvp-site`; the workspace folder used during development is `day-12-startup-mvp-site`.)

**2. Enter the project directory**

```bash
cd week-02-startup-mvp-site
```

**3. Install dependencies**

None — the project has zero dependencies and no install step.

**4. Run the development server**

```bash
npx serve .
```

Then open the printed URL (default `http://localhost:3000`). Any static file server works. Alternatively, open `index.html` directly in a browser — the site works over `file://` (verified in QA).

**5. Production build**

None exists — the repository *is* the deployable static bundle. Upload the folder contents to any static host.

**Verification command used during QA:**

```bash
node --check assets/js/app.js
```

---

## Responsive Design

Mobile-first, per `PRODUCT-BRIEF.md` §17 and `UI-SPEC.md` §14.

| Width | Behavior |
|---|---|
| 320–479 (mobile) | Single column; hero `h1` clamps to 32px; 24px gutters; full-width buttons; touch targets ≥44px |
| 480–767 | Small tablet — button groups go horizontal; no structural change |
| 768 (tablet) | Desktop nav bar replaces the hamburger; 2-column grids; 32px gutters |
| 1024 (small desktop) | Full type scale (`h1` 48px); 3-column grids; 40px gutters |
| Desktop ≥1200 | Container caps at 1140px, centered |

How each element type behaves:

- **Navigation** — collapses to an accessible hamburger menu below 768px; the expanded menu is an in-flow panel (no overlap) with focus trap and Escape-to-close
- **Typography** — fluid `clamp()`-based scale; the hero heading wraps to ~3 balanced lines at 320px without truncation or overflow
- **Cards** — problem cards 1-col → 2-col @768; feature cards 1-col → 3-col @1024
- **Forms** — full-width inputs with 48px tap height on mobile; `inputmode="email"` and `autocomplete` attributes set
- **Images** — no `<img>` tags exist; all visuals are responsive CSS/SVG that scale with the container

QA verified no horizontal overflow sources at 320px (logic/static analysis). Browser viewport sweeps are listed as MANUAL items R-12–R-14 in `QA-CHECKLIST.md`.

---

## Accessibility

Implemented per `PRODUCT-BRIEF.md` §16 and `UI-SPEC.md` §16:

- **Semantic HTML** — `header`/`nav`/`main`/`section`/`footer` landmarks; skip link as first element
- **Heading hierarchy** — one `h1` per page, no heading-level skips (script-verified)
- **Form labels** — every field has a visible, associated `<label>`; `aria-describedby` wires helper/error text; `aria-invalid` set and cleared in JS
- **Keyboard navigation** — focus order matches visual order; mobile menu traps focus and returns it on close; FAQ toggles natively (Enter/Space)
- **Focus states** — visible `:focus-visible` 2px ring everywhere; never `outline: none` without a replacement
- **Alt text** — no `<img>` tags exist; decorative SVGs are `aria-hidden`; the hero job-sheet mock uses `role="img"` with a descriptive `aria-label`
- **Contrast** — 31 text/state pairs + 6 component-border pairs computed with the WCAG formula; all pass AA after FIX-01 (see Testing & QA)
- **Accessible interactive elements** — buttons/links visually distinct; FAQ content readable without JavaScript; `prefers-reduced-motion` disables animation and smooth scroll; color never carries meaning alone (priority chips also have text labels)

---

## Testing & QA

Full results, executed twice (initial run + post-fix re-run), in `QA-CHECKLIST.md`:

- **67 tests total: 56 PASS, 0 FAIL, 11 MANUAL** (browser-only checks with exact instructions — no browser was available in the QA environment)
- Categories: Functional 25 · Responsive 14 · Accessibility 14 · Visual 7 · Performance/basic quality 7

Coverage by area:

- **Responsive testing** — 320/375/768/1024/desktop overflow, wrapping, grid stacking, touch-target analysis (logic-based; browser sweeps marked MANUAL)
- **Navigation testing** — all 23 hrefs on `index.html` and 11 each on the legal pages resolve; menu toggle, focus trap, Escape, no-JS fallback verified by trace
- **Form testing** — empty submit, short name, bad email, unchecked consent, submit flow, value preservation on error, zero network requests, form reset after success
- **FAQ testing** — native `<details>/<summary>` toggling, six unique real questions, JS-disabled usability
- **Link testing** — Privacy/Terms links, footer links, no dead `href="#"` placeholders
- **Console/error checks** — `node --check assets/js/app.js` clean (Node v24.18.0); zero broken assets; zero external URLs/CDNs
- **Accessibility checks** — heading hierarchy, labels, focus states, 31 contrast pairs + 6 border pairs computed, reduced motion, error/success announcement patterns

**One failure found and fixed — WCAG 1.4.11 (Non-text Contrast):** interactive component borders (form inputs, select, custom checkbox, outline button) used `neutral-300`/`neutral-400` at 1.49:1–2.53:1, below the 3:1 requirement. Fixed with token-only changes in `global.css` and `main.css` (borders → `neutral-500` rest / `neutral-600` hover; recomputed 4.80:1 / 7.63:1 → PASS). No HTML or JS changed; no features added during QA.

---

## Analytics Plan

`ANALYTICS-PLAN.md` defines a conceptual, privacy-first event taxonomy for the waitlist MVP: `page_view`, `hero_cta_click`, `feature_section_view`, `pricing_view`, `faq_open`, `waitlist_start`, `waitlist_submit`, `waitlist_success`, `waitlist_error`. Each event specifies its trigger, purpose, minimal properties, and privacy considerations.

**Status: plan only — not implemented.** No analytics library is installed, no analytics code exists, and no data has been collected. The plan mandates: first-party only, no cross-site tracking, no fingerprinting, no session replay, and no personal data in event properties (the waitlist email stays in the form, never in events).

---

## AI-Assisted Development

OpenCode was used as a product-engineering pair throughout this project. The full record — prompts, product decisions, AI suggestions accepted and rejected (with reasons), tasks performed, errors encountered and solved, and learnings — is documented in `AI-LOG.md`.

The workflow ran as staged agent tasks: product brief → design direction → UI spec → implementation plan → phased implementation (one section at a time) → audits → QA → documentation. Between stages, the student reviewed the generated changes before work continued, and manual corrections are logged in `AI-LOG.md` §9 (open for the student's entries — nothing is fabricated there).

---

## Design / Support Artefacts

All of these files exist in this repository:

- `PRODUCT-BRIEF.md` — product story, persona, funnel, MVP scope, acceptance criteria
- `DESIGN-DIRECTION.md` — three visual directions, comparison, and the selected direction
- `UI-SPEC.md` — UI/component specification with wireframes (Figma handoff)
- `IMPLEMENTATION-PLAN.md` — phase-by-phase implementation plan with acceptance criteria
- `QA-CHECKLIST.md` — executed QA checklist with results
- `ANALYTICS-PLAN.md` — conceptual analytics event plan
- `AI-LOG.md` — AI-assisted development log
- `ACCEPTANCE-AUDIT.md` — final Day 12 acceptance audit
- `RELEASE-NOTES.md` — v1.0.0 release preparation
- `DEMO-SCRIPT.md` — two-minute demonstration script
- `CASE-STUDY.md` — portfolio case study

---

## Screenshots

No screenshots have been captured yet (the QA environment had no browser available). When captured, place them in:

```
docs/screenshots/
```

Suggested filenames: `desktop-1440.png`, `tablet-768.png`, `mobile-375.png`, `mobile-320.png`, plus one per major section, a Figma frame capture, and a deployment capture. This section will be filled in with real images — no placeholder links are used.

---

## Deployment

- **Live demo:** not deployed — no live URL exists yet. The site is a fully static bundle and can be hosted anywhere a static server runs once a hosting decision is made (Netlify, GitHub Pages, or other)
- **GitHub repository:** `week-02-startup-mvp-site` (link placeholder — the repository URL will be added here once the repo exists online)

Per `IMPLEMENTATION-PLAN.md` Phase 18, no push, tag, or publish happens without explicit approval.

---

## Limitations

Honest MVP limitations, per `PRODUCT-BRIEF.md` §13 (out-of-scope list):

- **Front-end-only waitlist form** — no backend, database, or email-sending integration; submissions show a success state client-side but are not stored or sent anywhere (stated on the form and in the Privacy page)
- **Placeholder legal pages** — Privacy and Terms are MVP placeholders, not legal advice; no legal entity, jurisdiction, or contact address exists yet
- **No analytics installed** — `ANALYTICS-PLAN.md` is a plan only
- **System fonts** — CSS declares Inter/JetBrains Mono stacks per the UI spec, but no font files are loaded; the site renders with system-font fallbacks (intentional zero-dependency choice)
- **No screenshots or browser-based QA yet** — 11 QA items are marked MANUAL pending a real browser pass
- **Not deployed and not released** — no live URL, no tag, no commits exist yet
- **The actual product doesn't exist yet** — the ShotSheet app (job board, service log, quote builder) sits behind the waitlist

---

## Future Improvements

Backlog, from `PRODUCT-BRIEF.md` §13 and `IMPLEMENTATION-PLAN.md`:

- **Backend waitlist storage** — connect the form to a real backend/database with email confirmation (prerequisite for trusting conversion numbers)
- **The ShotSheet app itself** — job board/day sheet, per-machine service log, quick quote builder
- **Real pricing tiers** — announced only when finalized
- **Analytics implementation** per `ANALYTICS-PLAN.md`
- **Screenshots at all breakpoints and deployment** — pending a browser QA pass and a hosting decision
- **Day 12 stretch feature:** "Lightweight privacy-friendly page-view counter using serverless functions once serverless functions are taught."

---

## Release

- **Target version:** v1.0.0 (preparation documented in `RELEASE-NOTES.md`)
- **Status: NOT yet released.** Release notes are prepared, but the release itself has not been created: there are no commits, no tag, and no deployment. Per the project rules, no release happens until final QA is complete and explicitly approved

---

## AI Usage and Learning

AI (OpenCode) was used as a pair-programmer and product-engineering partner, not as the sole developer. What this meant in practice:

- AI produced planning artifacts and code in staged, reviewable increments; the student reviewed each stage before work continued
- Several AI suggestions were rejected in favor of the approved product brief — e.g. a 3-card pricing grid was rejected for a single honest card (no fake pricing), and a 4–6 feature request was trimmed to the 3 features the brief actually scopes
- An AI-run audit caught a real defect (Privacy copy describing a form field that didn't exist) and fixed it before QA; QA then caught a WCAG 1.4.11 contrast failure and corrected it
- The key learnings were about process, not generation: brief-first decisions, audit-before-QA, native HTML accessibility features over custom JS, token discipline, and honest documentation of what is and isn't real

The complete record of prompts, decisions, errors, and corrections is in `AI-LOG.md`.

---

## License

No license has been selected for this project yet. This section will be updated if a license (e.g. MIT) is added to the repository.