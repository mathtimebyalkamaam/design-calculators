# Technical Audit Report: Arc Flash Calculator (`arcflash.html`)

**Audit Date:** 2026-12-20  
**Calculator:** Arc Flash Calculator  
**Public URL:** `/arcflash`  
**Source File:** [`arcflash.html`](../../../arcflash.html)  
**Audit Mode:** Read-Only (Phase 2B — no formulas, UI, or standards references modified)  
**Validation Status:** **`VALIDATION FAILED`** *(with **`TECHNICAL REVIEW REQUIRED`** for licensed IEEE 1584-2018 equations)*

---

## 1. Executive Summary
`arcflash.html` presents itself to users as an **IEEE 1584-2018** and **NFPA 70E** arc-flash and shock-boundary calculator, including a 10-step MathJax breakdown, PPE category assignment (`No PPE`, `CAT 1`–`CAT 4`, `DANGER >40`), and printable arc-flash warning label.

However, inspection of the actual JavaScript calculation engine (`calculateArcingCurrent` and `calculateIncidentEnergy`) reveals **P0 critical safety and mathematical defects**:
1. Both core functions contain explicit `// TODO: Replace this block with exact IEEE 1584-2018 copyrighted polynomial equations` comments and execute **simplified placeholder heuristics** instead of IEEE 1584-2018 equations.
2. The `Enclosure` input (`typical`, `shallow`, `large`) is accepted as a parameter but **completely unused**.
3. `calculateIncidentEnergy` has a **>3.3× step discontinuity** at `V = 0.600 kV`.
4. Arc Flash Boundary (`AFB_mm`) is forced to **`0 mm`** whenever `E_ref <= 1.2 cal/cm²`, instead of solving $457 \cdot (E_{ref}/1.2)^{1/CF}$.
5. Low-voltage arcing-current reduction (`I_arc_min` / 85% sensitivity check) is omitted, which can **underestimate** clearing time and incident energy on real protective devices.

---

## 2. Existing Calculation Methodology
The calculator runs client-side in an inline `<script>` (`L1688–L2144`) triggered by `#calculate-btn`:
1. Validates that `V`, `Ibf`, `T`, `G`, `D` are finite positive numbers; emits non-blocking console/banner warnings if outside IEEE 1584-2018 bounds (`0.208–15 kV`, `0.7–106 kA`, `6.35–254 mm`, `D >= 305 mm`, `T <= 2000 ms`).
2. Estimates arcing current `I_arc` via `calculateArcingCurrent()`.
3. Estimates reference incident energy `E_ref` at `457 mm` and distance exponent `CF`, then scales to working distance `D` via `calculateIncidentEnergy()`.
4. Computes Arc Flash Boundary (`AFB_mm`) at `1.2 cal/cm²` (if `E_ref > 1.2`, else `0`).
5. Computes shock boundaries via `calculateShockBoundaries(V)` and maps `E` to NFPA 70E PPE categories.

---

## 3. Formula Inventory (As Implemented)

| Quantity | Implemented JS Expression | Location |
|---|---|---|
| Arcing Current ($V < 0.3\text{ kV}$) | `I_arc = Ibf * 0.5` | `arcflash.html:L1794` |
| Arcing Current ($0.3 \le V < 0.6\text{ kV}$, `VCB`/`VCBB`) | `I_arc = Ibf * (0.7 + 0.15 * Math.log10(G / 10))` | `arcflash.html:L1792` |
| Arcing Current ($0.3 \le V < 0.6\text{ kV}$, `HCB`/`VOA`/`HOA`) | `I_arc = Ibf * 0.85` | `arcflash.html:L1793` |
| Arcing Current ($V \ge 0.6\text{ kV}$) | `I_arc = Ibf * 0.96` | `arcflash.html:L1797` |
| Reference Energy ($V < 0.6\text{ kV}$) | `E_ref = 5 * V * I_arc * (T_ms / 1000) * k_conf` (`k_conf = 1.3` for `HCB`, else `1.0`) | `arcflash.html:L1817` |
| Reference Energy ($V \ge 0.6\text{ kV}$) | `E_ref = 1.5 * V * I_arc * (T_ms / 1000) * k_conf` | `arcflash.html:L1820` |
| Incident Energy at Distance $D$ | `E = E_ref * Math.pow(457 / D, CF)` (`CF = 0.9` for `HCB`, else `1.5` LV / `1.0` MV) | `arcflash.html:L1824` |
| Arc Flash Boundary (`1.2 cal/cm²`) | `E_ref > 1.2 ? 457 * Math.pow(E_ref / 1.2, 1 / CF) : 0` | `arcflash.html:L1882–L1886` |
| Short-Circuit MVA (Step 2 display) | `Math.sqrt(3) * V * Ibf` | `arcflash.html:L1938` |

---

## 4. Input / Output Inventory

| Type | Label | DOM ID | Units | Default |
|---|---|---|---|---|
| Input | Bus Voltage ($V_{oc}$) | `sys-v` | kV | `0.48` |
| Input | Bolted Fault Current ($I_{bf}$) | `sys-ibf` | kA | `25` |
| Input | Arc Duration ($t$) | `sys-t` | ms | `100` |
| Input | Electrode Configuration | `eq-config` | `VCB`, `VCBB`, `HCB`, `VOA`, `HOA` | `VCB` |
| Input | Conductor Gap ($G$) | `eq-gap` | mm | `32` |
| Input | Working Distance ($D$) | `eq-dist` | mm | `457` |
| Input | Enclosure Size | `eq-box` | `typical`, `shallow`, `large` | `typical` |
| Output | Arcing Current | `res-iarc` | kA | — |
| Output | Incident Energy | `res-ie` | cal/cm² | — |
| Output | Arc Flash Boundary | `res-afb` | in (mm) | — |
| Output | PPE Category | `res-ppe` | Category / `DANGER (>40)` | — |

---

## 5. Mathematical Verification
1. **Dimensional Consistency of Placeholder Formulas:** `E_ref` multiplies `V (kV) * I_arc (kA) * (T_ms / 1000) (s)` = `MW·s = MJ`, multiplied by an empirical constant (`5` or `1.5`) to yield `cal/cm²`. This is a simplified heuristic, **not** the IEEE 1584-2018 empirical polynomial model.
2. **Discontinuity at `V = 0.6 kV` (P0):** At `V = 0.599 kV`, `E_ref` uses multiplier `5`; at `V = 0.600 kV`, multiplier drops to `1.5` (a `3.33×` drop in energy for a `0.001 kV` increase).
3. **Unused Parameters (P0):** `Enclosure` is passed to both functions and never read. `VOA` and `HOA` (open air) receive the same box energy scaling as `VCB` and ignore open-air enclosure absence.
4. **Incorrect `AFB_mm = 0` Branch (P0):** For `E_ref <= 1.2 cal/cm²`, `AFB_mm` is set to `0` instead of solving $457 \cdot (E_{ref}/1.2)^{1/CF} \in (0, 457]\text{ mm}$.
5. **Step 3 LaTeX Mismatch (P1):** Step 3 (`L1946`) always prints the `VCB/VCBB` formula when `V < 0.6`, even when `HCB`/`VOA`/`HOA` (`0.85 * Ibf`) or `V < 0.3` (`0.5 * Ibf`) was executed.
6. **Shock Boundaries (`L1749–L1776`) (P1):** Approximates imperial NFPA 70E distances in metric (`1000 mm` vs 42 in = `1067 mm`; `1500 mm` vs 60 in = `1524 mm`), omits Fixed vs. Movable conductor distinction, and assigns `3000 mm` / `1000 mm` to `V < 50 V` (e.g., `24 V`) via the `else` fallback.

---

## 6. Unit Verification
- `T_ms / 1000` correctly converts `ms` to `s`.
- `mm / 25.4` correctly converts `mm` to `in`.
- `V * 1000` correctly converts `kV` to `V` in `calculateShockBoundaries`.

---

## 7. Test Cases & 8. Actual Results (Phase 2A Harness)
Test suite: [`tests/calculation-qa/critical/arcflash.test.mjs`](../../../tests/calculation-qa/critical/arcflash.test.mjs) (`node --test`: **6 passed, 1 skipped `REVIEW REQUIRED`, 0 failed**).

| Case | Inputs | Actual Output | Audit Finding |
|---|---|---|---|
| Zero / Negative `V = 0` | `V=0, Ibf=25, T=100` | `#result-container` hidden | **PASS** (aborts safely) |
| Empty `Ibf` (`NaN`) | `Ibf=""` | `#result-container` hidden | **PASS** (aborts safely) |
| 480V MCC Default | `V=0.48, Ibf=25, T=100, VCB, G=32, D=457` | `I_arc=19.39 kA`, `E=4.65 cal/cm²`, `CAT 2` | Matches placeholder heuristic |
| Shallow vs. Large Enclosure | `eq-box="shallow"` vs `"large"` | Identical `E = 4.65 cal/cm²` | **Confirmed P0** (`Enclosure` unused) |
| Voltage Discontinuity | `0.599 kV` vs `0.600 kV` | `E(0.599) > 2.5 × E(0.600)` | **Confirmed P0** (>3× jump) |
| Low Energy `AFB` | `V=0.48, Ibf=5, T=50` | `AFB = 0.0 in (0 mm)` | **Confirmed P0** (`AFB = 0` bug) |
| IEEE 1584-2018 Benchmark | N/A | `# SKIP` | **`REVIEW REQUIRED`** (licensed model absent) |

---

## 9. Expected Results & Independent Derivation
- For the implemented placeholder heuristic at `V=0.48, Ibf=25, T=100, VCB, G=32, D=457`:
  $I_{arc} = 25 \times (0.7 + 0.15\log_{10}(3.2)) = 19.394\text{ kA}$; $E = 5 \times 0.48 \times 19.394 \times 0.1 = 4.655\text{ cal/cm}^2$.
- **IEEE 1584-2018 Independent Reference:** **Cannot be generated without licensed IEEE 1584-2018 polynomial coefficients** — marked **`REVIEW REQUIRED`**.

---

## 10. Engineering Limitations
- Does **not** implement IEEE 1584-2018 empirical equations, box-size correction factors, or open-air (`VOA`/`HOA`) models.
- Does **not** evaluate the reduced arcing-current (`I_arc_min`) scenario and its effect on protective-device clearing time `T`.
- Out-of-scope inputs (`V > 15 kV`, `D < 305 mm`, `T > 2000 ms`) warn but still compute and display extrapolated outputs.

---

## 11. Standards-Reference Findings & 12. Copyright / Licensing Concerns
- `data/standards-register.json` marks `IEEE 1584` (`2002, 2018 (Unverified)`), `NFPA 70E` (`2024 (Unverified)`), `ASTM D120`, and `ASTM F1506` as `publicationStatus: "Unverified"` and `permissionStatus: "LEGAL REVIEW REQUIRED"`.
- Page contains 6 HTML tables (`L744`, `L898`, `L1044`, `L1120`, `L1216`, `L1305`) flagged for IP/originality review.
- **Critical Licensing Constraint:** Implementing the exact IEEE 1584-2018 empirical coefficients requires verifying IEEE licensing/permission; do **not** copy IEEE 1584-2018 tables/equations without proper authorisation.

---

## 13. Safety Risks
- **P0 — Misleading PPE & Hazard Classification:** A user relying on `"While these calculations follow IEEE 1584-2018 standards"` may select under-rated PPE or an incorrect Arc Flash Boundary because the underlying engine uses unvalidated placeholder heuristics, ignores enclosure size, omits `I_arc_min` sensitivity, and reports `AFB = 0 mm` when `E_ref <= 1.2`.

---

## 14. Exact Source-Code Locations
- Form & Inputs: `arcflash.html:L655–L724`
- Disclaimer banner: `arcflash.html:L731–L735` (overwritten at `L1919–L1922`)
- `calculateShockBoundaries`: `arcflash.html:L1749–L1776`
- `calculateArcingCurrent`: `arcflash.html:L1781–L1801`
- `calculateIncidentEnergy`: `arcflash.html:L1804–L1826`
- Main calculation & validation handler: `arcflash.html:L1841–L2018`

---

## 15. Proposed Corrections (Do Not Implement Yet)
1. **P0 (Immediate):** Remove any UI claim that results follow IEEE 1584-2018 while placeholder logic is active, OR license and implement the full IEEE 1584-2018 model (including `Enclosure` factors, `I_arc_min` variation, and all 5 electrode configurations).
2. **P0:** Fix `AFB_mm` when `E_ref <= 1.2`: compute `457 * Math.pow(E_ref / 1.2, 1 / CF)` instead of `0`.
3. **P1:** Fix Step 3 LaTeX formula display to match the actual branch executed (`HCB`/`VOA`/`HOA` and `V < 0.3 kV`).
4. **P1:** Fix `calculateShockBoundaries` for `V < 50 V` (should not return `3000 mm`), align boundary distances, and distinguish Fixed vs. Movable conductors.
5. **P1:** Block or clearly gate results when `D < 305 mm` or `V > 15 kV` rather than extrapolating silently.

---

## 16. Required Specialist Reviews
- **Licensed Electrical Power Systems Engineer (PE):** Review any replacement arc-flash calculation model and `I_arc_min` protective-device coordination workflow.
- **Legal / Standards Licensing Counsel:** Confirm IEEE 1584-2018 and NFPA 70E licensing/permission requirements before embedding any standard equations or tables.

---

## 17. Recommended Implementation Priority
1. **P0:** Update UI/disclaimer honesty or obtain IEEE 1584-2018 licensing + fix `AFB_mm = 0` bug.
2. **P1:** Fix `calculateShockBoundaries` (`V < 50 V` fallback & boundary accuracy), Step 3 LaTeX mismatch, and out-of-range gating.
3. **P2:** Complete bibliographic verification in `data/standards-register.json` and review the 6 HTML tables.
