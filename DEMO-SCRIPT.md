# DEMO-SCRIPT.md — ShotSheet Two-Minute Demo

**Project:** ShotSheet — mobile-first job-scheduling & job-sheet tool for independent espresso machine service technicians (Day 12 MVP)
**Length target:** ~120 seconds (10 items × ~10–12 seconds)
**Before you start:** open the project folder and run `start index.html` (PowerShell) — or just double-click `index.html`. Every item below is a real, verified part of the MVP.

---

## 1. The problem

**What to say:** Independent espresso techs run the whole business out of their head and their phone's text thread. Jobs arrive by phone call and text, the 10 a.m. slot ends up with two jobs in it, the gasket the machine needs is still on the shelf, and the invoice gets under-billed because the evening is spent re-typing job sheets from memory.

**What's on screen:** The Problem section — heading "Your week lives in your head and your text thread." with the 6:45 a.m. scenario lead and the four pain cards: Double-booked days, Lost context between call and site, Forgotten parts & pricing (with the "I quoted €180… wrong gasket" quote strip), and Evening paperwork.

---

## 2. The target user

**What to say:** This is built for Marco — the solo espresso technician, 28 to 45, running a one- or two-person repair business from the van, 15 to 25 calls a week. No dispatcher, no office manager, no CRM. His phone is his primary computer, and he works standing in café kitchens.

**What's on screen:** Hero section — "Your day is your notepad. It shouldn't be." with the phone mock-up of today's job sheet (three jobs: breakdown, planned descale, quote sent) and the note "Built for espresso machine technicians."

---

## 3. The product solution

**What to say:** ShotSheet is three connected pieces in one mobile-first tool: the day sheet — every job, address, machine model and priority on one list, re-sequenced by tap-and-move when a breakdown lands; the machine service log — every job linked to the machine it was done on, so the next visit starts with the full story; and the quick quote builder — parts plus time on site becomes a quote line sent from the van. Just the day, the machine, and the money.

**What's on screen:** Features section — three cards: The day sheet, The machine service log, The quick quote builder — then the workflow section "A day with ShotSheet" showing the three-step story (breakdown lands → machine log opens → quote sends itself).

---

## 4. The working feature: the waitlist form

**What to say:** Let me show the one thing that actually works. Scroll to the waitlist. If I hit submit with nothing filled in, we get a clear form-level error and focus jumps to the name field. I'll type Marco Rossi, an email like marco@espresso-service.de — notice it rejects a malformed address like "marco@" — I'll tick the consent box — we'll only email you about early access — and submit. The button shows "Joining…" for a moment, then the form resets and a success panel appears: "You're on the list — we'll email you when early access opens."

**What's on screen:** Waitlist section (dark band). Submit empty → error message appears. Type name, type email, show invalid-email error, tick the consent checkbox, submit → button briefly reads "Joining…", then the success panel with role="status" replaces the form.

---

## 5. A bug that was found and fixed

**What to say:** Two real issues got caught in the audits. First: the privacy page said the waitlist asks for an optional team size — but the form didn't have that field. The copy promised something that didn't exist, so the audit added the team-size select and fixed the copy. Second: the form borders failed WCAG contrast — 1.49:1 instead of the required 3:1 — fixed by darkening the border tokens, now at 4.80:1.

**What's on screen:** The waitlist form — point at the "How many techs in your team?" select (Just me / 2–3 techs / More than 3). Optionally open privacy.html in another tab and point at "a name, an email address, and an optional team size."

---

## 6. An AI suggestion that was rejected

**What to say:** One suggestion we deliberately turned down: the original spec wanted a three-card pricing grid — waitlist, early access, waitlist members. We rejected it because three pricing cards with no real prices would look like fake tiers. Instead there's one honest card: free while we build, flat monthly subscription later, no euro amounts until they're real.

**What's on screen:** Pricing section — a single emphasized card "The model, plainly: waitlist now, subscription later." with "No euro amounts on this page on purpose — none of them are final."

---

## 7. A design decision

**What to say:** We compared three visual directions — dark industrial, clean field-service, and bold SaaS — and picked "Bright Service Trust": a clean, light, professional look with espresso-brown accents, like the front desk of a well-run service business. The paper job sheet is exactly the artifact Marco already trusts, and light design is the easiest to keep accessible and responsive.

**What's on screen:** The page itself — white background, warm gray sections, espresso-brown primary buttons and links, white job-sheet cards with priority chips (Breakdown in red, Planned in blue, Quote sent in green) — the whole "paper, not pixels" look.

---

## 8. An accessibility / responsive improvement

**What to say:** Two things worth mentioning: the site is built mobile-first down to 320 pixels — no horizontal scrolling, the hero fits, everything stacks to one column — and the FAQ uses native details and summary elements, so it's keyboard-operable with no JavaScript at all: I can tab in, press Enter, and open every question, even with JS disabled.

**What's on screen:** Resize the window to a narrow width (or use DevTools device mode at 320px) — layout stacks cleanly, menu collapses to a hamburger. Then tab to the FAQ and open a question with Enter — the native <details>/<summary> accordions toggle by keyboard.

---

## 9. The live / demo version

**What to say:** Honest status: this is not deployed anywhere. The demo runs locally — no build step, no dependencies, no server required. In the project folder, just run: start index.html. It works from the file system because everything is plain HTML, CSS and vanilla JavaScript.

**What's on screen:** Terminal/prompt showing the command `start index.html`, or simply the page already open in the browser. No deploy URL to show — the privacy and terms pages are labeled MVP placeholders.

---

## 10. One next improvement

**What to say:** The obvious next step: connect the waitlist form to a real backend. Right now submitting shows a success message and stores nothing — by design, front-end only. The privacy page already promises it will be updated to say exactly what's stored once a real signup backend is connected.

**What's on screen:** Back on the waitlist section. Submit the form again and note there are zero network requests (no action attribute, no fetch — front-end only). The privacy page states: "When a real signup backend is connected, this page will be updated."

---

## Closing

**Wrap-up line:** That's ShotSheet in two minutes: the problem, the plan, one working form, honest fixes, and a clear next step. Thanks.

---

*Demo script written from verified project facts (PRODUCT-BRIEF.md, DESIGN-DIRECTION.md, QA-CHECKLIST.md, AI-LOG.md, index.html, privacy.html, app.js). No invented bugs, suggestions, or decisions.*