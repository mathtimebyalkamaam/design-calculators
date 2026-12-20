# Calculation Specification: 4-20 mA Signal Scaling Calculator

## 1. Calculator Name & Public URL
- **Calculator Name:** 4-20 mA Signal Scaling Calculator
- **Public URL:** `/signal-scaling`
- **Source File:** `signal-scaling.html`

## 2. Engineering Discipline
Instrumentation

## 3. Calculation Objective
Convert an analog 4–20 mA current loop signal into the corresponding linear engineering process variable (PV) and percentage of span, with NAMUR NE 43 out-of-range fault flagging.

## 4. Mathematical Equations
$$\text{Span}_{\text{eng}} = \text{URV} - \text{LRV}$$
$$\text{Span}_{\text{mA}} = 20 - 4 = 16\text{ mA}$$
$$f = \frac{I_{\text{mA}} - 4}{16}, \quad \% = 100 \cdot f$$
$$PV = (f \cdot \text{Span}_{\text{eng}}) + \text{LRV}$$

## 5. Variable Definitions
| Symbol | Description | JS Variable / DOM ID | Units |
|---|---|---|---|
| $\text{LRV}$ | Lower Range Value (at 4 mA) | `lrv` | User PV unit |
| $\text{URV}$ | Upper Range Value (at 20 mA) | `urv` | User PV unit |
| $I_{\text{mA}}$ | Loop current input | `current-input-ma` | mA |
| $PV$ | Scaled engineering value | `lastInputs.scaledValue` / `#results-tbody` | User PV unit |

## 6. Input Values & Units
- `lrv`: numeric (any real number `< urv`)
- `urv`: numeric (`> lrv`)
- `current-input-ma`: numeric (mA)
- `process-variable`: string unit label (e.g., `°C`, `bar`, `GPM`)

## 7. Output Values & Units
- Scaled Engineering Value (`#results-tbody` row 4, formatted up to 3 decimals)
- Signal Percentage (`#results-tbody` row 5, formatted up to 2 decimals)

## 8. Physical Assumptions
- Linear 4–20 mA transmitter transfer function (not square-root DP flow extraction).

## 9. Applicable Operating Range
- Standard live-zero span: $4\text{ mA} \le I_{\text{mA}} \le 20\text{ mA}$; NAMUR NE 43 normal operating envelope: $3.8\text{ mA} \le I_{\text{mA}} \le 20.5\text{ mA}$.

## 10. Boundary Conditions
- $I_{\text{mA}} = 4\text{ mA} \implies PV = \text{LRV}$ ($0\%$).
- $I_{\text{mA}} = 20\text{ mA} \implies PV = \text{URV}$ ($100\%$).
- Negative LRV (e.g., $-50^\circ\text{C}$ to $+150^\circ\text{C}$).

## 11. Error & Validation Conditions
- Non-numeric inputs or `urv <= lrv` throw an error, display an error message, and hide `#results-section`.
- $I_{\text{mA}} < 3.8$ or $I_{\text{mA}} > 20.5$ triggers a NAMUR NE 43 warning while still computing the extrapolated value.

## 12. Rounding & Precision Policy
- `format(num, 3)` (`toFixed(3)` with trailing zeros stripped) for PV; `format(pct, 2)` for percentage.

## 13. Technical References
- **Reference:** ANSI/ISA-50.00.01 (4–20 mA DC analog signals); NAMUR NE 43 (Signal levels for failure information)
- **Edition:** Unverified — verify against current licensed publication
- **Application:** Linear analog current-loop scaling and NAMUR NE 43 fault threshold check
- **Reference verified on:** Pending publisher catalogue verification
- **Official publisher:** https://www.isa.org/standards-and-publications/isa-standards

## 14. Independent Verification Method
First-principles linear interpolation $PV = \text{LRV} + \frac{I - 4}{16}(\text{URV} - \text{LRV})$.

## 15. Known Limitations
- Assumes strictly increasing range (`URV > LRV`); reverse-acting ranges (`URV < LRV`) are blocked by validation.

## 16. Validation Status
`INTERNAL TESTING`

## 17. Reviewer Information & Review Date
- **Assigned Technical Reviewer:** Pending assignment
- **Independent Review Date:** `null`
- **QA Test Suite Path:** `tests/calculation-qa/pilots/signal-scaling.test.mjs`
