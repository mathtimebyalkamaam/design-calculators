# Existing Functionality Baseline

**Audit Date:** 2026-12-20 (Read-Only Technical Audit)
This document establishes the verified working baseline that **must be preserved** across all future phases.

## 1. Core Site Features Verified Active
- **207 HTML pages** parse with **0 JavaScript syntax errors** (`vm.Script` verified) and **0 broken internal links**.
- **168 Engineering Calculators** across Electrical (52), Instrumentation (59), Mechanical (56), and General (1), all featuring:
  - Sticky/fixed responsive header with scrollable desktop mega-menus (`max-height: calc(100vh - 88px)`) and mobile accordion menu.
  - Global `Ctrl + K` Quick Search modal backed by `tools_db.js`.
  - Synchronized Light/Dark mode (`body.dark-mode`, `localStorage` `'theme'`).
  - Universal **Export CSV / Excel**, **Print Official Sheet**, and **Copy Share Link** (`?dc_state=...`) toolbar via `main.js`.
  - Non-blocking top-right toast notifications (`showSiteToast`).
  - MathJax v3 equation rendering, Chart.js v4.4.1 charts (98 calculators), and jsPDF report exports (136 calculators).
  - Uniform **Engineering Verification & Standards Basis** cards (168 calculators) and **Level Up Your Engineering** companion cards (`rtx-related.css`).

## 2. Regression Gate Checklist (Run After Every Future Phase)
1. `vm.Script` syntax validation across all 207 HTML files and `main.js`.
2. Zero missing `onclick` / `onchange` / `onsubmit` handler definitions.
3. Zero broken internal `href` links or local asset references.
4. `styles.css` and `rtx-related.css` balanced CSS braces.
5. Representative calculation smoke tests (starting with `tests/prv-examples.js` and expanding per phase).
