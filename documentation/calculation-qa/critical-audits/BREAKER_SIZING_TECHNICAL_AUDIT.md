# Technical Audit Report: Breaker Sizing Calculator (`breaker-sizing.html`)

**Audit Date:** 2026-12-20  
**Calculator:** Breaker Sizing Calculator  
**Public URL:** `/breaker-sizing`  
**Source File:** [`breaker-sizing.html`](../../../breaker-sizing.html)  
**Audit Mode:** Read-Only (Phase 2B — no formulas, UI, or standards references modified)  
**Validation Status:** **`VALIDATION FAILED`** *(due to P0 missing zero/negative input guards allowing `Infinity` fault currents/FLA, P0 infinite-bus primary fault-capacity misrepresentation, and P1 unused derating/dead-code issues)*

---

## 1. Executive Summary
`breaker-sizing.html` implements three independent overcurrent protection modules in one page:
1. **Motor Breaker Sizing** (`calculateMotorBreaker`)
2. **PCC / MCC Incomer Breaker Sizing** (`calculatePCCMCCBreaker`)
3. **Transformer Primary & Secondary Breaker Sizing** (`calculateTransformerBreaker`)

Core steady-state current equations ($I_{\text{FLA}}$, $I_{\text{design}}$, $I_{\text{sc,sec}}$) match first-principles electrical calculations on valid default inputs. However, the audit identified **P0/P1 safety and mathematical defects**:
- **P0 — Missing Positive/Range Validation:** All three modules only check `isNaN(...)`; zero or negative inputs (`V = 0`, `Z = 0%`, `PF = 0`, `efficiency = 0`, `diversity = 0`, negative power) are accepted and propagate `Infinity` or `NaN` into breaker frame sizes and interrupting capacities.
- **P0 — Transformer Primary Interrupting Capacity (`Icu`) Misrepresentation (`L2266`, `L2275`, `L2338`):** Computes `primaryFaultCurrent` as the reflected secondary through-fault ($I_{\text{FLA,pri}} / Z_{\text{pu}}$ assuming an infinite primary bus) and displays it as `Primary Minimum Breaking Capacity`, whereas a primary breaker's required $I_{cu}$ depends on the **upstream MV utility/switchgear short-circuit capacity**, which can be much larger.
- **P1 — Unused Cable Derating Factor (`L1958`):** `calculateMotorBreaker` computes `totalDeratingFactor = temp * bundle * install` and displays it in Step 3, but never divides `minRequiredCableAmpacity` (`motorFLA * 1.25`) by `totalDeratingFactor` or checks the selected cable size against derated ampacity.
- **P1 — Silent Frame Clamping (`6000 A` max) & Dead `MCB` Branch (`L2147–L2149`):** Oversized loads silently clamp to `6000 A`, and `calculatePCCMCCBreaker` contains a dead `mcb` branch (`125 A` cap) unreachable from `<select id="pcc-mcc-breaker-type">`.

---

## 2. Existing Calculation Methodology
1. **Motor (`L1903–L2090`):** Converts `hp` (`* 0.7457`) to `kW`, computes 3-phase/1-phase `motorFLA`, estimates starting current (`6×` squirrel-cage, `3.5×` synchronous, `2.5×` other; reduced by `1.0` DOL, `0.58` star-delta, `0.40` soft-starter/VFD), computes voltage drop from embedded R/X table, selects standard breaker frame `>= motorFLA * selectFactor` (`1.25` MCB, `1.50` MCCB, `1.60` ACB), and checks 100 ms adiabatic cable limit ($k = 115$ Cu / $76$ Al).
2. **PCC/MCC (`L2091–L2236`):** Converts `kW` to `kVA` via `/ PF`, applies `(S * demand) / diversity * (1 + expansion)`, computes `designCurrent`, applies `1.25` continuous factor and ambient derating above `40°C` (`1%` per °C), and selects standard frame.
3. **Transformer (`L2237–L2354`):** Computes primary & secondary `FLA`, sizes breakers at `1.25 × FLA`, computes `I_sc_sec = I_FLA_sec / Z_pu` and reflected `I_sc_pri`, and estimates `12× FLA_pri` magnetizing inrush.

---

## 3. Formula Inventory

| Module | Quantity | Implemented JS Expression | Location |
|---|---|---|---|
| Motor | `motorFLA` (3-ph) | `(motorPowerKW * 1000) / (Math.sqrt(3) * V * PF * eff)` | `breaker-sizing.html:L1938` |
| Motor | `voltageDrop` (3-ph) | `(Math.sqrt(3) * L * FLA * (R*cos + X*sin)) / 1000` | `breaker-sizing.html:L1983` |
| Motor | `calculatedMinConductorArea` | `(Isc * 1000 * Math.sqrt(0.1)) / k` | `breaker-sizing.html:L2010` |
| PCC/MCC | `diversifiedLoadKVA` | `(totalConnectedLoadKVA * demand) / diversity` | `breaker-sizing.html:L2120` |
| PCC/MCC | `requiredContinuousCurrent` | `designCurrent * 1.25` | `breaker-sizing.html:L2135` |
| Transformer | `secondaryFaultCurrent` | `secondaryFLA / transformerImpedance` | `breaker-sizing.html:L2263` |
| Transformer | `primaryInrushCurrent` | `primaryFLA * 12.0` | `breaker-sizing.html:L2269` |

---

## 4. Input / Output Inventory
- **Motor:** `motor-power-unit` (`kw`/`hp`), `motor-power` (`37`), `motor-type`, `motor-starting-method`, `voltage-type`, `system-voltage` (`400 V`), `power-factor` (`0.8`), `efficiency` (`90%`), cable inputs (`cable-type`, `installation-method`, `ambient-temp`, `number-of-conductors`, `cable-length`, `conductor-material`, `conductor-size-selection`), `overload-protection-factor` (`125%`), `breaker-type`, `short-circuit-current` (`20 kA`), `device-coordination`.
- **PCC/MCC:** `pcc-mcc-load-unit`, `pcc-mcc-total-load` (`500`), `pcc-mcc-demand-factor` (`70%`), `pcc-mcc-diversity-factor` (`120%`), `pcc-mcc-future-expansion` (`20%`), `pcc-mcc-voltage` (`400 V`), `pcc-mcc-voltage-type`, `pcc-mcc-power-factor` (`0.85`), `pcc-mcc-breaker-type`, `pcc-mcc-short-circuit-current` (`50 kA`).
- **Transformer:** `transformer-kVA` (`1000`), `transformer-primary-voltage` (`11000 V`), `transformer-secondary-voltage` (`400 V`), `transformer-impedance` (`5%`), `transformer-connection-type`, `transformer-breaker-type`.

---

## 5. Mathematical Verification
1. **Motor Default (`37 kW, 400 V, 3-ph, PF=0.8, eff=90%`):** Hand calculation $I_{\text{FLA}} = 37000 / (\sqrt{3} \times 400 \times 0.8 \times 0.9) = 74.17\text{ A}$, $I_{\text{start}} = 445.04\text{ A}$, MCCB frame $\ge 111.26\text{ A} \implies 125\text{ A}$ — **exact match**.
2. **PCC/MCC Default (`500 kVA, 70% demand, 120% diversity, 20% growth, 400 V`):** $S_{\text{design}} = 350\text{ kVA}$, $I_{\text{design}} = 505.18\text{ A}$, $I_{\text{cont}} = 631.48\text{ A} \implies 700\text{ A}$ ACB — **exact match**.
3. **Transformer Default (`1000 kVA, 11 kV/400 V, Z=5%`):** $I_{\text{pri}} = 52.49\text{ A} \implies 70\text{ A}$, $I_{\text{sec}} = 1443.38\text{ A} \implies 2000\text{ A}$, $I_{\text{sc,sec}} = 28.87\text{ kA}$ — **exact match**.
4. **P0 — Zero/Negative Validation Failure:** `system-voltage = 0` produces `Infinity A` FLA; `transformer-impedance = 0` produces `Infinity kA` fault current.
5. **P1 — Step 4 LaTeX in PCC/MCC (`L2169`):** Hardcodes `1.732 * V` even when `single-phase` is selected.
6. **P1 — Unused Inputs:** `transformerConnectionType` and `transformerBreakerType` have no effect on transformer sizing; `totalDeratingFactor` has no effect on motor cable ampacity check.

---

## 6. Unit Verification
- `hp -> kW` (`* 0.7457`, mechanical horsepower `745.7 W`) is consistent.
- `efficiency / 100`, `demand / 100`, `diversity / 100`, `expansion / 100`, `Z / 100` correctly convert percentages.
- Voltage drop `R, X` table values are in `Ω/km`, divided by `1000` for `cableLength` in `m`.

---

## 7. Test Cases & 8. Actual Results
Test suite: [`tests/calculation-qa/critical/breaker-sizing.test.mjs`](../../../tests/calculation-qa/critical/breaker-sizing.test.mjs) (`node --test`: **6 passed, 0 failed**).

| Case | Result | Verification |
|---|---|---|
| Motor Default (`37 kW, 400 V`) | `FLA = 74.17 A`, `Start = 445.04 A`, `125 A` | **PASS** |
| PCC/MCC Default (`500 kVA, 400 V`) | `I_design = 505.18 A`, `700 A` ACB | **PASS** |
| Transformer Default (`1000 kVA, 11kV/400V, 5%`) | `I_pri = 52.49 A`, `I_sec = 1443.38 A`, `28.87 kA` | **PASS** |
| Transformer `Z = 0%` | Produces `Infinity kA` fault current | **Confirmed P0** |
| Motor `V = 0 V` | Produces `Infinity A` FLA | **Confirmed P0** |
| Empty Motor Power (`NaN`) | Aborts cleanly | **PASS** |

---

## 9. Expected Results & Independent Derivation
All 3 default cases match independent first-principles 3-phase power equations ($P = \sqrt{3} V I \cos\phi \cdot \eta$ and $S = \sqrt{3} V I$).

---

## 10. Engineering Limitations
- Assumes infinite upstream bus for transformer secondary fault current and omits upstream MV fault MVA input for primary `Icu`.
- Motor adiabatic clearing time is hardcoded at `0.1 s` (`100 ms`) regardless of actual upstream breaker trip curve.
- `standardBreakerSizes` caps at `6000 A` without an overflow error.

---

## 11. Standards-Reference Findings & 12. Copyright / Licensing Concerns
- `data/standards-register.json` lists `NEC 430.32` as `publicationStatus: "Unverified"` and `permissionStatus: "LEGAL REVIEW REQUIRED"` (3 HTML tables in `breaker-sizing.html`).
- Page text also cites `NEC 430.52`, `NEC 215.3`, `NEC 450.3`, `IEC 60364-5-52 Table B.52.20`, `IEC 60947-2`, and `IEC 60076` — all require bibliographic verification.

---

## 13. Safety Risks
- **P0:** Zero/negative inputs yield `Infinity`/`NaN` instead of blocking calculation.
- **P0:** Labeling reflected secondary through-fault as `"Primary Minimum Breaking Capacity"` can dangerously under-specify a primary MV breaker's `Icu`.
- **P1:** Ignoring `totalDeratingFactor` in motor cable ampacity can under-size cables in high-ambient or bundled installations.

---

## 14. Exact Source-Code Locations
- `calculateMotorBreaker`: `breaker-sizing.html:L1903–L2090`
- `calculatePCCMCCBreaker`: `breaker-sizing.html:L2091–L2236`
- `calculateTransformerBreaker`: `breaker-sizing.html:L2237–L2354`
- Display helpers: `breaker-sizing.html:L2355–L2437`

---

## 15. Proposed Corrections (Do Not Implement Yet)
1. **P0:** Add strict `> 0` validation (and `0 < PF <= 1`, `0 < eff <= 1`) across all three modules.
2. **P0:** Add an explicit **Primary Source Fault Level (MVA / kA)** input for transformer primary `Icu` (or clearly state that reflected current is through-fault only, not upstream MV `Icu`).
3. **P1:** Apply `totalDeratingFactor` to motor cable ampacity verification, fix single-phase LaTeX in PCC/MCC Step 4, and add overflow warnings above `6000 A`.
4. **P2:** Remove dead `mcb` branch in PCC/MCC and wire `transformerConnectionType` / `transformerBreakerType` or remove unused controls.

---

## 16. Required Specialist Reviews
- **Licensed Electrical Engineer (PE):** Review NEC 430.52 / IEC 60947-2 motor/transformer sizing factors and primary `Icu` specification.
- **Legal / IP Review:** Verify originality of the 3 HTML tables and `cableData` R/X values.

---

## 17. Recommended Implementation Priority
1. **P0:** Zero/negative/range input guards + transformer primary `Icu` clarification/input.
2. **P1:** Apply motor cable derating factor + fix single-phase LaTeX + `> 6000 A` warning.
3. **P2:** Dead-branch cleanup and bibliographic register verification.
