# Calculation Specification: Reynolds Number & Flow Regime Calculator

## 1. Calculator Name & Public URL
- **Calculator Name:** Reynolds Number & Flow Regime Calculator
- **Public URL:** `/reynolds-number`
- **Source File:** `reynolds-number.html`

## 2. Engineering Discipline
Mechanical

## 3. Calculation Objective
Compute the dimensionless Reynolds number ($Re$), hydraulic diameter ($D_h$), mean velocity ($V$), Darcy friction factor ($f$), pressure drop per unit length ($\Delta P / L$), and flow regime classification (`Laminar`, `Transitional`, `Turbulent`) for circular pipes, rectangular ducts, and concentric annuli in Metric (SI) or Imperial units.

## 4. Mathematical Equations
- **Hydraulic Diameter:** Circular $D_h = D$; Rectangular $D_h = \frac{2WH}{W+H}$; Annulus $D_h = D_o - D_i$
- **Reynolds Number:** $Re = \frac{\rho \cdot V \cdot D_h}{\mu}$
- **Friction Factor:**
  - Laminar ($Re < 2000$): $f = 64 / Re$
  - Turbulent ($Re > 4000$): Colebrook-White $\frac{1}{\sqrt{f}} = -2 \log_{10}\!\left(\frac{\varepsilon/D_h}{3.7} + \frac{2.51}{Re\sqrt{f}}\right)$ (Haaland seed + 3 Newton-Raphson iterations)
  - Transitional ($2000 \le Re \le 4000$): linear interpolation between $f_{\text{lam}}(2000)$ and $f_{\text{turb}}(4000)$
- **Darcy-Weisbach Pressure Gradient:** $\frac{\Delta P}{L} = f \cdot \frac{\rho V^2}{2 D_h}$

## 5. Variable Definitions
| Symbol | Description | JS Variable / DOM ID | Units |
|---|---|---|---|
| $\rho$ | Fluid density | `custom-density` / interpolated | $\text{kg/m}^3$ or $\text{lb/ft}^3$ |
| $\mu$ | Dynamic viscosity | `custom-viscosity` / interpolated | $\text{Pa}\cdot\text{s}$ or $\text{lb}\cdot\text{s/ft}^2$ |
| $D_h$ | Hydraulic diameter | `pipe-diameter`, `duct-width`/`height`, `annulus-outer`/`inner` | $\text{mm}$ or $\text{in}$ |
| $V$ | Mean stream velocity | `flow-value` | $\text{m/s}$, $\text{ft/s}$, $\text{m}^3/\text{h}$, $\text{GPM}$, $\text{kg/s}$, $\text{lb/h}$ |

## 6. Input Values & Units
- `unit-system`: `metric` | `imperial`
- `fluid-type`: `water`, `air`, `glycol`, `custom`, etc.
- `conduit-shape`: `circular`, `rectangular`, `annulus`
- `flow-input-type`: `velocity`, `volumetric`, `mass`

## 7. Output Values & Units
- `#result-table-body` rows: `Hydraulic Diameter (Dh)`, `Cross-Sectional Area (A)`, `Stream Speed (V)`, `Fluid Density (ρ)`, `Dynamic Viscosity (μ)`, `Reynolds Number (Re)`, `Relative Roughness (ε/Dh)`, `Darcy Friction Factor (f)`, `Pressure Drop Gradient (ΔP/L)`, `Flow Regime Verdict`.

## 8. Physical Assumptions
- Steady, incompressible, isothermal, fully developed single-phase Newtonian flow.

## 9. Applicable Operating Range
- Positive dimensions ($D > 0$, $W,H > 0$, $D_o > D_i > 0$), positive flow ($> 0$), positive custom $\rho, \mu$, non-negative roughness ($\varepsilon \ge 0$).

## 10. Boundary Conditions
- $Re < 2000 \implies \text{Laminar}$; $2000 \le Re \le 4000 \implies \text{Transitional}$; $Re > 4000 \implies \text{Turbulent}$.

## 11. Error & Validation Conditions
- Non-positive flow, diameter, custom density/viscosity, or $D_o \le D_i$ displays an error message via `displayMessage(...)` and aborts calculation.

## 12. Rounding & Precision Policy
- `Re` rounded to nearest integer (`Math.round`); `f` to 5 decimals; `Dh` to 1 decimal (`mm`) or 3 (`in`); `V` to 3 decimals.

## 13. Technical References
- **Reference:** Darcy-Weisbach & Colebrook-White equations; ISO 5167 / ASME B31.3 flow regime context
- **Edition:** Unverified — verify against current licensed publication
- **Application:** Preliminary pipe/duct flow regime and friction-loss gradient estimation
- **Reference verified on:** Pending publisher catalogue verification
- **Official publisher:** https://www.iso.org / https://www.asme.org/codes-standards

## 14. Independent Verification Method
First-principles analytical evaluation of $Re = \rho V D_h / \mu$, $f = 64/Re$ (laminar), and direct substitution into the Colebrook-White equation (turbulent).

## 15. Known Limitations
- Transitional friction factor uses linear interpolation between $Re = 2000$ and $Re = 4000$ (engineering approximation; transitional flow is physically unstable).

## 16. Validation Status
`INTERNAL TESTING`

## 17. Reviewer Information & Review Date
- **Assigned Technical Reviewer:** Pending assignment
- **Independent Review Date:** `null`
- **QA Test Suite Path:** `tests/calculation-qa/pilots/reynolds-number.test.mjs`
