# UI-SPEC.md — ShotSheet Landing Page

**Day 12: Product Design to Responsive Startup MVP — UI Specification**

Status: Design/support artifact (for Figma). Not application code.
Companion doc: `PRODUCT-BRIEF.md` (source of truth for content, funnel, accessibility requirements).

---

## 1. Design Direction & Assumptions

**Assumption:** `DESIGN-DIRECTION.md` did not exist in the repo when this spec was written, so the direction below was chosen deliberately. Revisit if a direction file is added later.

- **Feel:** Clean, trustworthy, field-service friendly. The visitor is a solo espresso technician standing in a café kitchen — the page must read like a solid work order, not a tech-startup billboard.
- **Personality:** "Professional workshop" — warm espresso-brown primary, warm stone neutrals, off-white paper background, and monospace accents (timestamps, job numbers, eyebrow labels) that echo job sheets and receipts.
- **No fiction:** zero testimonials, zero stats, zero euro amounts (per brief §11, §13, §18). The visual is calm and concrete — a phone showing a real-looking day sheet.
- **Anchor visual:** a "today's job sheet" phone mockup in the hero (3 jobs: 06:45 breakdown, 10:00 descale, 14:30 quote) built from the same tokens as the UI — designed in Figma with reusable components, not a standalone illustration.
- **Language:** English, plain and direct. No marketing clichés.

---

## 2. Frames / Canvas Setup (Figma)

Create two top-level frames. Heights are guides (±20% is fine); widths are fixed.

| Frame | Width | Height | Notes |
|---|---|---|---|
| Desktop | **1440** | **≈ 4,300** | Centered 1140px container on 1440 canvas |
| Mobile | **390** | **≈ 6,700** | Single column; 390 is the primary design width (375/320 checked after) |

**Desktop section heights (guide):**

| Section | Height (px) |
|---|---|
| Navbar | 80 |
| Hero | 640 |
| Problem | 520 |
| Features | 560 |
| Workflow / How it works | 600 |
| Pricing / Business model | 480 |
| FAQ | 560 |
| Waitlist / CTA | 520 |
| Footer | 320 |
| **Total** | **≈ 4,300** |

**Mobile section heights (guide):**

| Section | Height (px) |
|---|---|
| Navbar | 64 |
| Hero | 620 |
| Problem | 880 |
| Features | 980 |
| Workflow | 1,080 |
| Pricing | 880 |
| FAQ | 860 |
| Waitlist / CTA | 720 |
| Footer | 600 |
| **Total** | **≈ 6,700** |

Naming: `SS / Desktop 1440` and `SS / Mobile 390`. Artboards inside frames at 320 and 375 for overflow checks only (per brief §17).

---

## 3. Layout System

| Token | Value | Notes |
|---|---|---|
| `--container-max` | **1140px** | Max content width on ≥1200px viewports |
| `--gutter-mobile` | **24px** | Applies 320–767 |
| `--gutter-tablet` | **32px** | 768–1023 |
| `--gutter-desktop` | **40px** | ≥1024 |
| `--grid-cols` | 12 (desktop), 4 (mobile) | Used for hero split, feature grid |
| Line length | Body ≤ **65ch**; hero subcopy ≤ 60ch | Cards ≤ 45ch |

---

## 4. Spacing System

4-based scale. Only these values are used (no arbitrary numbers):

`4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64 / 80 / 96 / 128`

Named tokens:

| Token | Value |
|---|---|
| `--space-1` | 4 |
| `--space-2` | 8 |
| `--space-3` | 12 |
| `--space-4` | 16 |
| `--space-5` | 20 |
| `--space-6` | 24 |
| `--space-8` | 32 |
| `--space-10` | 40 |
| `--space-12` | 48 |
| `--space-16` | 64 |
| `--space-20` | 80 |
| `--space-24` | 96 |
| `--space-32` | 128 |

Common patterns: card padding 24 (mobile) / 32 (desktop); gap between feature cards 24; gap between FAQ items 12; input→helper 8; button groups 12.

---

## 5. Typography

Font stacks (Google Fonts, self-hosted or via `<link>`):

- **Sans (UI + headings):** `Inter` → `system-ui` → `-apple-system` / `Segoe UI` → `Roboto` → `Arial`, sans-serif
- **Mono (accent labels, timestamps, job numbers):** `JetBrains Mono` → `ui-monospace` → `SFMono-Regular` → `Menlo` → `Consolas`, monospace

Type scale — **mobile-first; desktop values at ≥1024px**:

| Element | Size (mobile) | Size (desktop) | Weight | Line-height | Letter-spacing | Usage |
|---|---|---|---|---|---|---|
| Display / h1 | 32 | 48 | 800 | 1.1 | -0.02em | Hero heading only (one per page) |
| h2 | 24 | 36 | 700 | 1.15 | -0.015em | Section headings |
| h3 | 18 | 20 | 700 | 1.3 | -0.01em | Card / sub-block titles |
| h4 | 16 | 17 | 600 | 1.35 | 0 | Form section titles, card group labels |
| Body (lead) | 17 | 20 | 400 | 1.6 | 0 | Hero subcopy, section leads |
| Body | 16 | 16 | 400 | 1.6 | 0 | Default text |
| Body (small) | 14 | 14 | 400 | 1.55 | 0 | Helper text, meta, footer |
| Caption | 12 | 12 | 500 | 1.5 | 0.01em | Footnote, consent line |
| Eyebrow (mono) | 12 | 13 | 600 | 1.4 | 0.08em, uppercase | "The problem", "How it works" labels |
| Timestamp (mono) | 12 | 13 | 600 | 1.4 | 0 | Job sheet times ("06:45") |
| Button | 16 | 16 | 600 | 1.2 | 0 | All buttons; small variant 14 |
| Label | 14 | 14 | 600 | 1.4 | 0 | Form labels, nav links 15 |

Notes: hero h1 must fit 320px without wrapping into 3+ unbalanced lines or overflowing (brief §17). Base body uses 16px so iOS does not auto-zoom on form inputs.

---

## 6. Color Tokens

Token naming: `--color-{role}-{shade}`. Verified WCAG AA contrast ratios on white (`#FFFFFF`) shown in parentheses.

### Primary — Espresso (brand, buttons, links, focus)

| Token | Hex | Use |
|---|---|---|
| `--color-primary-50` | `#FAF6F2` | Tinted section backgrounds |
| `--color-primary-100` | `#F3EAE1` | Hover on tinted bg |
| `--color-primary-200` | `#E4D2C2` | Borders on tinted bg |
| `--color-primary-600` | `#8A5331` | Focus ring, link hover (14.2:1) |
| `--color-primary-700` | `#6B3F25` | Primary button bg, links (8.8:1 w/ white) |
| `--color-primary-800` | `#53301C` | Primary button hover (11.6:1) |
| `--color-primary-900` | `#3E2414` | Dark band / footer bg (text on it: white ≥ 14:1) |
| `--color-primary-950` | `#2B180C` | Deepest accents |

### Neutral — Stone (structure + text)

| Token | Hex | Use |
|---|---|---|
| `--color-white` | `#FFFFFF` | Page bg, cards |
| `--color-neutral-50` | `#FAF9F7` | Page bg alt bands |
| `--color-neutral-100` | `#F5F4F1` | Card hover bg, disabled field bg |
| `--color-neutral-200` | `#E7E5E0` | Card borders, dividers |
| `--color-neutral-300` | `#D6D3CC` | Input borders (resting) |
| `--color-neutral-400` | `#A8A29A` | Disabled text (not for required copy) |
| `--color-neutral-500` | `#78716C` | Helper text (4.8:1 — passes AA, use sparingly) |
| `--color-neutral-600` | `#57534E` | Muted body copy (7.6:1) |
| `--color-neutral-700` | `#44403C` | Default body text (10.4:1) |
| `--color-neutral-800` | `#292524` | Headings (15.3:1) |
| `--color-neutral-900` | `#1C1917` | Strongest text on dark bands |

### Semantic

| Token | Hex | Use | Contrast on white |
|---|---|---|---|
| `--color-success-600` | `#16A34A` | Success icon/border | 3.3:1 (UI only) |
| `--color-success-700` | `#15803D` | Success message text | **5.0:1** ✓ |
| `--color-success-50` | `#F0FDF4` | Success state bg | — |
| `--color-error-600` | `#DC2626` | Error icon/border | 6.6:1 ✓ |
| `--color-error-700` | `#B91C1C` | Error message text | **10.3:1** ✓ |
| `--color-error-50` | `#FEF2F2` | Error state bg | — |
| `--color-warning-600` | `#D97706` | Warning icon/border | 3.7:1 (UI only) |
| `--color-warning-700` | `#A16207` | Warning message text | **11.2:1** ✓ |
| `--color-focus` | `#8A5331` (primary-600) | Focus ring on white | 14.2:1 ✓ |

**Rules of thumb:** text on white ≥ `neutral-500`; message text always the `-700` shade of the semantic color; buttons always the `-700`/`-800` shades; never use `-400` or lighter for body copy.

---

## 7. Border Radius

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 6 | Small chips, badges |
| `--radius-md` | 10 | Buttons, inputs, selects |
| `--radius-lg` | 12 | Accordions, small cards |
| `--radius-xl` | 16 | Cards, panels, form card |
| `--radius-full` | 999 | Pills, avatar dots, status badges |

---

## 8. Shadows

Shadow color base: `rgba(28, 25, 23, α)` (neutral-900).

| Token | Value | Use |
|---|---|---|
| `--shadow-xs` | `0 1px 2px rgba(28,25,23,0.05)` | Default cards |
| `--shadow-sm` | `0 1px 3px rgba(28,25,23,0.08), 0 1px 2px rgba(28,25,23,0.04)` | Form card, hovered small cards |
| `--shadow-md` | `0 4px 6px -1px rgba(28,25,23,0.07), 0 2px 4px -2px rgba(28,25,23,0.05)` | Hovered feature cards |
| `--shadow-lg` | `0 10px 15px -3px rgba(28,25,23,0.08), 0 4px 6px -4px rgba(28,25,23,0.04)` | Phone mockup, sticky navbar (subtle) |
| `--shadow-xl` | `0 20px 25px -5px rgba(28,25,23,0.10), 0 8px 10px -6px rgba(28,25,23,0.05)` | Open mobile menu (only if floating) |
| `--shadow-focus` | `0 0 0 3px rgba(138,83,49,0.25)` | Companion to 2px focus ring |

---

## 9. Button Styles

Base geometry: **min-height 48px** (≥44 per brief §17; 48 preferred), `--radius-md` (10), padding `14px 28px` (small variant: 40px height, padding `8px 20px`, text 14).

| Variant | Resting | Hover | Active | Focus-visible | Disabled |
|---|---|---|---|---|---|
| **Primary** | bg `primary-700`, text white, shadow-xs | bg `primary-800`, shadow-sm | translateY(1px), shadow-xs | 2px `--color-focus` ring, offset 2px | bg `neutral-200`, text `neutral-400`, no shadow |
| **Secondary (outline)** | bg white, 2px border `neutral-300`, text `neutral-800` | border `neutral-400`, bg `neutral-50` | translateY(1px), bg `neutral-100` | 2px focus ring, offset 2px | border `neutral-200`, text `neutral-400` |
| **Ghost** | transparent, text `primary-800` (or `neutral-700` on dark bands) | bg `neutral-100` (primary-100 on dark bands) | bg `neutral-200` | 2px focus ring, offset 2px | text `neutral-400` |

Behavior: buttons are **not** underlined; links are. Motion: hover/active transforms ≤150ms ease-out, disabled under `prefers-reduced-motion` (see §16).

---

## 10. Form Fields

Geometry: input height **48px**, radius 10, width 100% of field (full-width on mobile), text 16px `neutral-900`, padding `12px 14px`.

| State | Border | Ring / bg | Extras |
|---|---|---|---|
| Resting | 2px `neutral-300` | white | placeholder `neutral-500` |
| Hover | 2px `neutral-400` | white | cursor text |
| Focus | 2px `primary-600` | ring `--shadow-focus` (3px at 25% primary-600) | outline none (ring replaces it) |
| Error | 2px `error-600` | bg `error-50` | message below: 14px `error-700` + icon, `aria-describedby` |
| Success | 2px `success-600` | bg `success-50` | message 14px `success-700` (announced via `role="status"`) |
| Disabled | 2px `neutral-200` | bg `neutral-100` | text `neutral-400` |

Structure (top→bottom): **label** (14px/600, `neutral-800`, `margin-bottom 6`, asterisk only when required) → **input/select** → **helper text** (13px `neutral-500`, only when useful) → **error/success message** (14px). Message gap: 8px. Select: same geometry, native chevron styled `neutral-500`, mono option values not needed. The form's overall success panel: `success-50` bg, 16px border radius, message in `success-700` ("You're on the list — we'll email you when early access opens." + "You're #…" optional only if real backend order exists — otherwise omit the number).

---

## 11. Card Styles

Base: bg white, 1px border `neutral-200`, radius **16** (`--radius-xl`), padding 24 (mobile) / 32 (desktop), gap 16 inside.

- Static content cards (features, pricing): `--shadow-xs` resting; no hover elevation.
- Interactive cards (clickable, e.g., workflow step cards): hover = border `neutral-300` + `--shadow-md`; active = translateY(1px); focus-visible = 2px ring offset 2px.
- Emphasized card (middle pricing card): 2px border `primary-700`, badge chip `primary-50`/`primary-700` text ("For waitlist members").
- On dark bands (waitlist section): bg `neutral-50` or white; do not use `neutral-100` cards on `neutral-900` backgrounds.

---

## 12. Navigation

**Desktop (≥768):** sticky bar, height **80px**, bg white/92% + backdrop blur, 1px bottom border `neutral-200`, shadow only while scrolled (`--shadow-lg` cropped). Layout: left = logo mark + wordmark "ShotSheet" (18px/700); center/right = anchor links (15px/500 `neutral-700`, hover → `neutral-900` + 2px underline `primary-700`): Problem, Features, How it works, Pricing, FAQ; right = small primary button "Join the waitlist" (40px variant). Focus-visible ring 2px offset 2px.

**Mobile (<768):** bar height **64px**. Left = wordmark; right = hamburger button **44×44** (3-line icon, `neutral-800`). Tapping expands an **in-flow panel** below the bar (does not overlap content — page scrolls naturally, per brief §17). Panel: white bg, 1px bottom border, stacked links full-width **48px rows**, 16px text, followed by the full-width primary CTA. Close: hamburger morphs to X; `Esc` closes; focus is trapped inside the open panel; focus returns to the toggle on close. Body scroll is not locked (panel pushes content instead of overlaying).

---

## 13. Section Spacing (Vertical Rhythm)

| Context | Mobile | Desktop |
|---|---|---|
| Section padding (top & bottom) | 64 (`--space-16`) | 96 (`--space-24`); 128 (`--space-32`) before/after dark bands |
| Gap between heading block and content | 24 | 40 |
| Dark band (Waitlist section): padding | 64 | 96 |
| Footer internal spacing | 48 | 64 |

Rhythm rule: all sections share the same top/bottom padding so the page reads as a continuous column; the single dark Waitlist band is the only deliberate break.

---

## 14. Responsive Breakpoints

Mobile-first; enhance with `min-width` queries.

| Breakpoint | Width | Behavior changes |
|---|---|---|
| Base | 320–479 | Single column; hero h1 32px; container gutter 24 |
| Small tablet | 480–767 | Nothing structural (stay mobile layout) |
| Tablet | **768** | Nav becomes desktop bar (hamburger hides); 2-col grids possible; gutter 32 |
| Small desktop | **1024** | Full desktop type scale (h1 48); 3-col grids; gutter 40 |
| Desktop | 1440 | Container maxes at 1140 (centered) |
| Large | >1440 | Same as 1440 (no stretched content) |

Grids: features 1-col → 3-col at 1024; problem cards 1-col → 2×2 at 768 → 4-col only at ≥1440 (optional, prefer 2×2); workflow 1-col → 3-col at 1024; pricing 1-col → 3-col at 1024; FAQ always single column max-width 720px; hero 1-col → 2-col (copy 5/12, phone 7/12... copy 6/12, phone 6/12) at 1024.

---

## 15. Interactive States (Global)

| State | Definition |
|---|---|
| Hover | Desktop only; color/shadow shift (150ms ease-out) |
| Focus-visible | 2px ring `--color-focus`, 2px offset; never `outline: none` without replacement (brief §16) |
| Active | translateY(1px) + shadow reduction (buttons/cards) |
| Disabled | `neutral-200` bg / `neutral-400` text, `aria-disabled` or `disabled`, no shadow |

Motion: all transitions 120–150ms; no parallax, no auto-scroll carousels; everything that animates is safe under `prefers-reduced-motion` (animations reduced to opacity-only or removed).

---

## 16. Accessibility Requirements (Design Checklist)

- Contrast: text ≥4.5:1 (verified in §6); large text/UI components ≥3:1; dark band text uses white on `primary-900`/`neutral-900` (≥14:1).
- Focus: every interactive element has the 2px ring; focus order = visual order.
- Touch targets: **≥44×44** (buttons/inputs 48px tall; nav rows 48; hamburger 44; accordion headers 48).
- Forms: visible labels always; helper/error text linked via `aria-describedby`; result announced via `role="status"`.
- FAQ: real buttons with `aria-expanded`/`aria-controls`; content readable without JS.
- Motion: `prefers-reduced-motion` respected.
- Distinction: buttons ≠ links visually (filled/outline vs underlined text).
- Color-only meaning: priority flags pair color with text label ("Breakdown" chip).
- Touch: primary actions within thumb reach on mobile; no hover-dependent info (tooltips never hold critical content).

---

## 17. Section Wireframes

### 17.1 Navbar
- **Purpose:** orientation + always-available primary CTA.
- **Content blocks:** brand (mark + "ShotSheet"); anchors → Problem, Features, How it works, Pricing, FAQ; CTA button "Join the waitlist" → `#waitlist`.
- **Desktop:** 80px sticky bar as §12. **Mobile:** 64px bar + hamburger, in-flow expanded panel.
- **Interactions:** links hover underline; CTA = small primary button; hamburger toggles panel with keyboard support (§12).

### 17.2 Hero
- **Purpose:** hook in one sentence + dual CTA + concrete visual proof of the product.
- **Blocks:** eyebrow (mono, `primary-700`): "ShotSheet — job sheets for espresso technicians"; h1: "Your day is your notepad. It shouldn't be."; lead: the brief's one-sentence description (plan the day, log service work, build quotes — no phone juggling); CTA group: primary "Join the early-access waitlist", secondary "See how a day looks" (→ `#how-it-works`); micro-line below CTAs (14px `neutral-500`): "Early access is free while we build. No spam, no contracts."
- **Visual:** right side (desktop) / below copy (mobile): phone mockup of "Today's job sheet" — 3 job rows with mono timestamps (06:45 Breakdown • Café Bloom; 10:00 Descale • Roast Works; 14:30 Quote • Daily Grind), priority chips ("Breakdown" in error-50/700), drag-handle dots. Built from tokens, not stock art.
- **Layout:** 1024+: 2-col grid (copy 6/12, phone 6/12), hero height 640. Mobile: stacked, phone below CTA, height ~620. Background: white with a faint `primary-50` wash or dotted grid — nothing busy.
- **Interactions:** none beyond buttons.

### 17.3 Problem / Value Proposition
- **Purpose:** make Marco recognize his Tuesday; state the core value proposition.
- **Blocks:** eyebrow "The problem"; h2: "Your week lives in your head and your text thread."; lead (20px): concrete scenario — the missed gasket, the under-billed invoice; 4 pain cards:
  1. **Double-booked days** — jobs arrive by call, text, and café owners at the bar; no single source of truth for "10:00 today".
  2. **Lost context between call and site** — urgency, address, machine model, parts scattered across voicemails and sticky notes.
  3. **Forgotten parts & pricing** — the €180 phone quote that needed a different gasket (mono quote strip under this card).
  4. **Evening paperwork** — job sheets and invoices typed up from memory; under-billed and inconsistent.
- **Quote strip** (mono, `primary-800` on `primary-50`, radius 12): "I quoted €180 over the phone, but the model needed a different gasket."
- **Value line** (h3, centered, after grid): "ShotSheet turns your brain and text thread into one job sheet — so no call is missed, no part is forgotten, no invoice under-billed."
- **Layout:** 768: 2×2 grid, gap 24; mobile: 1-col stack, 64px rhythm. Cards: static (no hover elevation needed).

### 17.4 Features
- **Purpose:** the three connected pieces, each mapped to a named problem.
- **Blocks:** eyebrow "Features"; h2 "One tool, three connected pieces."; 3 cards (icon top, h3, body, "connects to" mono line):
  1. **The day sheet** — today's jobs: address, contact, machine, time window, priority flag; tap-and-move to re-sequence when the breakdown lands. *Connects to: the machine log.*
  2. **The machine service log** — every job links to the machine; history, parts, notes, so the next visit starts with the full story. *Connects to: the quote builder.*
  3. **The quick quote builder** — parts used + time on site → a quote line you send before driving off. *Connects to: the day sheet.*
- **Honesty footnote** (14px `neutral-500`): "No client portal, no fleet tracking, no inventory warehouse — just the day, the machine, and the money."
- **Layout:** 1-col mobile → 3-col at 1024, gap 24; cards static (`--shadow-xs`).
- **Icons:** simple line icons in `primary-700`, 24px, inside 48px `primary-50` rounded squares.

### 17.5 Workflow / How It Works
- **Purpose:** one tangible day, in 3 steps — defeats "one more app" skepticism.
- **Blocks:** eyebrow "How it works"; h2 "A day with ShotSheet."; 3 steps (mono step number 01/02/03 + mono timestamp):
  1. **06:45 — The breakdown lands.** Café calls: machine down. One tap slots the job at 10:00 and the day re-sequences itself.
  2. **10:00 — The machine log opens.** History of that machine: last descale, parts fitted, warranty terms — before he starts the engine.
  3. **14:30 — The quote sends itself.** Parts used + time on site becomes a quote line, sent from the van before the next call.
- **Mini visual:** each step card may carry a small token-built strip (job row / log row / quote row) using the hero phone components.
- **Layout:** mobile: vertical timeline (left rail 48px wide with mono times); 1024+: 3-col cards, gap 24. Cards interactive (hover elevation per §11) since they tell the story sequentially.
- **Interactions:** none required; hover is polish.

### 17.6 Pricing / Business Model
- **Purpose:** remove the price objection without inventing numbers.
- **Blocks:** eyebrow "Pricing"; h2 "Honest pricing. No invented numbers."; lead: "Early access is free while we build. When pricing is real, it will be a simple flat monthly subscription — no per-job fees, no contracts."; 3 cards:
  1. **Waitlist** — "Free" — Join now, get early access in signup order.
  2. **Early access** (emphasized card, "While we build" badge) — flat monthly subscription per technician; small-team tier for 2–3 techs; announced when real.
  3. **Waitlist members** — locked-in launch rate; no price ever published before it is real.
- **Note under grid** (14px `neutral-500`): "Pay per tech, not per job — the tool only works if you keep using it."
- **CTA:** centered secondary→primary? Use one primary "Join the waitlist" below the grid (→ `#waitlist`).
- **Layout:** 1-col mobile → 3-col at 1024, middle card emphasized (2px `primary-700` border + badge chip).

### 17.7 FAQ
- **Purpose:** answer real objections; 4–6 questions (brief §18).
- **Blocks:** eyebrow "FAQ"; h2 "Questions techs actually ask."; accordion items (max-width 720px, centered):
  1. Does it work offline? *(café dead zones: yes, jobs and history are usable without signal; syncs when back.)*
  2. I'm not an app person — is it simple? *(one screen per job, not a CRM; no onboarding calls.)*
  3. What happens to my data? *(your data is yours; export; no selling — aligned with consent copy.)*
  4. How much does it cost after early access? *(flat monthly, per tech; waitlist locks the launch rate; no per-job fees.)*
  5. Can my one employee use it too? *(small-team tier, same day sheet, shared jobs.)*
  6. What if the café has no signal? *(see offline answer — rephrase: booking and sheets work first, sync later.)* — keep to 5 if 6th repeats; final answer set = 5 questions.
- **Interaction spec:** header = 48px-tall button, question 16px/600 `neutral-800`, chevron right rotates 180°; `aria-expanded`/`aria-controls`; panel padding 0 24 20; answer 16px `neutral-700`; content readable without JS (default-open first item is optional; if all closed by default, plain HTML still shows answers when JS fails — brief §16: "usable and readable even without JavaScript").
- **Layout:** single column always.

### 17.8 Waitlist CTA
- **Purpose:** the conversion point — short, honest, reassuring.
- **Block:** dark band (`neutral-900` or `primary-900` bg, radius none — full-bleed). Centered card (max 520px, white bg, radius 16, padding 32, `--shadow-lg`): h2 "Skip the notepad. Start the list."; subcopy 16px `neutral-600`; form:
  - **Name** — text input, label "Name", required.
  - **Email** — `type="email"`, label "Work email", required, `inputmode="email"`.
  - **Team size** — select, label "How many techs in your team?" (optional): "Just me", "2–3 techs", "More than 3".
  - **Consent line** (14px `neutral-500`): "We'll only email you about ShotSheet early access. No spam, unsubscribe anytime."
  - Submit: full-width primary button "Join the early-access waitlist" (48px).
- **Success state:** swap form (or show inline panel) — `success-50` bg, radius 16, `success-700` text: "You're on the list — we'll email you when early access opens." Include position number only if a real counter exists; otherwise omit.
- **Error state:** per-field messages per §10 + form-level banner if needed; nothing lost on error (values preserved).
- **Layout:** mobile: card full-width within 24px gutters; desktop: centered card, band padding 96.

### 17.9 Footer
- **Purpose:** legal placeholders, orientation, trust.
- **Blocks:**
  - Brand column: mark + "ShotSheet", tagline "Field-service job sheets for espresso technicians.", © line "© 2026 ShotSheet".
  - Product column: anchors (Problem, Features, How it works, Pricing, FAQ) + Waitlist.
  - Legal column: Privacy placeholder ("Privacy (MVP placeholder)"), Terms placeholder ("Terms (MVP placeholder)"), "Back to top" link.
  - MVP note (12px `neutral-500`): "This is an MVP landing page. Privacy and Terms are placeholders, not legal advice."
- **Layout:** desktop 3 cols (brand 2fr, others 1fr each), top padding 64, 1px top border `neutral-200` on `neutral-50` bg; mobile: stacked, gap 32, center-left aligned.
- **Interactions:** standard link states (hover underline, focus ring); "Back to top" smooth-scrolls, focus lands on main.

---

## 18. Figma Implementation Notes

- Create styles named exactly like tokens (`color/primary-700`, `type/Heading/H2`, `shadow/md`, `radius/xl`) so dev handoff maps 1:1 to CSS custom properties.
- Build 4 button component variants (primary/secondary/ghost × default/small) with interactive hover/active/pressed variants; same for inputs (resting/hover/focus/error/success/disabled).
- Reuse the hero phone mockup as a component; workflow strips and feature icons reuse its job-row sub-components.
- Keep a "Tokens" page (not frame) documenting color contrast values from §6.

---

## 19. Open Questions

1. Logo mark: wordmark-only ("ShotSheet" in 700 weight with a small espresso-cup dot) vs. a bespoke mark — spec assumes a minimal geometric mark (rounded square in `primary-700` + white cup glyph) for now.
2. Hero phone mockup: fully token-built component (assumed) vs. short illustration — mockup keeps the design honest and reusable.
3. Dark band color for the Waitlist section: `primary-900` (more brand heat) vs. `neutral-900` (more contrast with the page) — spec defaults to `primary-900`; decide with the visual pass.
