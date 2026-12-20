# Shared Calculator UI Component Architecture (Preparation Spec)
## DesignCalculators.co.in

**Date:** 2026-12-20  
**Purpose:** Standardize recurring UI patterns across all 168 calculator pages without migrating frameworks, altering calculation functions, or breaking existing CSS/DOM IDs.

---

## 1. Existing Shared Foundations
- `rtx-related.css` + `upgrade-related-links.js` (already deployed across the catalogue for **RelatedCalculators** `.rtx-section`).
- Existing `.verification-card` pattern (already deployed across key calculators for **EngineeringWarning** & **TechnicalReferences**).
- Existing `.steps-container` / `.calculation-step` pattern for **FormulaExplanation**.

---

## 2. Target Shared Component Architecture (Vanilla HTML/CSS/ES Module)
| Component | Responsibility | DOM / CSS Contract | Integration Rule |
|---|---|---|---|
| **CalculatorHeader** | Sticky header, discipline dropdowns, dark-mode toggle, H1 + subtitle | `<header class="site-header">`, `.tool-header` | Preserve existing URLs and breadcrumb/nav links. |
| **InputGroups** | Responsive 2/3-column input grid with unit-aware labels & tooltips | `.input-grid`, `.form-group`, `label` + `input`/`select` | Keep existing `id` attributes so calculation functions stay untouched. |
| **UnitSelector** | Metric / Imperial or per-field unit dropdown paired with input | `.unit-select` inside `.input-with-unit` | Never alter unit conversion constants inside existing JS solvers. |
| **ValidationMessage** | Inline accessible error/warning banner (`role="alert"`) | `#message-box` / `.dc-alert--error`, `--warning` | Replace `alert()` calls progressively with non-blocking inline banners. |
| **CalculationResult** | Primary KPI cards + summary table (`tabular-nums`, dark-mode safe) | `#result-container`, `.result-grid`, `.results-table` | Explicitly label `RESTRICTED` or `PRELIMINARY` where applicable. |
| **FormulaExplanation** | Collapsible/card step-by-step MathJax substitution breakdown | `.steps-container`, `.step-card` | Always guard `window.MathJax?.typesetPromise?.()`. |
| **EngineeringWarning** | Assumptions, validity limits, and non-certification disclaimer | `.verification-card`, `.dc-warning-box` | Never claim full standards compliance or certification. |
| **TechnicalReferences** | Verified bibliographic standard designations & publisher links | `.tech-refs-card` backed by `data/standards-register.json` | No verbatim standards text or unverified editions. |
| **RelatedCalculators** | 3-card companion calculator grid | `.rtx-section` (`rtx-related.css`) | Already standardized across the catalogue. |
| **CalculationReport** | Print / PDF export wrapper (`window.print()` / `jsPDF@2.5.1` + `autotable@3.8.3`) | `#export-pdf-btn`, `.print-header` | Pin `jspdf-autotable@3.8.3` across all PDF-enabled pages. |
