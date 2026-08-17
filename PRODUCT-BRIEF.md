# PRODUCT-BRIEF.md — ShotSheet

**Day 12: Product Design to Responsive Startup MVP — Product Brief**

---

## 1. Product Name

**ShotSheet**

A short, memorable, niche name. "Shot" refers to espresso shots and the technician's on-site work; "Sheet" refers to the job sheet / work order that is the core artifact of a service call. It reads like an existing field-service tool rather than a generic productivity name.

---

## 2. One-Sentence Product Description

ShotSheet is a mobile-first job-scheduling and job-sheet tool that helps independent espresso machine service technicians plan their day, log their service work, and build quotes without juggling phone calls, texts, and paper.

---

## 3. Target User

**Persona: "Marco, the solo espresso technician"**

- Age ~28–45. Runs a one- or two-person espresso machine repair and maintenance business (e.g., "Marco's Espresso Service") serving cafés, coffee shops, and restaurants within a 50–80 km radius.
- Works alone or with one employee/partner. Has no dispatcher, no office manager, no CRM.
- Tech-savvy enough to use WhatsApp, Google Calendar, and invoicing apps, but does not want "enterprise" software with onboarding calls, training, or admin overhead.
- Works from a van; his phone is his primary computer. He manages the business while standing in a café kitchen.
- Typical week: 15–25 service calls, mix of scheduled maintenance (descaling, recalibration) and emergency breakdowns ("machine is down, line is dying").
- Currently runs the business from memory, a physical notepad, texts, and phone calls.

Secondary persona (same product, same page): a two-person shop where the owner needs to coordinate a single technician partner on shared jobs.

---

## 4. User Problem

Independent espresso technicians run their entire operation out of their head and their phone's text thread. Concretely:

- **Double-booked days.** Jobs arrive by phone call, text message, and café owners stopping them at the bar. There is no single source of truth for "what am I doing at 10:00 today?"
- **Lost context between call and site.** The urgency (grinder dead vs. slow descale), the café's address, the machine model, and the parts situation live scattered across voicemails, texts, and sticky notes.
- **Forgetting parts and pricing.** "I quoted €180 for a group gasket swap over the phone, but the model needed a different gasket" — technicians under-quote or re-drive because they cannot see what they quoted before, what parts the machine needs, or what the last service on that machine cost.
- **End-of-day paperwork eats evening time.** Job sheets, parts lists, and invoices are typed up at night from memory, so jobs get under-billed and write-ups are inconsistent.
- **No history.** When a café calls back three months later ("that leak is back"), the technician cannot pull up what was done, with which parts, and under which warranty terms.

The pain is real because each call is a promise of money: missed jobs cost a day of income, and under-quoted jobs cost margin.

---

## 5. Current Alternative / Workaround

Today Marco does the following, in rough priority order:

1. **Phone calls + text messages** (WhatsApp/SMS) to book jobs — the calendar is the text thread. Cafés message him directly; he types "ok thursday 10am" and hopes he remembers.
2. **A physical notepad / paper job sheets** in the van — the source of truth for parts and notes, which then has to be re-typed into an invoice at home.
3. **Google Calendar** (sometimes) for double-booking sanity, but it holds no job details, machine models, or parts.
4. **A generic invoicing tool** (or hand-written invoices) for billing, with no link to the service history.
5. **Excel or nothing** for quotes — prices are remembered or improvised, and previous quotes are not searchable.

Every one of these tools solves one slice of the job and none of them connect. The result: the technician's brain is the database, and the database has no backup.

---

## 6. Product Solution

ShotSheet is a small, focused field-service tool with three connected pieces:

1. **Job board (the day sheet).** A simple list of today's jobs: address, contact, machine model, time window, and a priority flag for breakdowns vs. planned maintenance. Drag-and-drop (or tap-and-move) to re-sequence the day when an emergency call comes in.
2. **Per-machine service log.** Every job links to the machine it was performed on. The tech records what was done, which parts were used, and notes, so the next visit — weeks or months later — starts with full history.
3. **Quick quote builder.** Parts used + time on site → a simple quote/invoice line the tech can send from his phone before driving to the next café.

MVP principle: **one screen per job type, not a full CRM.** ShotSheet deliberately has no clients portal, no fleet tracking, no inventory warehouse, no payroll — just the day, the machine, and the money.

---

## 7. Core Value Proposition

**ShotSheet turns the technician's brain and text thread into one job sheet, so no call gets missed, no part gets forgotten, and no invoice gets under-billed.**

---

## 8. Primary User Goal

At 6:00 a.m., Marco opens ShotSheet and sees exactly what his day looks like: every job, its priority, its address, its machine, and its parts — and he finishes the day with every job sheet completed and billed without evening admin. The one-number measure of success: **the next day starts without anything being forgotten.**

---

## 9. Primary CTA

**"Join the early-access waitlist"** (primary, high-contrast button in the hero and repeated in the waitlist section). It leads to the waitlist form (name + email + optional "how many techs in your team?" field).

---

## 10. Secondary CTA

**"See how a day looks"** (secondary, outline button in the hero) — scrolls to the How It Works / workflow section showing a three-job sample day. Rationale: many technicians are skeptical of "one more app"; showing the day-sheet concept reduces that skepticism before they commit an email address.

---

## 11. Business Model

Honest MVP-stage model — **no fake pricing, no invented numbers:**

- **Waitlist → early access.** The MVP itself does not charge anything. Technicians join the waitlist; we communicate in order of signup.
- **Early-access subscription (tentative, to be finalized with real signup data):** a flat monthly subscription per technician (with a small-team tier for 2–3 techs), announced when pricing is finalized. We will not publish a price until it is real.
- **Value exchange made explicit:** pay per tech, not per job — the tool only works if the technician keeps using it, so the pricing aligns with daily usage.

The landing page states the model honestly: "Early access is free while we build. Pricing will be a simple flat monthly subscription — no per-job fees, no contracts — and early waitlist members get a locked-in launch rate." No euro amounts are shown because none are final.

---

## 12. MVP Scope

The MVP is **a single-page marketing site + waitlist only.** Concretely:

- Responsive landing page with these sections: Navbar, Hero, Problem/Value Proposition, Features, How It Works/Workflow, Pricing/Business Model, FAQ, Waitlist/CTA, Footer.
- Working waitlist form: name + email (+ optional team-size select), consent language ("we will only email you about ShotSheet early access"), and clear success/error states (front-end only; no real backend in the MVP).
- Privacy placeholder page and Terms placeholder page (clearly labeled as MVP placeholders, not legal advice).
- Working anchor navigation, keyboard-accessible FAQ accordions, mobile-first responsive behavior.

---

## 13. Out-of-Scope Features (explicit list)

For the MVP — **explicitly not built, not shown, not promised:**

- The actual ShotSheet app (job board, service log, quote builder) — it is behind the waitlist.
- Real authentication, accounts, or dashboards for technicians.
- Any backend / database / email-sending integration for the waitlist form.
- Payment processing, billing, or invoicing functionality.
- A technician mobile app or PWA.
- Café/customer-facing booking portal or status tracking for café owners.
- Parts inventory management or supplier ordering.
- Fleet/vehicle tracking, route optimization, GPS.
- Multi-language support.
- Testimonials, customer logos, or user-count statistics (we have none yet and will not invent them).
- Pricing amounts, launch dates, or feature promises we cannot deliver.

---

## 14. Landing-Page Funnel (Awareness → Interest → Desire → Action)

1. **Awareness (Hero + Navbar).** "Your day is your notepad. It shouldn't be." The hero names the exact frustration: double-booked days, forgotten parts, evening paperwork. Visitor recognizes himself in the first sentence.
2. **Interest (Problem / Value Proposition + Features).** The problem section walks through a concrete missed-part scenario; the features section shows the three connected pieces (day sheet, machine log, quote builder) that directly answer it.
3. **Desire (How It Works + Pricing/Business Model + FAQ).** A three-step "one day with ShotSheet" story makes the tool tangible. Honest business model ("free while we build, flat subscription later, waitlist price lock") removes the "how much will this cost me" objection. FAQ answers the practical doubts (phone support? offline? data ownership?).
4. **Action (Waitlist/CTA + Footer).** The primary CTA repeats in the waitlist section; the form is short (name + email), consent is explicit, and the success state tells the user exactly what happens next ("you're # on the list; we'll email you when early access opens").

Every section has one job: move the technician one step closer to leaving his email.

---

## 15. Key User Journey

1. **6:45 a.m., in the van.** Marco finishes a coffee and scrolls a forwarded group-chat message about a double-booked Tuesday. He opens the ShotSheet link from a post in a technician Facebook group.
2. **Reads the hero.** "Your day is your notepad. It shouldn't be." — that is exactly his Tuesday. He scrolls.
3. **Sees the problem section** describing the missed part and the under-billed invoice. He has lived both this month.
4. **Scans the features.** Day sheet, machine history, quick quote — he thinks: "this is basically the paper sheet, but it fills in my invoice by itself."
5. **Reads "How it works"** — a sample day with three jobs (breakdown → planned service → quote). He can picture Wednesday.
6. **Checks the FAQ** ("Does it work offline?" "What happens if the café is a dead zone?") — his real objections are answered.
7. **Reaches the waitlist.** The price question is already answered (free during early access, flat subscription, price lock for waitlist members). He enters his email.
8. **Success state.** "You're on the list — we'll email you when early access opens." He returns to the job he was actually doing, but the double-booked Tuesday no longer feels like his fault.

---

## 16. Accessibility Requirements (WCAG-minded basics)

- **Semantic HTML:** landmark elements (`header`, `nav`, `main`, `section`, `footer`), one `h1` per page, logical heading order (h1 → h2 → h3).
- **Keyboard:** every interactive element (nav links, buttons, accordion headers, form fields) reachable and operable by keyboard; visible focus indicator on all interactive elements; focus order matches visual order.
- **Focus states:** visible `:focus-visible` styling using the design system's focus token; never removed via `outline: none`.
- **Contrast:** text and interactive elements meet WCAG AA (4.5:1 for body text, 3:1 for large text and UI components) using the design tokens — verified against the chosen color tokens.
- **Forms:** every field has a visible, associated `<label>`; helper/error text announced appropriately (`aria-describedby`); success/error states are announced (e.g., `role="status"` for the form result).
- **FAQ interaction:** accordions use real `<button>` elements with `aria-expanded` and `aria-controls`; content is usable and readable even without JavaScript.
- **Images:** all meaningful images have descriptive alt text; decorative images are `alt=""` or CSS backgrounds.
- **Motion:** respect `prefers-reduced-motion` for any animations/transitions.
- **Distinction:** buttons and links are visually distinct; a link is not styled as a button and vice versa.
- **Language:** `lang` attribute set on the document; no color-only meaning (priority flags also use text labels).

---

## 17. Responsive Requirements

- **Mobile-first:** styles are authored for the smallest screen first, enhanced upward with `min-width` media queries.
- **Breakpoints:** 320px → 375px → 768px → 1024px → desktop (larger screens keep a max container width).
- **No horizontal overflow** at any width; long words/URLs wrap safely.
- **Navbar:** collapses to a hamburger/menu button below the tablet breakpoint; the expanded menu is keyboard-accessible and does not overlap content when open.
- **Touch targets:** interactive elements at least 44×44 px (48 px preferred) on touch devices.
- **Typography:** fluid or stepped type scale so the hero heading fits 320px without truncation or overflow; line lengths kept readable.
- **Components:** cards, pricing layout, FAQ items, and the form stack to a single column on small screens; multi-column only where it survives 320px.
- **Images:** responsive (`srcset`/`sizes` or CSS-based scaling) so nothing ships oversized or distorted.
- **Forms:** inputs full-width on mobile, comfortable tap height, correct input modes where relevant (e.g., `inputmode="email"`).

---

## 18. Acceptance Criteria (checklist)

For every section: PASS when the listed criterion is met. Verification is manual + keyboard + viewport-resize checks.

- [ ] **Navbar:** visible on all viewports; brand name + anchor links to all page sections; mobile menu works and is keyboard-accessible; every link points to a valid in-page target; no broken anchors.
- [ ] **Hero:** one-sentence hook naming the problem; primary CTA "Join the early-access waitlist"; secondary CTA "See how a day looks"; fits 320px without overflow; single h1.
- [ ] **Problem / Value Proposition:** concrete scenario (missed part, under-billed invoice); states target user implicitly ("solo espresso technician"); core value proposition sentence present; no fake statistics.
- [ ] **Features:** three features (day sheet, machine service log, quick quote builder); each maps to a named problem; no generic filler features.
- [ ] **How It Works / Workflow:** 3-step story (breakdown → planned service → quote); matches the key user journey; easy to scan on mobile.
- [ ] **Pricing / Business Model:** explains waitlist → early-access subscription honestly; no invented euro amounts; states what waitlist members get; no fake claims.
- [ ] **FAQ:** 4–6 real questions a technician would ask; answers useful without JavaScript; keyboard-accessible accordion with `aria-expanded`; content answer-only, no filler.
- [ ] **Waitlist / CTA:** purpose clear; fields are name + email (+ optional team size); visible labels; consent language present; clear success and error states; no real backend connected; no secrets.
- [ ] **Footer:** links to Privacy placeholder, Terms placeholder, and top of page; keyboard-accessible; mobile layout complete; all links valid.
- [ ] **Privacy placeholder:** clearly labeled MVP placeholder, not presented as legal advice; reachable from navbar/footer.
- [ ] **Terms placeholder:** clearly labeled MVP placeholder, not presented as legal advice; reachable from navbar/footer.
- [ ] **Global:** all required sections present and tell one coherent story; design tokens used consistently (no random values); no placeholder/lorem copy; no fake testimonials, customers, or statistics; semantic HTML and AA contrast maintained throughout; responsive at 320/375/768/1024/desktop.

---

## 19. Success Criteria

How we know ShotSheet works (no fake numbers — these are the targets the team uses, not claims):

- **Design/structure:** the page passes the full acceptance checklist above with zero FAIL items.
- **Story clarity:** a stranger who has never met an espresso technician can explain, in one sentence, who ShotSheet is for and what it does after reading the hero.
- **Waitlist function:** the form reliably produces success and error states; submissions are captured (per the planned analytics/conversion path); consent language is explicit.
- **Real-signal proxy:** genuine engagement with the waitlist by people who match the persona — e.g., signups from technician communities with a plausible business email/domain, and low bounce on the How It Works section (measured via the analytics plan once implemented).
- **Qualitative signal:** real technicians who sign up describe the same pain in their own words in reply to a follow-up email ("I missed a gasket once…").
- **No fiction:** the page contains zero invented testimonials, metrics, or pricing.
- **Launch readiness:** the page builds without errors, passes the responsive/accessibility/QA audits, and is consistent between the repository and the deployed version (v1.0.0 target).

---

*This brief is a design artifact. No testimonials, statistics, customers, or pricing figures in this document are real or claimed to be real.*
