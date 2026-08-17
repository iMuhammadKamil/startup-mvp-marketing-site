# RELEASE-NOTES.md — ShotSheet Landing Page

> **Release preparation only.** This document prepares release **v1.0.0**. No commit, tag, push, or deployment has been performed — see "Release blocked until" below.

## Version

**v1.0.0** — ShotSheet MVP landing page (Day 12)

## Main features

- **9-section landing page** (`index.html`): Navbar, Hero, Problem/Value Proposition, Features, How It Works, Pricing/Business Model, FAQ, Waitlist, Footer — all with working anchor navigation.
- **Waitlist form with validation + consent** (front-end only): name + email (required, validated client-side), optional team-size select, mandatory consent checkbox, per-field inline errors (`aria-invalid`/`aria-describedby`), form-level error (`role="alert"`), success panel (`role="status"`). Zero network requests by design.
- **FAQ**: 6 real technician questions on native `<details>/<summary>` — keyboard-operable and fully usable with JavaScript disabled.
- **Privacy and Terms placeholder pages** (`privacy.html`, `terms.html`): clearly labeled "MVP placeholder — not legal advice", linked from footer and nav.
- **Responsive + accessible static site**: mobile-first at 320/375/768/1024/desktop; semantic landmarks, skip link, visible focus states, AA-verified contrast, `prefers-reduced-motion`, 44px+ touch targets.
- **CSS-only visuals**: hero phone mockup, feature icons, workflow strips, and priority chips built entirely from HTML/CSS/inline SVG using design tokens — zero image files.
- **Zero dependencies**: plain HTML + CSS + vanilla JS; no package.json, no build step, no CDN, no external fonts (system-font fallbacks).

## QA status

Source of truth: `QA-CHECKLIST.md` (executed twice — initial run + post-fix re-run).

- **67 tests total: 56 PASS, 0 FAIL, 11 MANUAL** (browser-only checks, none known to fail).
  - Functional 25 (22 PASS, 3 MANUAL) · Responsive 14 (11 PASS, 3 MANUAL) · Accessibility 14 (11 PASS, 3 MANUAL) · Visual 7 (6 PASS, 1 MANUAL) · Performance/basic quality 7 (6 PASS, 1 MANUAL).
- **One failure found and fixed:** FIX-01 — WCAG 1.4.11 (Non-text Contrast): interactive component borders fell below the required 3:1 (1.49:1–2.53:1). Fixed with token-only border changes (neutral-300/400 → neutral-500/600) in `assets/css/global.css` and `assets/css/main.css`; re-computed 4.80:1 / 7.63:1 → PASS. No HTML or JS changed; no features added during QA.
- Automated checks: `node --check assets/js/app.js`, script-verified link/anchor resolution (23 hrefs on index, 11 each on legal pages), grep verification of tokens, zero network APIs, no raw hex, no fake content.

## Known limitations

- **Front-end-only waitlist form** — no backend, database, or email-sending integration. Submissions show a success state client-side but are not stored or sent anywhere (stated on the form, on the Privacy page, and in `ANALYTICS-PLAN.md`).
- **Placeholder legal pages** — Privacy and Terms are MVP placeholders, not legal advice; no legal entity, jurisdiction, or contact address exists yet.
- **No analytics installed** — `ANALYTICS-PLAN.md` is a conceptual plan only; no analytics code exists and no data has been collected.
- **No screenshots** — none captured; the QA environment had no browser. Planned per `IMPLEMENTATION-PLAN.md` Phase 16 (to be placed in `docs/screenshots/`).
- **System fonts, not Inter** — font stacks declare Inter/JetBrains Mono per the UI spec, but no font files are loaded; the site renders with system-font fallbacks (intentional zero-dependency choice).
- **Not deployed** — no live URL and no hosting decision yet.
- Additional honest scope notes: team-size field is optional; the actual ShotSheet app (job board, service log, quote builder) is behind the waitlist and not part of this MVP.

## Next improvement

**Backend waitlist storage** — connect the waitlist form to a real backend/database with email-sending integration. This is the first item in the out-of-scope list (`PRODUCT-BRIEF.md` §13: "Any backend / database / email-sending integration for the waitlist form") and the stated prerequisite for trusting any conversion numbers (`ANALYTICS-PLAN.md` §3.1/§5). When added: update the Privacy page with storage/retention specifics, implement the analytics plan's event taxonomy, and add the waitlist data to the privacy disclosures.

## Release blocked until

- **Human visual QA in a browser** — the 11 MANUAL items in `QA-CHECKLIST.md` (R-12 viewport sweep at 320/375/768/1024/1440, R-13 zoom 200%, R-14 mobile menu, A-12 keyboard walkthrough, A-13 screen-reader spot check, A-14 axe audit, F-05 browser walkthrough, F-18 network-tab check, F-21 no-JS FAQ, V-07 visual inspection, P-07 console check).
- **Screenshots captured** at each breakpoint (per `IMPLEMENTATION-PLAN.md` Phase 16).
- **Deployment approval** — hosting decision (Netlify, GitHub Pages, or other) is a user decision; no push, tag, or publish without explicit approval.
- **Initial git commit** — the repository currently has zero commits; release v1.0.0 should be tagged from a committed, verified state (a tag will be created only when the student approves the release).
- **AI-LOG §9 confirmation** — the "Manual Corrections Made by the Student" section is an open item; the student confirms no manual changes (or records them) before release.

---

*Prepared as part of the Day 12 final acceptance audit (`ACCEPTANCE-AUDIT.md`). No release artifacts were created; this is preparation only.*