# ANALYTICS-PLAN.md — ShotSheet Landing Page (Waitlist MVP)

**Status: CONCEPTUAL PLAN — not yet implemented.** No analytics library is installed, no analytics code has been written, and no analytics data exists. This document defines what we *would* measure once we choose a tool and wire it in. It is a plan, not a measurement report. No statistics, rates, or user counts in this document are real or claimed to be real.

---

## 1. Purpose of This Document

Define the event taxonomy and measurement strategy for the ShotSheet MVP landing page, so that:

- Every tracked event answers a named business question (no vanity tracking).
- We capture the minimum properties needed to answer that question.
- The plan is privacy-first by design, not as an afterthought.
- When a backend is eventually connected to the waitlist form, the analytics vocabulary is already in place.

---

## 2. Analytics Philosophy

ShotSheet's target user is a solo technician whose phone is his business. We will not treat his visit as a data asset. Design rules:

- **Personal data stays in the waitlist form, not in analytics.** The only personal data ShotSheet collects at this stage is what the waitlist form collects (name, email, optional team size). That data belongs to the waitlist backend (when one exists) and is never passed into analytics event properties or payloads.
- **No cross-site tracking.** No third-party cookies, no advertising pixels, no fingerprinting, no cross-domain identifiers, no linking of a visitor's behavior on ShotSheet to their behavior anywhere else. Analytics are first-party only.
- **Consent-based.** The waitlist form's explicit consent language ("we will only email you about ShotSheet early access") governs the one piece of personal data we hold. Because the analytics events defined here capture no personal data, they are designed to need no separate consent banner under a first-party, cookieless setup — but the eventual Privacy page must disclose whichever analytics tool we pick, and the plan should be re-reviewed if a vendor requires cookies or collects identifiers.
- **Aggregated, not attributed to individuals.** Metrics are counts and rates. If we ever report them publicly, they must reflect what the analytics tool actually recorded — never estimated or invented figures.
- **No session replay, no form-content capture.** We never log keystrokes, hover trails, or partial form input (including partially typed emails).

---

## 3. What to Measure for a Waitlist MVP

The MVP has exactly one goal: **technicians leave a valid email.** Everything else is diagnostic context for that goal.

### 3.1 Primary metric: Waitlist conversion rate

`waitlist_success` sessions ÷ `page_view` sessions. This is the one number that tells us whether the page works. Because the MVP has no real backend, `waitlist_success` is client-side only — the number is only trustworthy once a backend confirms receipt (see §5).

### 3.2 Form funnel (drop-off points)

The funnel that matters, top to bottom:

1. `page_view` — someone arrives.
2. `feature_section_view` / `pricing_view` — someone reads far enough to reach the argument.
3. `waitlist_start` — someone begins the form.
4. `waitlist_submit` — someone attempts to submit.
5. `waitlist_success` — someone completes.

Each step answers a different question: Is the hero compelling? Is the story readable? Is the form too long or confusing? Is something breaking? The step between `waitlist_start` and `waitlist_submit` is where form friction (or form bugs) hides.

### 3.3 Supporting diagnostics

- **CTA click-through:** `hero_cta_click` per visit — is the hero's primary CTA doing its job, and do visitors who click it reach the waitlist form?
- **FAQ engagement:** `faq_open` — which questions get opened tells us which objections are live and which FAQ answers (or missing FAQ items) need work. A technician who opens the offline/data-ownership questions before signing up is a strong intent signal.
- **Error rate:** `waitlist_error` ÷ `waitlist_submit` — a high rate means the form UX or validation copy is broken.

### 3.4 What we deliberately do NOT measure yet

- No pricing-page behavior tied to pricing acceptance (there are no real prices to test yet).
- No "returning visitor" tracking beyond an anonymous session flag (no logins exist).
- No cohort or retention metrics (there is no product to retain users in yet).

---

## 4. Event Definitions

Conventions: events are named `snake_case`. All events carry the standard, automatic context: page path, timestamp, device type (mobile/desktop). Properties listed below are the *additional* minimum. Nothing personal is ever included.

### 4.1 `page_view`

- **Trigger:** The landing page finishes loading. Fires once per page load (per session).
- **Purpose:** Baseline volume; the denominator for every conversion metric. Answers: how many people see the page, from where, and on which devices (mobile-first assumption check — this should be predominantly phones).
- **Important properties:**
  - `referrer_domain` (e.g., a technician Facebook group, google, direct) — non-personal
  - `device_type` (mobile / tablet / desktop)
  - `is_new_session` (first visit in this session window vs. return)
- **Privacy considerations:** No IP stored in full (truncate/aggregate where the tool allows). No user identifier, no cookie-based cross-session identity. Referrer domain is coarse enough not to reveal a visitor's history.

### 4.2 `hero_cta_click`

- **Trigger:** Click on the primary CTA button "Join the early-access waitlist" in the hero.
- **Purpose:** How well does the hero convert attention into a first action? Also used to compare the hero CTA against the waitlist-section CTA (both use the same event, distinguished by the `cta_placement` property).
- **Important properties:**
  - `cta_placement` (hero / waitlist_section / navbar) — navbar button if one exists
  - `cta_label` (button text, in case copy changes)
- **Privacy considerations:** None beyond the standard context. No personal data.

### 4.3 `feature_section_view`

- **Trigger:** The Features section (day sheet, machine service log, quick quote builder) becomes substantially visible in the viewport (e.g., ≥ 50% of the section, threshold defined at implementation). Fires once per section per session.
- **Purpose:** Which parts of the story are actually being read, and how far down the page people get. Answers: are visitors scrolling past the hero into the value argument, or leaving at the fold?
- **Important properties:**
  - `section_id` (semantic anchor id, e.g., `features`)
  - `device_type`
- **Privacy considerations:** Viewport visibility only; no scroll-position history or mouse data stored.

### 4.4 `pricing_view`

- **Trigger:** The Pricing / Business Model section becomes substantially visible in the viewport (same rule as `feature_section_view`). Fires once per session.
- **Purpose:** Pricing is the classic "how much will this cost me" objection moment. Answers: how many visitors survive to the pricing section, and do visitors who see the honest "free while we build, flat subscription later, price lock for waitlist members" story go on to start the form?
- **Important properties:**
  - `section_id`
  - `device_type`
- **Privacy considerations:** None beyond standard context. The pricing section contains no real euro amounts, so nothing financially sensitive is captured.

### 4.5 `faq_open`

- **Trigger:** A FAQ accordion item is expanded (button click, keyboard, or touch — whatever the interaction, the event fires on the state change to open).
- **Purpose:** Which objections are live for real visitors. Answers: which FAQ items get opened most (e.g., offline use, dead-zone cafés, data ownership), and whether opening an FAQ predicts waitlist completion.
- **Important properties:**
  - `question_id` (a stable slug or index, e.g., `faq_offline` — *not* the free text of the answer, which can change)
  - `device_type`
- **Privacy considerations:** Question identifiers only. The text of questions/answers is not captured (it is static page content and derivable server-side anyway — no need to send it).

### 4.6 `waitlist_start`

- **Trigger:** The user begins interacting with the waitlist form — defined as focus entering the first form field (or first input, if focus is unreliable). Fires once per form attempt.
- **Purpose:** Top of the form funnel. Answers: of the visitors who reach the waitlist section, how many actually start filling the form — and how many come directly from a CTA click versus scrolling there.
- **Important properties:**
  - `entry_method` (cta_click / scroll)
  - `device_type`
- **Privacy considerations:** This fires *before* any email is entered, so it cannot capture personal data by construction. No field contents are ever logged.

### 4.7 `waitlist_submit`

- **Trigger:** The user presses the submit button on the waitlist form (a submit attempt, regardless of outcome).
- **Purpose:** The moment of commitment. Answers: how many people attempt to submit, and (paired with success/error) how many attempts are blocked by validation or failures.
- **Important properties:**
  - `team_size` (the optional "how many techs in your team?" select value — aggregated, never tied to the individual)
  - `device_type`
- **Privacy considerations:** **Never** include name or email in this event's properties. The form values go only to the waitlist handler (front-end only in the MVP); analytics sees only the fact of the attempt plus the optional team-size answer, which is non-identifying.

### 4.8 `waitlist_success`

- **Trigger:** The success state is rendered (the `role="status"` confirmation, e.g., "You're on the list — we'll email you when early access opens").
- **Purpose:** Confirmed conversions. The numerator of the waitlist conversion rate. Answers: how many valid submissions completed the journey.
- **Important properties:**
  - `team_size` (optional select value)
  - `device_type`
- **Privacy considerations:** No name or email. Honesty caveat: in the MVP this is a client-side success state with no real backend, so a success event means "the page said success," not "an email was stored." The definition of this event must not change meaning once a backend exists (see §5).

### 4.9 `waitlist_error`

- **Trigger:** The error state is rendered — client-side validation failure (empty name, invalid email) or a generic failure state.
- **Purpose:** Form friction. Answers: how many attempts fail validation, which failure type dominates, and whether the error copy is clear enough for the user to fix and resubmit.
- **Important properties:**
  - `error_type` (e.g., `empty_name`, `invalid_email`, `unknown`) — a fixed enum, not free text
  - `device_type`
- **Privacy considerations:** **Never** capture the invalid value the user typed (e.g., a mistyped email address is still an email address). Log the error type only.

### 4.10 Optional additions (evaluate after first deploy)

- `secondary_cta_click` — click on "See how a day looks" (hero → How It Works scroll). Useful if we want to test whether showing the day-sheet concept converts more waitlist signups.
- `how_it_works_view` / `problem_view` — section visibility events mirroring `feature_section_view`, if the funnel analysis needs finer drop-off granularity.

These are deliberately out of the v1 event set to keep instrumentation minimal.

---

## 5. Honesty & Trust Guardrails

- **No invented numbers.** This plan defines what to measure; it contains no real or claimed metrics. Any future report must come from actual instrumentation.
- **MVP caveat is permanent until a backend exists.** `waitlist_success` is client-side only. Before launch of a real waitlist, all "conversion" figures must be labeled as unverified. The first real milestone is a backend that stores submissions and lets us compare its count against analytics.
- **Consent language stays linked to the data.** The waitlist form's consent text is the only permission we hold; analytics must never outgrow it.
- **Re-review before choosing a tool.** Any analytics vendor must be checked against §2 (no cross-site tracking, no fingerprinting, no PII in events, EU/UK data-protection handling). If the vendor can't meet it, we don't use it.
- **Keep the vocabulary stable.** Once events ship, rename/change semantics only with a documented migration — the funnel definitions in this document depend on it.

---

## 6. Implementation Notes (deferred)

- No analytics library is installed in this repository today; this document requires **no code changes**.
- When implementation happens: pick a lightweight first-party analytics tool (or a hand-rolled event collector pointing at a future backend), add it to the Privacy page disclosure, and wire only the nine events above.
- Suggested implementation order, tied to value: `page_view` + `waitlist_start` / `waitlist_submit` / `waitlist_success` / `waitlist_error` first (the money funnel), then section views and `faq_open`, then `hero_cta_click` once the form funnel is stable.

---

*This document is a planning artifact for the ShotSheet MVP. It describes intended measurement only and contains no statistics, testimonials, customers, or pricing figures.*
