# Calculation Specification Template — DesignCalculators.co.in

Use this template to document every calculator before or alongside automated QA test creation. Never copy protected text, tables, or figures from copyrighted standards publications.

---

## 1. Calculator Name & Public URL
- **Calculator Name:** `[e.g., Ohm's Law & Power Calculator]`
- **Public URL:** `[e.g., /ohms-law]`
- **Source File:** `[e.g., ohms-law.html]`

## 2. Engineering Discipline
`[Electrical | Instrumentation | Mechanical]`

## 3. Calculation Objective
`[Concise statement of what physical/engineering quantities are solved and for what preliminary design purpose.]`

## 4. Mathematical Equations
`[Write the exact implemented mathematical equations using standard notation, matching the JavaScript implementation.]`

## 5. Variable Definitions
| Symbol | Description | JS Variable / DOM ID | Units |
|---|---|---|---|
| `...` | `...` | `...` | `...` |

## 6. Input Values & Units
| Input Label | DOM ID | Accepted Units | Default Value |
|---|---|---|---|
| `...` | `...` | `...` | `...` |

## 7. Output Values & Units
| Output Label | DOM Target / State Variable | Units |
|---|---|---|
| `...` | `...` | `...` |

## 8. Physical Assumptions
- `[List steady-state, linear, ideal-gas, Newtonian, temperature, or geometric assumptions.]`

## 9. Applicable Operating Range
- `[Valid numerical/physical ranges where the implemented equations hold.]`

## 10. Boundary Conditions
- `[Behavior at range edges, e.g., Re = 2000 / 4000, 4 mA / 20 mA, zero values.]`

## 11. Error & Validation Conditions
- `[How invalid, NaN, negative, zero-divisor, or inverted-range inputs are handled.]`

## 12. Rounding & Precision Policy
- `[Exact decimal places, significant figures, or formatting rules used in UI outputs.]`

## 13. Technical References
- **Reference:** `[Verified or unverified designation & title]`
- **Edition:** `[Verified edition, or "Unverified — verify against current licensed publication"]`
- **Application:** `[Original description of how the reference relates to this calculator]`
- **Reference verified on:** `[Date or "Pending publisher catalogue verification"]`
- **Official publisher:** `[Catalogue URL]`

## 14. Independent Verification Method
- `[How expected test values were independently calculated—e.g., first-principles hand calculation, textbook physics equation, or independent analytical reference—never using the calculator's own JS.]`

## 15. Known Limitations
- `[Documented scope limits, missing secondary effects, or edge-case behavior observed during QA.]`

## 16. Validation Status
`[NOT TESTED | INTERNAL TESTING | TECHNICAL REVIEW REQUIRED | VALIDATION FAILED | INDEPENDENTLY VERIFIED]`

*(Note: `INDEPENDENTLY VERIFIED` must never be assigned based only on automated tests or developer self-review.)*

## 17. Reviewer Information & Review Date
- **Assigned Technical Reviewer:** `[Name or "Pending assignment"]`
- **Independent Review Date:** `[YYYY-MM-DD or null if not yet independently reviewed]`
- **QA Test Suite Path:** `[e.g., tests/calculation-qa/pilots/ohms-law.test.mjs]`
