# Engineering Change Control Procedure — DesignCalculators.co.in

**Effective Date:** 2026-12-20  
**Scope:** Any modification to engineering formulas, lookup coefficients, unit-conversion factors, validation thresholds, or rounding rules in any calculator.

---

## 1. Mandatory Change-Control Rules
1. **No Silent Formula Changes:** Never alter an engineering equation, constant, unit factor, or boundary threshold without recording a formal Change Control entry.
2. **Verify Before Editing:** Confirm the original equation, units, and physical assumptions prior to modifying any calculation code.
3. **Regression & Independent Verification:** Run the calculator's QA test suite before and after the change, add regression test cases covering the fix, and obtain independent technical review where applicable.
4. **Standards & IP Compliance:** Never copy proprietary tables or standard clauses when updating formulas or coefficients.

---

## 2. Required Change-Control Record Template
Every future formula change must record all 10 fields below (in the calculator's spec or `CHANGELOG.md` / PR description):

| Field | Description |
|---|---|
| **1. Old Formula** | Exact previous mathematical equation and JS expression |
| **2. New Formula** | Exact updated mathematical equation and JS expression |
| **3. Reason for Change** | Technical justification (e.g., unit-conversion bug, sign error, boundary guard) |
| **4. Affected Calculators** | List of `.html` files and URLs modified |
| **5. Verification References** | Independent engineering/physics basis (or verified standard designation) |
| **6. Test Cases** | New/updated test cases with independently calculated expected values |
| **7. Test Results** | Exact post-edit test output (`PASS` / `FAIL` / `REVIEW REQUIRED`) |
| **8. Reviewer** | Name of independent technical reviewer (never self-approved as `INDEPENDENTLY VERIFIED`) |
| **9. Revision Number** | Sequential revision identifier (e.g., `Rev 1.1`) |
| **10. Date** | ISO date (`YYYY-MM-DD`) |
