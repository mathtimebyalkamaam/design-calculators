# Pilot Test Execution Report — Phase 2A

**Execution Date:** 2026-12-20  
**Command:** `node --test tests/calculation-qa/pilots/ohms-law.test.mjs tests/calculation-qa/pilots/signal-scaling.test.mjs tests/calculation-qa/pilots/reynolds-number.test.mjs`  
**Total Suites:** 3 | **Total Tests:** 16 | **Passed:** 16 | **Failed:** 0

---

## 1. Pilot 1 (Electrical): Ohm's Law & Power Calculator (`ohms-law.html`)
- **Selection Reason:** Fundamental DC circuit physics ($V = IR$, $P = VI$, voltage divider, LED series resistor), self-contained inline math engine, zero external lookup dependencies.
- **Validation Status:** `INTERNAL TESTING` (passes automated JSDOM suite; pending independent human engineering review).
- **Results (6/6 Passed):**
  1. Solve Voltage (`I = 2.5 A`, `R = 12 Ω` -> `V = 30.00 V`, `P = 75.00 W`, E24 `12 Ω`): **PASS**
  2. Solve Current (`V = 230 V`, `R = 46 Ω` -> `I = 5.00 A`, `P = 1150.00 W`): **PASS**
  3. Voltage Divider (`Vin = 24 V`, `R1 = 3000 Ω`, `R2 = 1000 Ω` -> `Vout = 6.00 V`, `P_total ≈ 0.14 W`): **PASS**
  4. LED Series Resistor (`mA -> A` unit conversion: `Vs = 12 V`, `Vf = 2 V`, `If = 20 mA` -> `R = 500.00 Ω`, `P = 0.20 W`): **PASS**
  5. Zero-Voltage Boundary (`V = 0 V`, `R = 100 Ω` -> `I = 0.00 A`, `P = 0.00 W`): **PASS**
  6. Division-by-Zero Guard (`V = 12 V`, `R = 0 Ω` -> aborts safely without rendering `Infinity`): **PASS**

---

## 2. Pilot 2 (Instrumentation): 4-20 mA Signal Scaling Calculator (`signal-scaling.html`)
- **Selection Reason:** Standard industrial analog scaling equation with explicit NAMUR NE 43 boundary checks and clean input validation (`urv <= lrv`).
- **Validation Status:** `INTERNAL TESTING` (passes automated JSDOM suite; pending independent human engineering review).
- **Results (5/5 Passed):**
  1. Mid-Scale (`LRV = 0`, `URV = 100 bar`, `12 mA` -> `50 bar`, `50%`): **PASS**
  2. Negative LRV (`LRV = -50 °C`, `URV = 150 °C`, `8 mA` -> `0 °C`, `25%`): **PASS**
  3. Live Zero & Full Scale Boundaries (`4 mA -> LRV 0%`, `20 mA -> URV 100%`): **PASS**
  4. Fractional Precision (`LRV = 0`, `URV = 300 GPM`, `10 mA` -> `112.5 GPM`, `37.5%`): **PASS**
  5. Invalid Range (`URV <= LRV` hides results section): **PASS**

---

## 3. Pilot 3 (Mechanical): Reynolds Number Calculator (`reynolds-number.html`)
- **Selection Reason:** Classic fluid-mechanics dimensionless calculation ($Re = \rho V D_h / \mu$) with SI/Imperial unit conversions, laminar/transitional/turbulent boundaries, and Hagen-Poiseuille / Colebrook-White friction factor.
- **Validation Status:** `INTERNAL TESTING` (passes automated JSDOM suite; pending independent human engineering review).
- **Results (5/5 Passed):**
  1. Turbulent Circular Pipe SI (`ρ = 1000`, `μ = 0.001`, `D = 100 mm`, `V = 2 m/s` -> `Re = 200,000`, `Turbulent`): **PASS**
  2. Laminar Flow & Friction Factor (`ρ = 900`, `μ = 0.1`, `D = 50 mm`, `V = 1 m/s` -> `Re = 450`, `f = 64/450 = 0.14222`, `Laminar`): **PASS**
  3. Transitional Boundary (`Re = 3,000` -> `Transitional`): **PASS**
  4. Imperial Volumetric Conversion (`D = 4 in`, `Q = 100 GPM`, `ρ = 62.4 lb/ft³`, `μ = 2.09e-5 lb·s/ft²` -> `V ≈ 2.553 ft/s`, `Re ≈ 78,972`, `Turbulent`): **PASS**
  5. Zero-Flow Invalid Input (`flow-value = 0` aborts without populating table): **PASS**
