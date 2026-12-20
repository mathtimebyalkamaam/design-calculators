# Calculation Specification: Ohm's Law & Power Calculator

## 1. Calculator Name & Public URL
- **Calculator Name:** Ohm's Law & Power Calculator
- **Public URL:** `/ohms-law`
- **Source File:** `ohms-law.html`

## 2. Engineering Discipline
Electrical

## 3. Calculation Objective
Compute unknown DC circuit quantities (Voltage $V$, Current $I$, Resistance $R$, Power $P$), unloaded resistive voltage-divider output ($V_{out}$, resistor power $P_1, P_2$), and LED series current-limiting resistor ($R_{led}$) for preliminary electronics and electrical sizing.

## 4. Mathematical Equations
- **Basic Ohm's Law:** $V = I \cdot R$, $I = V / R$, $R = V / I$, $P = V \cdot I = I^2 R = V^2 / R$
- **Voltage Divider:** $V_{out} = V_{in} \cdot \frac{R_2}{R_1 + R_2}$, $I = \frac{V_{in}}{R_1 + R_2}$, $P_1 = I^2 R_1$, $P_2 = I^2 R_2$
- **LED Series Resistor:** $I_{led} = I_{mA} / 1000$, $R_{req} = \frac{V_s - V_f}{I_{led}}$, $P_{res} = I_{led}^2 R_{req}$

## 5. Variable Definitions
| Symbol | Description | JS Variable / DOM ID | Units |
|---|---|---|---|
| $V, V_{in}, V_s, V_f$ | Voltage / Source / Forward voltage | `basic-v`, `div-vin`, `led-vs`, `led-vf` | V |
| $I, I_{mA}$ | Circuit / LED current | `basic-i`, `led-if` | A (basic), mA (LED) |
| $R, R_1, R_2$ | Resistance | `basic-r`, `div-r1`, `div-r2` | $\Omega$ |
| $P$ | Power dissipation | `res-p` / `lastResult.P` | W |

## 6. Input Values & Units
- Basic: `basic-target` (`V`, `I`, `R`, `P`), `basic-v` (V), `basic-i` (A), `basic-r` ($\Omega$)
- Divider: `div-vin` (V), `div-r1` ($\Omega$), `div-r2` ($\Omega$)
- LED: `led-vs` (V), `led-vf` (V), `led-if` (mA)

## 7. Output Values & Units
- `#res-main`: Primary solved quantity (`V`, `A`, `Ω`, or `W`)
- `#res-p`: Power dissipation (`W`)
- `#res-std`: Nearest E24 standard resistor (`Ω`)

## 8. Physical Assumptions
- Linear, time-invariant, purely resistive DC circuits (no reactance or temperature-coefficient drift).
- Unloaded voltage divider (infinite load impedance).

## 9. Applicable Operating Range
- Finite real numbers; $R > 0$ when solving for $I$, $I \ne 0$ when solving for $R$, $I_{mA} > 0$ and $V_s \ge V_f$ for LED mode.

## 10. Boundary Conditions
- Zero voltage ($V = 0 \implies P = 0$, $I = 0$ for $R > 0$).
- Zero series resistance ($R_1 + R_2 = 0$) returns early without rendering.

## 11. Error & Validation Conditions
- `NaN` or `Infinity` (e.g., division by zero $R = 0$ when solving for $I$) causes `calcBasic()` to return early without updating `#main-result`.
- $V_s < V_f$ in LED mode triggers `alert(...)` and aborts calculation.

## 12. Rounding & Precision Policy
- `#res-main` and `#res-p` formatted to `toFixed(2)`; intermediate `I` in breakdown formatted to `toFixed(3)`; `lastResult` retains full IEEE-754 double precision.

## 13. Technical References
- **Reference:** Basic DC Circuit Theory (Ohm's Law & Joule's Law); EIA E24 Preferred Resistor Series
- **Edition:** Fundamental physics / standard E24 decade values
- **Application:** Preliminary DC circuit sizing and resistor power estimation
- **Reference verified on:** 2026-12-20 (first-principles physics)
- **Official publisher:** N/A (fundamental physical law)

## 14. Independent Verification Method
First-principles analytical hand calculation of $V = IR$, $P = VI$, divider ratio $R_2/(R_1+R_2)$, and $(V_s - V_f)/I_{led}$.

## 15. Known Limitations
- `calcBasic()` silently returns on division by zero ($R = 0$ or $I = 0$) without displaying an inline error banner to the user.

## 16. Validation Status
`INTERNAL TESTING`

## 17. Reviewer Information & Review Date
- **Assigned Technical Reviewer:** Pending assignment
- **Independent Review Date:** `null`
- **QA Test Suite Path:** `tests/calculation-qa/pilots/ohms-law.test.mjs`
