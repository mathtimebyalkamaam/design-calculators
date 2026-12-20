# Technical Audit Report: Battery Sizing Calculator (`battery-sizing.html`)

**Audit Date:** 2026-12-20  
**Calculator:** Battery Sizing Calculator  
**Public URL:** `/battery-sizing`  
**Source File:** [`battery-sizing.html`](../../../battery-sizing.html)  
**Audit Mode:** Read-Only (Phase 2B — no formulas, UI, or standards references modified)  
**Validation Status:** **`TECHNICAL REVIEW REQUIRED`** *(automated checks pass on implemented math; P1 methodological/cross-check defects and unverified generic discharge/temperature tables require specialist review)*

---

## 1. Executive Summary
`battery-sizing.html` sizes stationary DC battery banks for **Lead-Acid**, **Gel**, **Lithium**, and **Nickel-Cadmium** chemistries using a multi-step load profile (Initial High Load, Normal Continuous Load, Final High Load), applying Depth-of-Discharge (`DoD`), Temperature (`Kt`), Aging (`1.25`), and Safety (`1.2`) factors, plus a secondary **IEEE 485 Watts/Cell** cross-check for Lead-Acid/Gel.

The core Amp-Hour accumulation (`F1 + F2 + F3`), unit conversions (`W`, `VA * PF`, `A * V`), and series/parallel bank sizing are algebraically consistent. However, the audit identified **significant P1/P2 defects**:
1. **P1 — `Est. Actual Backup Time` Omits `DoD` (`L2437`):** Reports `~316.5 minutes` for a `120-minute` (`2 hr`) design at `50% DoD`, overstating usable backup time by **~2×** relative to the `DoD` design constraint.
2. **P1 — `IEEE 485 Derived Ah` Inconsistency (`L2426–L2430`):** `wattsPerCellRequired = avgLoadWatts / numSeriesUnits` omits `efficiency`, `tempCorrectionFactor`, `agingFactor`, and `safetyFactor`, so `IEEE 485 Derived Ah` cannot be directly compared to `Final Calculated Battery Capacity`.
3. **P1 — Ni-Cd (`IEEE 1115`) Branch Ignores `Final High Load` & Hardcodes Fallback `K`-Factors (`L2361–L2374`):** `i3` is unused in Ni-Cd sizing, and `k1`/`kDiff`/`kTotal` fall back to fixed constants regardless of user duty-cycle duration.
4. **P1 — Unverified Embedded Tables & Nearest-Key Temperature Lookup (`L1817–L1836`, `L1929`):** `tempCorrectionFactors` uses nearest-key snapping instead of linear interpolation, and `wattsPerCellTable` is a generic 100 Ah VRLA table without manufacturer datasheet backing.

---

## 2. Existing Calculation Methodology
1. **Load Conversion (`L2300–L2307`):** Converts `W`, `VA` (`VA * PF`), and `A` (`A * V_sys`) into Watts for `initialHighLoad`, `normalLoadPower`, and `finalHighLoad`.
2. **Current & Amp-Hour Accumulation (`L2341–L2386`):**
   - Lead-Acid/Gel/Lithium: $I_k = (P_k / V_{\text{sys}}) / \eta$, $F_k = I_k \cdot t_k$, $Ah_{\text{basic}} = F_1 + F_2 + F_3$.
   - Ni-Cd: $S_1 = K_1 I_1$, $S_2 = K_{\text{total}} I_1 + K_{\text{diff}}(I_2 - I_1)$ (if $I_1 > I_2$, else $K_{\text{total}} \max(I_1, I_2)$), $Ah_{\text{basic}} = \max(S_1, S_2)$.
3. **Derating & Margin Factors (`L2389–L2392`):**
   - $Ah_{\text{DoD}} = Ah_{\text{basic}} / \text{DoD}$ (`DoD = 1.0` for Ni-Cd)
   - $Ah_{\text{temp}} = Ah_{\text{DoD}} / K_T$
   - $Ah_{\text{aging}} = Ah_{\text{temp}} \times F_{\text{aging}}$
   - $Ah_{\text{final}} = Ah_{\text{aging}} \times F_{\text{safety}}$
4. **Cell & String Sizing (`L2395–L2417`):**
   - Lead-Acid/Gel: $N_{\text{series}} = \lfloor V_{\min\text{\_dc}} / V_{\text{EODV}} \rfloor$
   - Lithium/Ni-Cd: $N_{\text{series}} = \text{Round}(V_{\text{sys}} / V_{\text{cell\_nom}})$
   - $Ah_{\text{unit}} = \text{findStandardSize}(Ah_{\text{final}})$, $N_{\text{parallel}} = \lceil Ah_{\text{final}} / Ah_{\text{unit}} \rceil$.

---

## 3. Formula Inventory

| Quantity | Implemented JS Expression | Location |
|---|---|---|
| Load Watts | `W -> v`, `VA -> v * pf`, `A -> v * V_sys` | `battery-sizing.html:L2300–L2307` |
| Segment Currents | `i_k = (P_k / systemVoltageValue) / efficiency` | `battery-sizing.html:L2346–L2348` |
| Basic Ah (IEEE 485) | `f1 + f2 + f3` where `f_k = i_k * t_k_hours` | `battery-sizing.html:L2376–L2380` |
| Final Sized Ah | `(basicAh / DoD / Kt) * agingFactor * safetyFactor` | `battery-sizing.html:L2389–L2392` |
| Series Cells (Lead-Acid/Gel) | `Math.floor(minDcVoltage / eodvPerCell)` | `battery-sizing.html:L2402` |
| Series Units (Li / Ni-Cd) | `Math.round(systemVoltageValue / nominalUnitVoltage)` | `battery-sizing.html:L2406` |
| Est. Actual Backup Time | `(actualAhProvided * tempCorrectionFactor) / (avgLoadAmps * agingFactor * safetyFactor)` | `battery-sizing.html:L2437` |

---

## 4. Input / Output Inventory

| Type | Label | DOM ID | Units | Default |
|---|---|---|---|---|
| Input | System Voltage | `system-voltage` / `custom-voltage` | V DC | `48` |
| Input | Total Backup Time | `backup-time` | hours | `2` |
| Input | Min DC Voltage / EODV | `min-dc-voltage`, `eodv-per-cell` | V, V/cell | `42`, `1.80` |
| Input | Loads (`initial`, `normal`, `final`) | `initial-high-load`, `normal-load-power`, `final-high-load` | W, VA, A | `1000`, `500`, `700` W |
| Input | Chemistry & DoD | `battery-type`, `depth-of-discharge` | %, custom | `lead-acid`, `50%` |
| Input | Temp, Efficiency, Aging, Safety | `temperature`, `efficiency`, `aging-factor`, `safety-factor` | °C, %, factor | `25`, `85`, `1.25`, `1.2` |
| Output | Final Capacity / Bank Config | `#result-table-body` | Ah, cells, strings | — |

---

## 5. Mathematical Verification
1. **Default 48V Lead-Acid Case:** Independent hand calculation yields `Basic Ah = 25.94 Ah`, `DoD Corrected = 51.88 Ah`, `Final Ah = 77.82 Ah`, `Selected Unit = 85 Ah`, `Series Cells = 23` — **exact match** with implemented JS.
2. **Unit Conversion (`VA`, `A` with `PF = 0.8`):** `1000 VA * 0.8 = 800 W`, `10 A * 48 V = 480 W`, `Avg Load = 493.33 W` — **exact match**.
3. **P1 — `Est. Actual Backup Time` Omits `DoD` (`L2437`):** Because `finalAhSized` divides by `DoD` (`0.5`), `actualAhProvided = 85 Ah` is sized for `50%` usable capacity (`42.5 Ah`). `L2437` omits `depthOfDischargeValueForCalc`, reporting `316.5 minutes` (`5.28 h`) instead of `~158 minutes` (`2.64 h`).
4. **P1 — `IEEE 485 Derived Ah` Omits Efficiency & Factors (`L2426–L2430`):** Uses raw `avgLoadWatts / numSeriesUnits` without `/ efficiency` or `* agingFactor * safetyFactor / tempCorrectionFactor`.
5. **P1 — Nearest-Key Temperature Lookup (`L1929`):** Snaps to nearest table key rather than interpolating (unlike `interpolateWattsPerCell`, which linearly interpolates).
6. **P2 — Dead Standard Branches (`L2282–L2289`, `L2329–L2335`):** Checks `standard === 'is1651'` and `'is15549'`, which are not present in `<select id="standard">` (`ieee450`, `iec60896`, `ieee1188`, `ieee485`).
7. **P2 — Individual Load Negativity:** Negative `finalHighLoadValue` or `initialHighLoadValue` is not rejected unless `avgLoadWatts <= 0`.

---

## 6. Unit Verification
- `initialHighLoadDurationMinutes / 60` correctly converts `min` to `h`.
- `efficiency / 100` and `depthOfDischargeValue / 100` correctly convert `%` to decimal.
- `A` load conversion (`value * systemVoltageValue`) assumes DC or unity-PF single-phase equivalent at nominal `V_sys`.

---

## 7. Test Cases & 8. Actual Results
Test suite: [`tests/calculation-qa/critical/battery-sizing.test.mjs`](../../../tests/calculation-qa/critical/battery-sizing.test.mjs) (`node --test`: **5 passed, 1 skipped `REVIEW REQUIRED`, 0 failed**).

| Case | Result | Verification |
|---|---|---|
| Normal Case (48V Lead-Acid Default) | `77.82 Ah -> 85 Ah`, `23 cells` | **PASS** (matches hand calculation) |
| Unit Conversion (`VA`, `A`, `PF=0.8`) | `Avg Load = 493.33 W` | **PASS** (matches hand calculation) |
| Invalid High-Load Duration (`70 > 60 min`) | Aborts cleanly | **PASS** |
| Invalid `aging-factor = 0.9` | Aborts cleanly | **PASS** |
| `Est. Actual Backup Time` DoD omission | Reports `316.5 min` at `50% DoD` | **Confirmed P1** |
| IEEE 485 / 1115 Manufacturer Benchmarks | `# SKIP` | **`REVIEW REQUIRED`** |

---

## 9. Expected Results & Independent Derivation
- Default case: $I_1 = 1000 / (48 \times 0.85) = 24.510\text{ A}$, $F_1 = 2.042\text{ Ah}$; $I_2 = 12.255\text{ A}$, $F_2 = 22.467\text{ Ah}$; $I_3 = 17.157\text{ A}$, $F_3 = 1.430\text{ Ah}$; $Ah_{\text{basic}} = 25.940\text{ Ah}$; $Ah_{\text{final}} = (25.940 / 0.5 / 1.0) \times 1.25 \times 1.2 = 77.819\text{ Ah}$.
- **IEEE 485 / 1115 Manufacturer Curves:** Marked **`REVIEW REQUIRED`** (requires manufacturer cell discharge curves and licensed IEEE 485/1115 verification).

---

## 10. Engineering Limitations
- Assumes constant-current / constant-power equivalence via `Ah` summation for Lead-Acid/Gel/Lithium rather than full IEEE 485 Section 5 duty-cycle step-by-step cell-rate (`Rt`/`Kt`) sizing.
- `wattsPerCellTable` is a single generic 100 Ah VRLA table; real battery selection must use the specific manufacturer's discharge curve.

---

## 11. Standards-Reference Findings & 12. Copyright / Licensing Concerns
- `data/standards-register.json` lists `IEEE 485` (`LEGAL REVIEW REQUIRED`), `ASHRAE G`, `IEC 60896`, `IEEE 1106`, `IEEE 1115`, `IEEE 1188`, `IEEE 1635`, `IEEE 450` as `publicationStatus: "Unverified"`.
- `wattsPerCellTable` and `tempCorrectionFactors` are hardcoded lookup tables requiring IP/source verification.

---

## 13. Safety Risks
- **P1 — Overstated Backup Time:** `Est. Actual Backup Time` omitting `DoD` can mislead an engineer into thinking a battery bank has `~2×` the safe runtime before hitting the `DoD` limit.
- **P1 — Ni-Cd Sizing Omission:** Ignoring `Final High Load` (`i3`) in Ni-Cd mode can undersize a Ni-Cd bank when a final peak load dominates.

---

## 14. Exact Source-Code Locations
- Lookup tables (`tempCorrectionFactors`, `wattsPerCellTable`): `battery-sizing.html:L1817–L1836`
- `findNearestTemperature`: `battery-sizing.html:L1929–L1932`
- `interpolateWattsPerCell`: `battery-sizing.html:L2007–L2025`
- `calculateBatteryCapacity`: `battery-sizing.html:L2212–L2585`

---

## 15. Proposed Corrections (Do Not Implement Yet)
1. **P1:** Include `depthOfDischargeValueForCalc` in `actualBackupTime` (`L2437`) so reported backup time reflects the allowed `DoD`.
2. **P1:** Account for `efficiency`, `tempCorrectionFactor`, `agingFactor`, and `safetyFactor` in `IEEE 485 Derived Ah` (`L2426–L2430`) or clearly label it as uncorrected net load Watts/cell.
3. **P1:** Include `finalHighLoad` (`i3`) in Ni-Cd (`IEEE 1115`) sizing and validate `K`-factor inputs against duty durations.
4. **P1:** Replace nearest-key `findNearestTemperature` with linear interpolation and verify/cite table sources.
5. **P2:** Add `< 0` validation on individual loads/durations and clean up dead `is1651`/`is15549` branches (or expose them if intended).

---

## 16. Required Specialist Reviews
- **Licensed Electrical Engineer (PE):** Review IEEE 485 duty-cycle methodology, IEEE 1115 Ni-Cd K-factor sizing, and `actualBackupTime` definition.
- **Legal / IP Review:** Verify originality/clearance of `wattsPerCellTable` and `tempCorrectionFactors`.

---

## 17. Recommended Implementation Priority
1. **P1:** Fix `actualBackupTime` DoD omission, `IEEE 485 Derived Ah` factor consistency, and Ni-Cd `i3` omission.
2. **P1:** Linear temperature interpolation + table source verification.
3. **P2:** Negative-input validation and dead-branch cleanup.
