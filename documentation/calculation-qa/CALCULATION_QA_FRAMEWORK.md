# Engineering Calculation QA Framework — DesignCalculators.co.in

**Effective Date:** 2026-12-20  
**Branch:** `phase-1a-standards-ip-governance`

---

## 1. Existing Architecture Assessment
1. **Implementation Pattern:** Calculators are standalone static `.html` files in the repository root. Calculation logic resides in inline `<script>` tags coupled directly to DOM inputs (`document.getElementById(...)`) and DOM output containers (`innerHTML`, `textContent`, `style.display`, and page-local state objects such as `lastResult` or `lastInputs`).
2. **Separation & Shared Logic:** Calculations are **not** separated into an external calculation library; `main.js` handles navigation/UI and `js/calculator-export.js` handles export helpers.
3. **Existing Test Tooling:** `package.json` includes `jsdom` (`^29.1.1`), `cheerio` (`^1.2.0`), and `sharp` (`^0.35.2`). Node.js v22 provides the built-in `node:test` runner and `node:assert/strict` assertions—requiring **zero** additional dependencies.
4. **Independent Testability Strategy:** Because formulas are embedded in DOM-coupled inline scripts, the QA harness loads each `.html` file inside a controlled `JSDOM` environment (`runScripts: 'dangerously'`), stubs external network scripts (AdSense, GA4, MathJax, Chart.js, jsPDF) and `localStorage`/`scrollIntoView`, executes the page's real `<script>` logic, drives real DOM inputs/events, and asserts against independently calculated expected values.

---

## 2. Supported Test Categories
Every calculator test suite should cover, where applicable:
1. **Formula Tests:** Core mathematical equations across representative operating points.
2. **Input Validation Tests:** Missing, `NaN`, or logically invalid inputs (e.g., `URV <= LRV`).
3. **Unit Conversion Tests:** Metric/Imperial or sub-unit conversions (e.g., `°F` to `°C`, `GPM` to `m³/s`, `mA` to `A`).
4. **Boundary Tests:** Regime transitions and range endpoints (e.g., `Re = 2000`, `Re = 4000`, `4 mA`, `20 mA`).
5. **Invalid Input Tests:** Negative dimensions, zero flow, non-numeric strings.
6. **Zero-Value Handling:** Zero voltage, zero resistance (division-by-zero), zero roughness.
7. **Numerical Precision Tests:** Tolerance assertions (`assertClose(actual, expected, relTol, absTol)`) accounting for rounding rules without masking formula errors.
8. **Regression Tests:** Previously observed edge cases or fixes locked in against future regressions.
9. **Worked-Example Consistency Tests:** Verifying that worked examples displayed on the page match the actual calculation engine output.

---

## 3. Validation Status System
Every calculator specification and QA record must carry exactly one of these five statuses:

| Status | Meaning & Assignment Rule |
|---|---|
| `NOT TESTED` | No automated QA suite or independent calculation check has been executed. |
| `INTERNAL TESTING` | Automated JSDOM/unit tests exist and pass against independently derived hand/analytical reference values, but independent human engineering review is not yet complete. |
| `TECHNICAL REVIEW REQUIRED` | Edge cases, unit-conversion discrepancies, missing validation guards, or unverified empirical coefficients require engineering review before sign-off. |
| `VALIDATION FAILED` | One or more test cases fail, produce incorrect engineering results, or exhibit unsafe/broken error handling. |
| `INDEPENDENTLY VERIFIED` | Passed automated QA **and** independently verified by a qualified engineer who did not author the implementation, with a recorded review date. **Never assign this status based solely on automated tests or developer self-review.** |

---

## 4. Independent Expected-Value Rule
- Expected outputs in test cases **must** be computed independently from first principles, textbook formulas, or verified analytical calculations.
- **Never** call or copy the calculator's own JavaScript function to generate expected values.
- If a reliable expected result cannot be established without proprietary/unverified data, mark the case `REVIEW REQUIRED` rather than inventing a passing expectation.
