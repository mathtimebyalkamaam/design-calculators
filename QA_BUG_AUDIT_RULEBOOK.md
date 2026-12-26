# Design Calculators — A-to-Z Bug & UX Error Audit Rulebook

> **Purpose:** Permanent engineering checklist and automated test specification covering every class of bug, runtime failure, math rendering defect, UX trap, export issue, and SEO/navigation gap that can impact a calculator user on **Design Calculators** (`https://designcalculators.co.in`).
>
> **Companion Test File:** `tests/calculation-qa/full-site-a-to-z-audit.test.mjs`

---

## A. JavaScript Runtime, Scope & State Bugs
1. **Uncaught Exceptions on Load (`DOMContentLoaded` / `load`):** Missing DOM element IDs, null `.addEventListener()` calls, or missing third-party globals must never crash page initialization.
2. **Block-Scoped Variable Errors (`let` / `const` inside `if`/`else`):** Variables used in later steps (e.g., `specificHeatRatio` in `orifice-plate.html`, `rho_f` in `thermowellwakefreq.html`) must be declared at function scope and tested across **every** branch (`liquid` vs `gas`, `1-phase` vs `3-phase`, `metric` vs `imperial`).
3. **Silent `console.error` / `alert()` on Default Inputs:** Clicking **Calculate** with out-of-the-box default values must never fail validation or pop a blocking `alert()`.
4. **Infinite Recursion / `DOMContentLoaded` Re-entrancy:** Input/change listeners must not trigger infinite calculation loops.
5. **Layout-Dependent `offsetParent === null` Traps:** Prefer `getComputedStyle(el).display === 'none'` over `el.offsetParent === null` so validation works consistently across hidden tabs, headless tests, and CSS containers.

## B. Calculation Output, Visibility & 10-Step Derivation Bugs
6. **Hidden Result Containers After Calculate:** Clicking Calculate must remove `.hidden` and set `display !== 'none'` on both the summary table (`#results-section` / `#result-container`) and step-by-step container (`#steps-container` / `#calculation-details`).
7. **`NaN`, `Infinity`, or `undefined` Leakage:** Division by zero, `Math.sqrt(negative)`, or missing unit-conversion keys must be guarded before rendering.
8. **Missing or Conditional `<10` Steps:** Every calculator must render **10 complete, numbered derivation steps** in **all** operating modes (never skip Step 4 in liquid mode or omit steps when optional losses are `0`).
9. **Plain-English Step Briefings:** Each step must explain *why* the calculation is performed and what the variables represent — never bare formulas alone.
10. **SI ↔ Imperial Unit Parity:** Switching unit systems must update labels, tooltips, input defaults/conversions, and output units without stale-unit mismatches.

## C. Startup UX & Interactive State Bugs
11. **Spurious Startup Toast Messages (`"Results cleared."`):** `clearResults(true)` during `DOMContentLoaded`, unit-system initialization, or pre-calculation clearing must stay silent; only explicit user clicks on **Clear Results** should show a toast.
12. **Premature Results on Clean Load:** Standard calculators should keep results hidden until the user clicks **Calculate** (except `?share=1` hydrated URLs or intentionally live simulators).
13. **Stale-Results Guard (`#stale-banner`):** Editing any `<input>` or `<select>` after a calculation must immediately reveal `#stale-banner` so the user never mistakes outdated numbers for current inputs.
14. **Enter-Key Form Submission & Reset:** Pressing `Enter` in an `<input>` must trigger Calculate (without reloading the page), and **Reset** must restore defaults and hide stale results cleanly.

## D. MathJax & Pure LaTeX Rendering Bugs
15. **Double-Escaped Backslashes in JS Template Literals:** Inside JS strings/backticks, LaTeX commands must use `\\frac`, `\\text`, `\\times`, `\\sqrt`, `\\Delta`, `\\Omega` (never single `\f`, `\t`, `\r` which JS eats as form-feed/tab/carriage-return, causing `Math input error`).
16. **Dynamic Re-Typesetting:** After injecting dynamic HTML, always guard `if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') window.MathJax.typesetPromise([container]);`.
17. **Dollar-Sign Escaping (`\$`) & Mixed Raw Unicode:** Avoid raw Unicode math symbols mixed inside `$$...$$` or unescaped currency `$` in prose.
18. **Scoped MathJax Scanning:** Configure `processHtmlClass: 'math-content'` to prevent slow full-DOM scans and accidental math parsing in headers/footers.

## E. Charts, Diagrams, SVGs & Canvas Bugs
19. **Missing `getContext` / Re-Initialization Leaks:** Destroy existing `Chart.js` instances (`if (myChart) myChart.destroy()`) before redrawing so hovering doesn't flicker old tooltips.
20. **Oversized Desktop Diagrams:** `.faq-diagram-container svg, .theory-diagram svg` must be capped (`max-width: 480px; max-height: 280px`) so diagrams fit comfortably on desktop viewports.
21. **Zero CLS Reserved Heights:** `.chart-wrap` and canvas containers must reserve explicit `min-height` to prevent layout shift.

## F. PDF, CSV, Print & Share-Link Export Bugs
22. **Missing `jsPDF` / `autoTable` Libraries:** Every calculator with PDF export must load `jspdf.umd.min.js` and `jspdf.plugin.autotable.min.js` (`defer`).
23. **Complete PDF Dossier Content:** Generated PDFs must include Website Name (`Design Calculators`), URL (`https://designcalculators.co.in`), Logo (`/logo.png`), all user-selected inputs, calculated results, sister platforms (`reliabilitytools.co.in`, `livesimulators.com`), and E-E-A-T attribution (`Anil Sharma`).
24. **True `?share=1` URL Hydration:** Shared URLs must restore all form inputs, switch units if needed, and auto-run calculation.

## G. HTML Hygiene, Encoding, Responsive & Dark-Mode Bugs
25. **Duplicate Static `id` Attributes:** Duplicate IDs break `document.getElementById()` silently; every static `id` in an HTML file must be unique.
26. **Missing `step="any"` on `<input type="number">`:** Decimal inputs without `step="any"` (or explicit step) trigger native HTML5 browser validation blocks (`"Please enter a valid value"`).
27. **UTF-8 Mojibake / Garbled Characters:** Corrupted sequences (`â€”`, `Î”`, `Ï `, `Â°`, `Ã—`) break readability and PDF text.
28. **Horizontal Overflow (`overflow-x`) & Mobile Fit:** Containers must fit 320px–2560px screens cleanly without horizontal page scrollbars.
29. **Collapsible FAQ Dropdown Anti-Pattern:** FAQs and Interview Q&As must render as clean readable editorial/book sections without cramped nested dropdowns.

## H. Navigation, Search, Sitemap, SEO & Legal Framing
30. **4-Point Registration Parity:** Every calculator must be linked in `tools_db.js`, `sitemap2.html` (`.tool-item`), `sitemap.xml`, and its discipline hub (`electrical-calculators.html`, `instrumentation-calculators.html`, `mechanical-calculators.html` using uniform `.silo-card` markup).
31. **Search Cache-Buster (`main.js` & `tools_db.js`):** Query-string versions must stay synchronized across all HTML pages so `Ctrl+K` Search immediately reflects new tools.
32. **Breadcrumbs & Structured Data:** Every calculator must include `<nav class="breadcrumb-nav">` plus `BreadcrumbList`, `HowTo`, and `Person` (`Anil Sharma`) JSON-LD.
33. **IP-Safe Standards Framing:** Never claim official certification/endorsement by IEC, IEEE, ASME, API, ISO, ISA, or NFPA, and never mention paid/licensed guidelines.
