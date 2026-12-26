# Design Calculators — Master Engineering Calculator Rulebook

> **Locked Standard:** Every new calculator page (and every upgraded calculator) on **Design Calculators** MUST strictly follow all rules in this document.

---

## 1. Layout, Responsiveness, Speed & Common Site Shell
1. **Common Header & Footer (Zero Deviation):**
   - Use the exact `<header class="header">` (logo, subtitle, Electrical / Instrumentation / Mechanical mega-dropdowns, Articles, Site Map, and `#theme-switch`) and `<footer>` (3-column Quick Links, Learn More, Our Network, social buttons, disclaimer, copyright) from `battery-sizing.html`.
   - Include `<div id="custom-message-box"></div>`, `styles.css?v=20261220a`, `<link rel="stylesheet" href="/rtx-related.css?v=20261128d">`, and `main.js?v=20261224a`.
   - **CRITICAL:** Always include `/rtx-related.css?v=20261128d` so `.verification-card`, `.rtx-section`, `.rtx-head-icon`, and `.rtx-icon` SVGs render at their exact intended dimensions.
2. **Exact Color Scheme & Dark Mode:**
   - **Light Mode:** `--primary-color: #1E3A8A`, `--secondary-color: #2563EB`, `--accent-color: #F59E0B`, `--success-color: #10B981`, `--bg-color: #F8FAFC`, `--card-bg: #FFFFFF`, `--text-color: #4B5563`, `--heading-color: #111827`, `--border-color: #E2E8F0`.
   - **Dark Mode:** `--primary-color: #10B981`, `--secondary-color: #34D399`, `--bg-color: #0F172A`, `--card-bg: #1E293B`, `--text-color: #CBD5E1`, `--heading-color: #F1F5F9`, `--border-color: #334155`.
3. **100% Fit-to-Screen & Multi-Device Responsiveness:**
   - Wrap content in `<main class="container"><div class="tool-container">...</div></main>` so it fits cleanly across **mobile (360 px)**, **tablets**, **laptops**, and **large/ultrawide desktops** with zero horizontal overflow (`overflow-x: hidden`).
   - All tables and MathJax step cards must wrap in `overflow-x: auto` containers on small screens.
4. **Fast Page Load Performance:**
   - Use `preconnect` + `preload` for Google Fonts, `defer` on `Chart.js`, `jsPDF`, and `jsPDF-AutoTable`, and `loading="lazy" decoding="async"` on non-critical images.
   - Use crisp inline SVGs (zero heavy bitmap assets).

---

## 2. Industrial-Grade Physics, Smart Standards & IP Safety
5. **Industrial-Grade Heavy Engineering (Never Generic Simple Tools):**
   - Implement deep, multi-variable engineering physics that outperforms paid desktop software (e.g., iterative nonlinear solvers, temperature/pressure-dependent fluid & conductor properties, multi-regime transitions, cavitation/saturation/stability screening, and sensitivity analysis).
6. **Latest Standards Smartly Used (Zero Licensing / Copyright Risk):**
   - Align calculations with the latest international engineering practices using **first-principles physics** (thermodynamics, fluid mechanics, electromagnetics, heat transfer, structural mechanics) and **editable user/datasheet inputs**.
   - **Never** copy proprietary/copyrighted tables or regression polynomials, **never** claim official endorsement or certification by IEC/IEEE/ASME/API/ISO/ISA/NFPA, and **never** mention paid or licensed guidelines in the UI.
   - Always frame methodology as *"Inspired by international engineering practices"* and include a clear *"Preliminary engineering estimate — verify against project specifications"* notice.

---

## 3. Calculation UX, Controls & Pure-LaTeX Output
7. **Results Hidden Until "Calculate" Is Clicked:**
   - `#result-container` **MUST** remain hidden (`display: none`) on initial page load.
   - Results reveal with smooth animation and scroll into view **only** when the user clicks the **Calculate** button (and after passing inline validation).
8. **Industrial Preset Buttons:**
   - Provide 1-click **Industrial Preset** chips/buttons (e.g., *"Boiler Feedwater @ 105 °C"*, *"High-Inertia ID Fan"*, *"600 m IS Loop"*) that populate realistic field scenarios into the form.
9. **Reset Button (Inputs + Results):**
   - Provide a dedicated **Reset** button (`.reset-btn`) that restores default inputs, clears inline validation banners, and hides/clears `#result-container`.
10. **Inline Validation (Never `alert()`):**
    - Validate numeric bounds (`step="any"` on all `<input type="number">`) and show clear inline error/warning banners (`#validation-warning` or `.alert-banner`).
11. **Dual SI ↔ Imperial Unit Toggle:**
    - Instant live conversion of inputs and outputs (without losing user context).
12. **10 Detailed Step-by-Step Pure-LaTeX Derivations:**
    - Output **10 numbered steps** explaining *what* is being solved, the *governing equation*, *substituted numbers*, and the *unit-checked result* in **pure MathJax LaTeX** (`$$...$$`).
    - Double-escape all LaTeX backslashes in JS strings (`\\frac`, `\\text`, `\\times`, etc.), guard `if (window.MathJax && window.MathJax.typesetPromise) window.MathJax.typesetPromise();`, and never pass `$$` into `String.prototype.replace()` without a function replacer.

---

## 4. Premium Visuals, Animations & Engineering Dossier
13. **Premium Diagrams, Charts & Animations:**
    - Include a **live dynamic SVG engineering schematic** that updates with inputs and Pass/Warn/Fail status colors.
    - Include an interactive **Chart.js** curve (operating envelope, torque-speed, $NPSH_a$ vs. $NPSH_r$, voltage profile, etc.).
    - Apply smooth `fadeInUp` entrances, card hover transitions, and clean status highlights.
14. **Next-Gen Differentiators ("Better Than Paid Tools"):**
    - **"Why Did It Fail?" Diagnostic Advisor:** Actionable engineering remediation tips on warnings/failures.
    - **One-Click "Auto-Optimize" Action:** Suggests and applies the optimal size/rating (e.g., recommended DN, conductor size, or starter tap).
    - **Shareable Design Permalink (`Copy Share Link`) + CSV Export:** Serializes inputs into URL query parameters for team review and exports results to CSV.
    - **Field Commissioning Pitfalls Callout:** 3–4 real-world site-engineer warnings.
15. **PDF Engineering Dossier (`jsPDF` + `jsPDF-AutoTable`):**
    - Branded `Design Calculators` PDF containing project inputs, summary table, calculated results, and preliminary engineering disclaimer.

---

## 5. Required Content, Credibility & SEO Sections
16. **Theory Section (`#initial-theory-section`):** Structured *"The What / The Why / The How"* gradient cards using a 2-column flex layout with detailed engineering prose on the left and **custom SVG diagrams / figures + LaTeX equations** on the right (matching `battery-sizing.html`).
17. **10 Most-Asked Interview & Exam Questions (`#interview-section`):** Top 10 technical interview Q&As formatted in a **clean, book-like editorial reading layout** (numbered blue headings, full-width readable paragraphs, centered LaTeX equations, and *Practical Takeaway* lines — NOT cramped multi-column cards).
18. **Interactive FAQ Accordion (`.faq-section`):** Expandable engineering FAQs covering edge cases and troubleshooting.
19. **Engineering Verification & Standards Basis (`.verification-card`):** Dedicated verification card detailing physical assumptions, methodology basis, and safety disclaimer.
20. **Companion Calculators ("Level Up Your Engineering"):** 3-card `.rtx-card` grid (`rtx-a-blue`, `rtx-a-green`, `rtx-a-amber`) linking logical next-step calculators.
21. **Complete SEO & Site-Wide Navigation Registration:**
    - Unique `<title>`, `<meta name="description">`, `<meta name="keywords">`, `<link rel="canonical">`, Open Graph & Twitter tags, and **JSON-LD (`SoftwareApplication` + `FAQPage`)**.
    - Register every new tool in **all required places**:
      1. `tools_db.js` (powers the **Search `Ctrl+K`** modal)
      2. `sitemap.xml` (XML sitemap for search engines)
      3. `sitemap2.html` (HTML sitemap + navigation grid)
      4. Corresponding category hub page (`electrical-calculators.html`, `instrumentation-calculators.html`, or `mechanical-calculators.html`)
      5. Common `<header>` mega-dropdowns.

---

## 6. Automated Quality Gate (Before Every Commit)
22. Pass `audit-latex-escapes.mjs` (`0` unescaped LaTeX hits in JS).
23. Pass `git diff --check` (`0` trailing whitespace / conflict markers).
24. Pass `tests/calculation-qa/site-hygiene-and-remaining.test.mjs` (no duplicate static IDs, `step="any"` on number inputs, no risky compliance claims) and JSDOM calculate/reset verification.

---

## 7. Advanced Accuracy, EPC Workflow & #1 SEO Standards (Rules 25–39)
25. **Dedicated Benchmark QA Suite (`tests/calculation-qa/`):** Every new calculator must have a dedicated `.test.mjs` asserting numerical accuracy against at least 2 independent textbook/hand-calculated cases plus SI ↔ Imperial parity.
26. **Physical Regime & Validity Warnings:** Distinguish hard input errors from physical assumption warnings (e.g., boiling/flashing risk, $Ma > 0.3$, transitional $Re$ 2300–4000, extreme LRC).
27. **Stale-Results Safety Indicator:** Editing any input after calculation displays a visible *"Inputs modified — click Calculate to refresh"* banner so stale results are never exported.
28. **Collapsible Engineering Reference Tables (`<details>`):** Provide built-in quick-reference drawers (pipe schedules, AWG/mm² $\Omega/\text{km}$, fluid/motor tables) collapsed by default.
29. **True URL Query-Parameter Hydration (`?share=1&...`):** Opening a shared link automatically hydrates all inputs, sets units, and runs `Calculate` for the reviewer (while clean visits keep results hidden until Calculate).
30. **Save/Load Project Tag History (`localStorage`):** Allow saving/loading named tag cases (`P-101A`, `FT-204`) inside a collapsed drawer wrapped in `try/catch`.
31. **Side-by-Side Case Comparison (Case A vs. Case B):** Allow pinning a baseline case (Normal) and comparing it against a second run (Upset/Max).
32. **Interactive "What-If" Sensitivity Driver Bar:** Automatically sweep key inputs $\pm 20\%$ to highlight which parameter dominates the safety margin.
33. **Cross-Calculator Workflow Chaining:** Provide 1-click handoff links carrying parameters into companion tools (e.g., `npsha-cavitation` $\rightarrow$ `pump-head`, `loop-power-budget` $\rightarrow$ `intrinsic-safety`).
34. **Project Header in PDF + `@media print` + Chart PNG Export:** Include optional collapsible Project Name / Tag No. / Prepared By / Rev fields in PDF reports, a clean `@media print` stylesheet, and a 1-click Chart PNG download button.
35. **Visual Breadcrumbs + `BreadcrumbList` JSON-LD:** Render `Home > Category > Tool Name` breadcrumbs with `BreadcrumbList` schema.
36. **`HowTo` + Author E-E-A-T (`Person`) JSON-LD:** Include `HowTo` steps and `Person` author authority (`Anil Sharma, 25+ yrs industrial experience`) in structured data.
37. **Scoped MathJax (`processHtmlClass: 'math-content'`):** Restrict MathJax DOM scanning to `.math-content` containers for faster mobile INP/rendering.
38. **Zero CLS & Reserved Heights:** Set explicit `min-height` / `height` on `.chart-wrap` and SVG containers so pages never shift during load.
39. **WCAG 2.1 AA Accessibility & `Enter` Submit:** Add `aria-live="polite"` on result/warning containers, `:focus-visible` outlines, and `Enter`-key submission inside calculator forms.
40. **Branded Engineering PDF Dossier Standard:** Every generated PDF MUST include:
    - **Website Name, URL & Logo:** `Design Calculators` (`https://designcalculators.co.in`) + site logo (`/logo.png` with graceful fallback).
    - **Complete User-Selected Inputs Table:** Every input/select label and value chosen by the user (plus optional Project/Tag/Rev header).
    - **Calculated Results Table & Verdict** + preliminary engineering disclaimer.
    - **Engineering Network & E-E-A-T Attribution Footer:** Highlight sister engineering platforms (`https://reliabilitytools.co.in` and `https://livesimulators.com`) and E-E-A-T credit (*"Created by Anil Sharma (25+ yrs industrial engineering experience) to support the global engineering community"*).
41. **Plain-English Step Explanations in 10-Step Derivations:** Every one of the 10 `.step-card` blocks MUST include a concise 1–2 sentence plain-English engineering explanation (`<p>`) explaining *why* that step is performed, what the physical variables represent, and how to interpret the result — never show bare math equations alone.
42. **Uniform Discipline Page Cards (`.silo-card`):** New tools on `electrical-calculators.html`, `mechanical-calculators.html`, and `instrumentation-calculators.html` MUST use the exact `<a class="silo-card <category>" href="/slug"><i class="..."></i><span>Title</span><p>Description</p></a>` markup — never custom `.silo-card-title` or `.silo-card-cta` divs.
43. **Uniform Sitemap Cards (`sitemap2.html`):** Every entry inside `.tools-section` in `sitemap2.html` MUST use `<a href="/slug" class="tool-item"><i class="..."></i><span class="tool-name">Title</span></a>` — never bare `<a>` links.
44. **Search Cache-Buster (`tools_db.js` & `main.js`):** Whenever adding a new tool to `tools_db.js`, immediately bump `/tools_db.js?v=YYYYMMDD...` inside `main.js` AND bump `main.js?v=YYYYMMDD...` across `index.html`, `sitemap2.html`, discipline pages, and calculator pages so the `Search (Ctrl+K)` modal immediately surfaces the new tool.
45. **Mandatory Runtime & 10-Step Output Verification Gate:** Before any commit or push, run an automated JSDOM click-test on every modified calculator with default inputs to confirm: (a) zero uncaught JS/ReferenceError/TypeError exceptions, (b) visible non-empty results with zero `NaN`/`undefined` errors, and (c) **all 10 step-by-step calculation blocks** render in **all** operating modes (including liquid/gas, 1-phase/3-phase, and zero-optional-input defaults). Never leave conditional steps that drop the count below 10.
