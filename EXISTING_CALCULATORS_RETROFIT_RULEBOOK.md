# Design Calculators — Retrofit Rulebook for All Existing & Legacy Calculators

> **Purpose:** This rulebook governs all future upgrades of existing (~180) calculators across Electrical, Instrumentation, and Mechanical categories so every tool on **Design Calculators** reaches the exact same world-class standard defined in [CALCULATOR_RULEBOOK.md](CALCULATOR_RULEBOOK.md) — with **zero regressions**.

---

## 1. Non-Breaking Retrofit Safety Rules (Mandatory First Checks)

1. **Preserve Existing URLs & Canonicals:** Never rename existing `.html` filenames or change `<link rel="canonical">` URLs.
2. **Preserve Existing QA Selectors & Element IDs:** Before editing any legacy calculator, check `tests/calculation-qa/*.test.mjs` for any element IDs (`#result-container`, `#steps-container`, `#kpi-*`, `#result-table-body`, etc.) asserted by automated regression tests and keep those IDs intact.
3. **Preserve Verified Physics Engines:** Do not overwrite verified first-principles equations from Phases 1–4; only enhance UI/UX, missing Rulebook sections, or replace any remaining simplified heuristics using first-principles physics.
4. **IP-Safe Standards Framing:** Never claim official certification/endorsement by IEC, IEEE, ASME, API, ISO, ISA, or NFPA, and never mention paid/licensed guidelines. Frame methodology as _"Inspired by international engineering practices"_ with a _"Preliminary engineering estimate — verify against project specifications"_ notice.

---

## 2. Shell, Theme, Speed & Responsive Parity

5. **Common Header & Footer:** Standardize `<header class="header">` (mega-dropdowns + dark-mode toggle) and `<footer>` (3 columns + social + disclaimer) to match `battery-sizing.html`, including `<div id="custom-message-box"></div>`.
6. **Required Stylesheets & Scripts:** Every retrofitted page must load:
   - `styles.css?v=20261220a`
   - `/rtx-related.css?v=20261128d` (required for `.verification-card` and `.rtx-card` icon sizing)
   - `main.js?v=20261224a`
   - `defer` on `Chart.js`, `jsPDF`, and `jsPDF-AutoTable`.
7. **Exact Light/Dark Color Tokens & Fit-to-Screen Layout:** Apply `#1E3A8A`/`#2563EB` (light) and `#10B981`/`#34D399` (dark) tokens inside `<main class="container"><div class="tool-container">` with `overflow-x: hidden`, zero CLS (`min-height: 260px` on `.chart-wrap`), and full mobile-to-ultrawide responsiveness.
8. **Scoped MathJax & LaTeX Safety:**
   - Configure `options: { processHtmlClass: 'math-content', ignoreHtmlClass: 'no-mathjax' }`.
   - Double-escape all LaTeX backslashes in JS (`\\frac`, `\\text`, etc.), guard `if (window.MathJax && window.MathJax.typesetPromise) window.MathJax.typesetPromise();`, and always use function replacers `() => str` in `String.prototype.replace()`.

---

## 3. Calculation UX & "Better Than Paid Tools" Upgrades

9. **Calculate / Reset & Stale-Results Guard:**
   - Provide clear **Calculate** + **Reset & Clear** buttons, inline validation (never `alert()`), and a `#stale-banner` (_"Inputs modified — click Calculate to refresh results"_).
   - _(Note: If an existing QA test asserts results on initial load without clicking Calculate, update that test or preserve auto-calc only where explicitly required by existing tests.)_
10. **Industrial Presets & SI ↔ Imperial Toggle:** Add 3–4 realistic 1-click `.preset-btn` industrial scenarios and a dual SI ↔ Imperial toggle where applicable.
11. **10 Pure-LaTeX Steps & Visuals:** Ensure all calculation modes output 10 pure-LaTeX (`$$...$$`) steps, a live dynamic SVG diagram, and an interactive `Chart.js` plot.
12. **EPC Workflow & Exports:**
    - Collapsed `<details>` drawers for **EPC Project Header (Project/Tag/Rev)**, **Saved Tag Cases (`localStorage`)**, and **Engineering Quick-Reference Tables**.
    - **Pin Case A vs. Case B** comparison, **Sensitivity Driver** insight, **Cross-Calculator Workflow Chaining**, **Chart PNG**, **CSV**, **True `?share=1` URL Hydration**, `@media print`, and **Branded PDF Report (`jsPDF` + `autoTable`)** containing Website Name (`Design Calculators`), URL (`https://designcalculators.co.in`), Logo (`/logo.png`), ALL user-selected inputs, calculated results, sister platforms (`reliabilitytools.co.in`, `livesimulators.com`), and E-E-A-T attribution (_Anil Sharma, 25+ yrs industrial experience_).

---

## 4. Educational Content, Book-Style Interview & #1 SEO

13. **Theory Section (`#initial-theory-section`):** _"The What / The Why / The How"_ 2-column `.theory-flex` cards with custom `.theory-fig` SVG diagrams and LaTeX equations.
14. **10 Book-Style Interview & Exam Questions (`#interview-section`):** Full-width `.interview-book` editorial layout (numbered blue headings, readable paragraphs, centered `.interview-eq` LaTeX, and _Practical Takeaway_ lines — NOT cramped cards).
15. **FAQ Accordion, Verification Card & Companion Grid:** Include `.faq-section`, `.verification-card`, and 3-card `.rtx-section` (_"Level Up Your Engineering"_).
16. **Visual Breadcrumbs, Full JSON-LD & Registration Audit:**
    - Add `<nav class="breadcrumb-nav">` + `BreadcrumbList`, `HowTo`, `Person` (`Anil Sharma`), and `FAQPage` JSON-LD schemas.
    - Verify the tool is listed in `tools_db.js`, `sitemap.xml`, `sitemap2.html`, header dropdowns, and its category hub page.
17. **WCAG 2.1 AA Accessibility:** Add `aria-live="polite"` on result/warning banners, `:focus-visible` outlines, and `Enter`-key form submission.

---

## 5. Phased Retrofit Rollout Plan (Existing ~180 Calculators)

- **Batch R1 (Top-Traffic Core Electrical — 15 tools):** `cable-sizing`, `voltage-drop`, `short-circuit`, `breaker-sizing`, `transformer-calculator`, `grounding`, `power-factor`, `ups-sizing`, `motor-starting`, `busbarampacity`, `conduit-fill`, `relay-coordination`, `arcflash`, `cable-thermal-rating`, `generatorsizing`.
- **Batch R2 (Top-Traffic Core Instrumentation — 15 tools):** `valve-cv`, `orifice-flow`, `pressurereliefvalve`, `dp-level`, `sil`, `intrinsic-safety`, `rtd-lead-comp`, `thermocouplecjccalculator`, `thermowellwakefreq`, `pid-tuning`, `measurement`, `signal-scaling`, `steamflow`, `ultrasoniclevel`, `controlvalvenoise`.
- **Batch R3 (Top-Traffic Core Mechanical — 15 tools):** `pump-head`, `pump-power`, `darcy-weisbach`, `pipe-flow`, `asme-vessel`, `heat-exchanger`, `beam-deflection`, `bearinglife`, `bolt-torque`, `shaft-power-torque`, `psychrometric`, `aircompressorfad`, `boiler-efficiency`, `steam-table`, `pipe-stress-flexibility`.
- **Batch R4+ (Remaining Tools in 10–15 File Batches):** Every batch must pass `audit-latex-escapes.mjs` (`0` hits), `git diff --check`, and the full 17-suite `tests/calculation-qa/*.test.mjs` gate before pushing.
- **Step Explanations, Navigation & Search Parity (Rules 41–44):** Every retrofitted tool must include plain-English engineering explanations alongside its 10 pure-LaTeX steps, use uniform `<i class="..."></i><span>...</span><p>...</p>` `.silo-card` markup on discipline pages, use `.tool-item` cards in `sitemap2.html`, and keep `/tools_db.js?v=...` cache-busted in `main.js`.
- **Mandatory Runtime & 10-Step Output Verification Gate (Rule 45):** Every modified calculator MUST pass a JSDOM runtime click-test with default inputs confirming: (a) zero uncaught JS/ReferenceError/TypeError exceptions, (b) visible non-empty results with zero `NaN`/`undefined` errors, and (c) **all 10 step-by-step calculation blocks** render across all operating modes (no skipped conditional steps dropping count below 10).
