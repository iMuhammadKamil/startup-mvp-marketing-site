# DESIGN-DIRECTION.md — ShotSheet Landing Page

**Date:** 2026-08-17 · **Project:** ShotSheet — mobile-first job-scheduling & job-sheet tool for independent espresso machine service technicians · **Source:** PRODUCT-BRIEF.md (sections 3, 9, 12, 16, 17)

This document defines three distinct visual directions for the single-page MVP marketing site, compares them, and recommends exactly one. No application code; no invented testimonials, metrics, or pricing.

---

## A) Three Visual Directions

---

### Direction 1 — "Precision Workshop" (Dark Industrial)

**Visual personality.** Machine-room confidence. The page feels like the inside of a well-kept service van or a commercial espresso machine group head: dark graphite surfaces, brushed-metal tones, warm brass fittings, thin hairline rules, machined precision. Every element looks fabricated, not decorated — a pressure gauge, not a sticker.

**Color approach.** Near-black slate/charcoal base (e.g., `#17191c` family) with off-white text; a single warm brass accent (e.g., `#c9a227` family) echoing espresso machine brass fittings and roaster hardware; steel grays for hairlines. Priority coding: breakdowns = warm amber tag, planned maintenance = steel blue tag — always paired with text labels, never color-only. Body text stays off-white on dark for AA; brass is reserved for large text/UI components (3:1) so it never carries small text.

**Typography approach.** Dual system: a neutral grotesk (e.g., Inter/Archivo) for headlines and body, plus a monospace accent (e.g., IBM Plex Mono / JetBrains Mono) for machine-readout labels — job times, addresses, machine models, section tags ("SEC.02 / THE PROBLEM", "07:45 — GRINDER DOWN"). The mono readout is the signature device.

**Layout style.** Dense, grid-locked, panel-based. Sections separated by 1px hairlines rather than whitespace; section headers behave like tabs with mono tags. Narrow max-width to keep the precision feel. Subtle brushed-metal radial gradient washes; no bouncy illustration.

**Hero composition.** Dark field with a mono readout label above a large semibold headline — "Your day is your notepad. It shouldn't be." Below it, a day-sheet mock rendered as a real UI panel: three stacked job rows with mono time stamps, machine model, address, and an amber "BREAKDOWN" tag. The hero *is* the product's first screen. Primary CTA below the mock.

**Card style.** Dark panels with 1px light hairlines, mono section tags, subtle corner-tick accents; hover raises the hairline to brass. Depth is expressed with line work, not shadow.

**CTA style.** Primary = solid brass button with dark text (large, sharp 2px corners — machined, not pill); secondary = ghost outline in steel with brass hover. Both ≥44px touch targets.

**Navigation style.** Slim near-black bar, mono brand wordmark, hairline bottom rule, small-caps section links; collapses to a keyboard-accessible hamburger below tablet.

**Mobile behavior.** Strong core fit: the day-sheet mock compresses naturally to stacked rows and mono timestamps keep scanability at 320px. Risk is density — hairline grids and dual type need deliberate simplification at 375px and below.

**Why it fits the target user.** Marco's world is dark metal, brass, and gauges; the page looks like it belongs in the van next to his tools and like it was built by people who understand machines. It strongly differentiates from the friendly consumer apps he already ignores.

**Technical implementation difficulty: Hard.** Dark themes are unforgiving on contrast; dual-type system, hairline density, and a live day-sheet hero mock all need careful, custom work and extra 320px refinement.

---

### Direction 2 — "Bright Service Trust" (Clean Field-Service)

**Visual personality.** Daylight and competence. The page looks like the front desk of a well-run service business: white space, rounded corners, a clean uniform. Paper, not pixels — the job sheet digitized. Approachable, professional, zero gadget energy. It reads as "a tool, not a toy."

**Color approach.** White / warm-light-gray base with generous negative space; primary trust blue (e.g., `#1e6fd9` family, AA on white) for actions; a green secondary for "progress/done" states; amber reserved strictly for breakdown alerts. Sections alternate white and a soft gray wash to structure the page without dark panels.

**Typography approach.** One humanist sans (e.g., Inter / Figtree), two weights, one scale — nothing decorative. Generous line-height, medium-large sizes, fluid `clamp`-based scale. Readability over character; the plain-spoken copy carries the voice.

**Layout style.** Standard 12-col grid, centered, generous whitespace, rounded-xl/2xl cards with soft, paper-stack shadows. Subtle elevation, never neon. Section rhythm: Problem → Features → Workflow as a calm numbered story.

**Hero composition.** Left: headline "Your day is your notepad. It shouldn't be.", one-line subcopy naming the three pains (double-booked days, forgotten parts, evening paperwork), both CTAs. Right: a day-sheet mock as a clean white card with soft shadow — three jobs with colored priority chips, addresses, machine models, one "quote sent" row in green. An honest reassurance strip below (text-only, no fake stats): "Free while we build · Flat subscription later · No per-job fees, no contracts."

**Card style.** White cards on soft-gray sections, rounded corners, colored icon chips, clear heading + one-line body per feature. Priority tags always text + color.

**CTA style.** Primary = solid blue button, rounded, large; secondary = white with blue border and text. Both ≥44px, unmistakable hierarchy, no ghosting.

**Navigation style.** White top bar, hairline bottom border, wordmark + section links; hamburger below tablet with an accessible expanded panel.

**Mobile behavior.** Easiest of the three at 320px: whitespace absorbs, cards stack, one typeface scales, shadows carry hierarchy where hairlines would collapse.

**Why it fits the target user.** Marco is skeptical of "one more app" and allergic to enterprise overhead. A clean, professional, unflashy look says "made for working professionals, low learning curve" — and the paper-sheet metaphor is exactly the artifact he already trusts (the job sheet).

**Technical implementation difficulty: Easy.** Light theme, standard grid, one typeface, standard card patterns — the most forgiving direction for AA contrast, responsiveness, and a fast MVP build.

---

### Direction 3 — "Bold Modern SaaS" (Vivid Accent + Big Type)

**Visual personality.** Start-up launch volume. The landing page the tech world expects: oversized typography, one electric accent, bento cards, motion hints. Confident, energetic, memorable in a scroll feed. It signals "software you'll enjoy using" rather than "equipment you need."

**Color approach.** Near-white base with one vivid copper-orange accent (e.g., `#c2561f` family — bridges coffee and energy; tuned for AA with white text on the deep end). Subtle warm gradient washes in the hero; accent used sparingly: CTA, key-word highlights, priority chips, icons.

**Typography approach.** Display-first: oversized headlines (clamp-scaled, tight tracking) in a distinctive display face, with a neutral sans for body. Big numerals and a bold timeline treatment for the How-It-Works section.

**Layout style.** Modern SaaS conventions: asymmetric hero, bento grid for features (one large card + smaller satellites), large numbered workflow steps, generous negative space, hover lifts and entrance motion (all respecting `prefers-reduced-motion`).

**Hero composition.** Full-width headline with the hook; the accent underlines a key phrase ("shouldn't be"). Below: the day-sheet mock as a large UI card with floating accent chips (amber "BREAKDOWN" tag, green "QUOTE SENT"). CTAs large and stacked for thumb reach.

**Card style.** Bento cards: white with border + hover shadow, accent icon chips, rounded corners; feature cards embed mini product elements (job row, parts line, quote line).

**CTA style.** Primary = solid accent button (dark-on-light or white-on-deep-copper, whichever passes AA at the chosen tone), large radius; secondary = outline. High-contrast, high-visibility.

**Navigation style.** Slim white sticky bar, wordmark left, links right, primary CTA pill in the bar; hamburger below tablet.

**Mobile behavior.** Feasible but needs care: the display headline must clamp cleanly at 320px (no truncation), bento collapses to one column, and the mock must stay legible when its floating chips are repositioned.

**Why it fits the target user.** Marco lives in polished consumer apps (WhatsApp, Google Calendar); a modern, confident look lowers the "one more janky app" fear and stops the scroll in the Facebook group where he'll first see it. Risk: generic-SaaS styling can feel like "not for tradespeople."

**Technical implementation difficulty: Medium.** Display type scaling, bento grids, and motion are moderate lifts; contrast and 320px hero scaling need deliberate work, but the component vocabulary is standard.

---

## B) Comparison of Directions

Scored 1–5 (5 = best). Comments are per criterion, not averages.

| Criterion | 1. Precision Workshop | 2. Bright Service Trust | 3. Bold Modern SaaS |
|---|---|---|---|
| **User clarity** | 4 — Day-sheet mock and mono readouts mirror Marco's world instantly; dense type needs a beat to parse. | 5 — Plain layout, plain language, paper metaphor: self-explanatory on first scroll. | 3 — SaaS conventions are clear to techies, less immediately "for tradespeople." |
| **Trust** | 4 — Looks built by people who know machines; dark precision also reads slightly "enterprise," which Marco rejects. | 5 — Professional, honest, uniform-like; the safest skin for "no fake numbers" positioning. | 3 — Energy can read as hype; honest copy helps but the skin sells a startup, not a tool. |
| **Conversion potential** | 4 — Strong niche differentiation and product-in-hero; depends on the mock looking real. | 4 — Low friction, obvious CTA, objections pre-answered; relies on copy + mock rather than flash. | 4 — Best scroll-stopper in a feed; biggest risk of feeling like a template. |
| **Accessibility** | 3 — AA on dark is doable but demanding (brass, amber tags, hairlines); most failure surface. | 5 — Light base, high-contrast blue, one typeface: easiest AA path on every token. | 4 — Accent on white manageable; needs careful pick of accent tone for AA text. |
| **Responsive feasibility** | 3 — Hairline density and dual type must be re-simplified at 375px and below. | 5 — Whitespace and stacked cards survive 320px with the least effort. | 4 — Big display type needs clamp discipline; bento collapse is routine. |
| **Development complexity** | Hard — custom texture, dual type, tab-like headers, live hero mock. | Easy — standard grid, one typeface, standard cards; fastest to ship. | Medium — bento + display scale + motion; standard SaaS components. |
| **Consistency with product** | 5 — The day-sheet, machine-model, gauge vocabulary *is* the product's subject matter. | 4 — Paper-sheet metaphor directly matches the job-sheet artifact; slightly generic at first glance. | 2 — The skin celebrates SaaS-ness; the product is deliberately anti-enterprise, anti-CRM. |
| **Reusability of common UI patterns** | 3 — Dark panel/card patterns are reusable but non-standard, so less off-the-shelf. | 5 — Light card, form, accordion, and CTA patterns are the most transferable to future pages. | 4 — Bento, hero, pricing, timeline patterns are industry-standard and portable. |

**Summary.** Bright Service Trust wins on clarity, trust, accessibility, responsive ease, and dev speed. Precision Workshop wins on niche authenticity and product consistency. Bold Modern SaaS wins on feed-level attention but loses on consistency with the anti-hype product.

---

## C) Recommendation

### Recommended: **Direction 2 — "Bright Service Trust" (Clean Field-Service)**

**Justification.** ShotSheet's success depends on a skeptical tradesperson leaving an email — not on a designer's wow. The brief's own positioning is honest, plain-spoken, and anti-hype ("no fake numbers," "not another enterprise CRM"), and Marco's stated fear is "one more app with admin overhead." A clean, professional, paper-sheet-adjacent look directly neutralizes that fear, gives the most forgiving path to the WCAG AA and 320px responsive acceptance criteria, and is the easiest direction to build well within MVP scope. Distinctiveness is borrowed where it matters — the honest copy, the day-sheet mock, and the machine-model detail — rather than from a skin.

**Rejected: Direction 1 — "Precision Workshop."** Kept as the strongest visual concept, but rejected as primary: dark industrial aesthetics read "enterprise tool," which the persona explicitly rejects (no onboarding calls, no overhead); AA contrast and 320px density carry the highest failure risk of the three; and a live dark mock is the most complex hero to implement correctly in an MVP. Recommended if the brand later targets multi-tech regional companies instead of solo techs.

**Rejected: Direction 3 — "Bold Modern SaaS."** Kept for its scroll-stopping power, but rejected as primary: the generic-modern SaaS look contradicts the deliberate "not enterprise software" and "no invented numbers" positioning, and its energy raises skepticism with exactly the audience that distrusts startup hype. Recommended if a future launch campaign tests purely for feed-level signup volume, or for a broader audience beyond technicians.

---

*Design artifact. No testimonials, statistics, customers, or pricing figures are real or claimed to be real.*
