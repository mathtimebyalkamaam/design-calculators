# P0 Interim Safety Recommendations — Critical Calculators

**Date:** 2026-12-20  
**Status:** **FAST-TRACK BATCH 1 CONTAINMENT IMPLEMENTED ON BRANCH** *(Pending user review/approval before any production deployment.)*

---

## Summary of Interim Risk & Recommended Controls

| Calculator | P0 Defect IDs | Production-Facing Risk | Recommended Interim Action (Until Phase 2C+ Fix) |
|---|---|---|---|
| **Arc Flash** (`/arcflash`) | `ARC-P0-001`, `ARC-P0-002`, `ARC-P0-003` | **CRITICAL:** Presents simplified heuristic equations (`TODO` comments in code) as IEEE 1584-2018; ignores `Enclosure`; has `3.33×` discontinuity at `0.6 kV`; reports `AFB = 0 mm` for `E_ref <= 1.2`. | **Temporarily disable calculation output OR display a prominent blocking/preliminary educational banner** explicitly stating that IEEE 1584-2018 polynomial equations are **not** implemented and outputs must **not** be used for PPE selection or Arc Flash Boundary determination. |
| **SIL Verification** (`/sil`) | `SIL-P0-001`, `SIL-P0-002`, `SIL-P0-003` | **CRITICAL:** Redundant `1oo2`/`2oo3`/`2oo4` voting penalizes `DD` failures (`3×` worse than `1oo1`); `SFF=100%, DC=100%` yields near-zero `PFDavg`; `PTC < 100%` `T_eff_sq` is distorted; dashboard says `"SIF Design Compliant"`. | **Mark as Preliminary / Non-Operational Educational Use Only** with a prominent warning banner; restrict/remove `"SIF Design Compliant"` and OSHA PSM legal-mandate claims until CFSE-reviewed fixes are implemented. |
| **Orifice Flow** (`/orifice-flow`) | `ORI-P0-001`, `ORI-P0-002` | **HIGH:** Gas mode underpredicts flow by **~29%–33%** at normal $\Delta P / P_1$ due to broken $Y$ formula; negative `dP` outputs `NaN`. | **Disable or gate Gas mode with a prominent warning** until `ORI-P0-001` is fixed; add `dP > 0` and `0 < Cd <= 1` input-validity gate (and fix `BPD` 100× factor). |
| **Breaker Sizing** (`/breaker-sizing`) | `BRK-P0-001`, `BRK-P0-002` | **HIGH:** `V=0` / `Z=0%` produces `Infinity`; Transformer primary `Icu` shows reflected secondary through-fault assuming infinite bus (can under-specify MV primary breaker). | **Add strict `> 0` input-validity gates** and a **prominent warning on Transformer Primary Breaking Capacity** clarifying that upstream MV utility fault MVA is not included. |
| **PRV Sizing** (`/pressurereliefvalve`) | `PRV-P0-001` *(+ `PRV-P1-001`)* | **HIGH:** `Kd/Kb/Kc = 0` produces `Infinity in²`; Steam mode assumes choked flow even when `P2/P1 > 0.55` (undersizing subcritical steam PRVs). | **Add `0 < Kd, Kb, Kc <= 1` input-validity gates** and a **subcritical steam warning/gate** when `P2 / P1 > 0.55`. |
| **Steam Flow** (`/steamflow`) | `STM-P0-001` | **MEDIUM-HIGH:** Wet-steam quality `x` is unchecked (`x > 1` accepted, negative `x` can produce `NaN`); `dP >= P1` outputs `NaN`. | **Add `0 <= x <= 1` and `dP < P1` input-validity gates** and clarify polar virial EOS vs. IAPWS-IF97 in the UI. |
| **Battery Sizing** (`/battery-sizing`) | *(P1 only: `BAT-P1-001`–`004`)* | **MEDIUM:** `Est. Actual Backup Time` omits `DoD` (`~2×` overstated at `50% DoD`); Ni-Cd ignores `Final High Load`. | **Display a preliminary-estimation notice** noting that manufacturer discharge curves are required and `Est. Actual Backup Time` / Ni-Cd `i3` are under review. |

---

## Approval Request
Please confirm whether you approve:
1. Proceeding to **Phase 2C** remediation following [`CRITICAL_CALCULATORS_IMPLEMENTATION_SEQUENCE.md`](CRITICAL_CALCULATORS_IMPLEMENTATION_SEQUENCE.md) (one safety-critical calculator at a time), and/or
2. Applying the **Interim P0 Safety Warnings / Restrictions** above first while full specialist/licensed models are prepared.
