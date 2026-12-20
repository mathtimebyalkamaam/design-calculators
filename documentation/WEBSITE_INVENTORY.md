# Website Inventory — DesignCalculators.co.in

**Audit Date:** 2026-12-20 (Read-Only Technical Audit)
**Repository:** `https://github.com/mathtimebyalkamaam/design-calculators.git (fetch)` (Branch: `main`)

## 1. Architecture & Technology Stack
- **Stack:** Pure static HTML5, CSS3, and client-side ES6+ JavaScript (no SPA framework, no server-side runtime, no database).
- **Shared Stylesheets:**
  - `styles.css` (global layout, sticky/fixed header, mega-menu dropdowns, dark mode, `verification-card`, `article-crosslink-card`, quick-search modal, toast alerts, print styles).
  - `rtx-related.css` (self-contained "Level Up Your Engineering" 3-card companion section).
- **Shared Client Scripts:**
  - `main.js` (cookie consent + Consent Mode v2, dark-mode persistence, mobile menu, FAQ accordion, `TOOLS_DB` search + `Ctrl+K` quick search, non-blocking toast `alert()` override, universal `exportCalculationToCSV()`, `printCalculationReport()`, `copyShareableCalculationLink()` via `?dc_state=`).
  - `tools_db.js` (static catalog of tools for search).
- **Hosting & Deployment Config:**
  - `_headers` (Netlify/Cloudflare Pages security headers: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Cache-Control` policies).
  - `_redirects` (29 explicit 301 rules + `/*.html -> /:splat 301` clean URL rule).
  - `.github/workflows/generator-generic-ossf-slsa3-publish.yml`, `package.json` (dev/audit deps: `cheerio ^1.2.0`, `jsdom ^29.1.1`, `sharp ^0.35.2`).
  - SEO/Discovery configs: `sitemap.xml` (202 canonical URLs), `robots.txt`, `llms.txt`, `ads.txt`, `site.webmanifest`.
- **Third-Party Integrations (CDN):**
  - Google Analytics 4 (`G-23Y1V450SR`, 207 pages), Google AdSense (`ca-pub-5936527763614780`, 206 pages), MathJax v3 (170 pages), jsPDF 2.5.1 + autotable (138 pages), Chart.js 4.4.1 (99 pages), Font Awesome 6.4.0, Google Fonts (Inter, Montserrat), Mermaid (6 pages), html2canvas (13 pages), html2pdf (6 pages).
- **Directory Structure:** Root web files + `.github/`, `documentation/`, `js/` (`calculator-export.js`), `scratch/`, `scripts/` (75 maintenance/audit scripts), `seo-config/` (`inventory.json`), `tests/` (`prv-examples.js`).

## 2. Page Inventory Summary (207 Total HTML Files)
| Category | Count |
|---|---:|
| Site / Legal / Resource | 8 |
| Calculator | 168 |
| Technical Article / Guide | 22 |
| Redirect / Legacy Stub | 5 |
| Department Hub | 3 |
| Homepage | 1 |
| **Total** | **207** |

## 3. Complete Page Directory
| File | Category | Discipline | Public URL | In Sitemap | Title |
|---|---|---|---|---|---|
| `about.html` | Site / Legal / Resource | General | https://designcalculators.co.in/about | Yes | About Us \| Design Calculators |
| `adc-resolution.html` | Calculator | Instrumentation | https://designcalculators.co.in/adc-resolution | Yes | ADC Resolution Calculator (ENOB) \| Design Calculators |
| `air-flow-duct.html` | Calculator | Mechanical | https://designcalculators.co.in/air-flow-duct | Yes | Air Flow (CFM) & Duct Sizing Calculator \| Design Calculators |
| `aircompressorfad.html` | Calculator | Mechanical | https://designcalculators.co.in/aircompressorfad | Yes | Air Compressor FAD Converter (ISO 1217) \| Design Calculators |
| `allowable-stress-safety-factor.html` | Calculator | Mechanical | https://designcalculators.co.in/allowable-stress-safety-factor | Yes | Allowable Stress & Safety Factor Calc \| Design Calculators |
| `arcflash.html` | Calculator | Electrical | https://designcalculators.co.in/arcflash | Yes | Arc Flash Calculator - IEEE 1584-2018 \| Design Calculators |
| `article-arcflash.html` | Technical Article / Guide | Electrical | https://designcalculators.co.in/article-arcflash | Yes | Arc Flash Risk Assessment (IEEE 1584) \| Design Calculators |
| `article-asmepressure.html` | Technical Article / Guide | Mechanical | https://designcalculators.co.in/article-asmepressure | Yes | ASME Vessel Design: MAWP & Efficiency \| Design Calculators |
| `articlecontrolvalve.html` | Technical Article / Guide | Instrumentation | https://designcalculators.co.in/articlecontrolvalve | Yes | Control Valve Cavitation Analysis \| Design Calculators |
| `articlecontrolvalvesizing.html` | Technical Article / Guide | Instrumentation | https://designcalculators.co.in/articlecontrolvalvesizing | Yes | Control Valve Sizing Handbook \| Design Calculators |
| `articlegroundingdesign.html` | Redirect / Legacy Stub | Electrical | https://designcalculators.co.in/articlegroundingdesign | No (301) | Substation Grounding Grid Design \| Design Calculators |
| `articleharmonic.html` | Technical Article / Guide | Electrical | https://designcalculators.co.in/articleharmonic | Yes | Harmonic Distortion in Capacitors \| Design Calculators |
| `articleheatexchanger.html` | Technical Article / Guide | Mechanical | https://designcalculators.co.in/articleheatexchanger | Yes | Heat Exchanger Fouling & Sizing \| Design Calculators |
| `articlehvacduct.html` | Technical Article / Guide | Mechanical | https://designcalculators.co.in/articlehvacduct | Yes | HVAC Duct Design: Equal Friction \| Design Calculators |
| `articleiec60364.html` | Technical Article / Guide | Electrical | https://designcalculators.co.in/articleiec60364 | Yes | IEC 60364 Electrical Design Guide \| Design Calculators |
| `articlemotorstarting.html` | Technical Article / Guide | Electrical | https://designcalculators.co.in/articlemotorstarting | Yes | Motor Starting: DOL vs VFD vs Soft \| Design Calculators |
| `articleorificeplate.html` | Technical Article / Guide | Instrumentation | https://designcalculators.co.in/articleorificeplate | Yes | Orifice Plate Beta Ratio Guide \| Design Calculators |
| `articlepidtuning.html` | Technical Article / Guide | Instrumentation | https://designcalculators.co.in/articlepidtuning | Yes | PID Controller Tuning 101 \| Design Calculators |
| `articlepipingheadloss.html` | Technical Article / Guide | Mechanical | https://designcalculators.co.in/articlepipingheadloss | Yes | Piping Head Loss: Darcy-Weisbach \| Design Calculators |
| `articlepumpselection.html` | Technical Article / Guide | Mechanical | https://designcalculators.co.in/articlepumpselection | Yes | Centrifugal Pump Selection Guide \| Design Calculators |
| `articlepumpsizing.html` | Technical Article / Guide | Mechanical | https://designcalculators.co.in/articlepumpsizing | Yes | Pump Sizing & Cavitation Prevention \| Design Calculators |
| `articles.html` | Technical Article / Guide | Electrical | https://designcalculators.co.in/articles | Yes | Engineering Knowledge Hub & Guides \| Design Calculators |
| `articlesil.html` | Technical Article / Guide | Instrumentation | https://designcalculators.co.in/articlesil | Yes | SIL Verification Guide (IEC 61508) \| Design Calculators |
| `articlesvoltagedrop.html` | Technical Article / Guide | Electrical | https://designcalculators.co.in/articlesvoltagedrop | Yes | Voltage Drop Sizing per IEC & NEC \| Design Calculators |
| `articlethermowell.html` | Technical Article / Guide | Instrumentation | https://designcalculators.co.in/articlethermowell | Yes | Thermowell Wake Frequency Guide \| Design Calculators |
| `asme-vessel.html` | Calculator | Mechanical | https://designcalculators.co.in/asme-vessel | Yes | ASME VIII Industrial Pressure Vessel \| Design Calculators |
| `battery-sizing.html` | Calculator | Electrical | https://designcalculators.co.in/battery-sizing | Yes | Industrial Battery Sizing Calculator (IEEE 485) \| Design Calculators |
| `batterychargersizing.html` | Calculator | Electrical | https://designcalculators.co.in/batterychargersizing | Yes | Industrial Battery Charger Sizing \| Design Calculators |
| `batterycharging.html` | Calculator | Electrical | https://designcalculators.co.in/batterycharging | Yes | Battery Charging Time & C-Rate \| Design Calculators |
| `batterylife.html` | Calculator | Electrical | https://designcalculators.co.in/batterylife | Yes | Battery Lifecycle & LCOS Calculator \| Design Calculators |
| `baud-rate.html` | Calculator | Instrumentation | https://designcalculators.co.in/baud-rate | Yes | Baud Rate / Cycle Time Calculator \| Design Calculators |
| `beam-deflection.html` | Calculator | Mechanical | https://designcalculators.co.in/beam-deflection | Yes | Beam Deflection & Stress Calculator \| Design Calculators |
| `bearinglife.html` | Calculator | Mechanical | https://designcalculators.co.in/bearinglife | Yes | Bearing Life Calculator (ISO 281) \| Design Calculators |
| `belt-pulley.html` | Calculator | Mechanical | https://designcalculators.co.in/belt-pulley | Yes | Belt & Pulley / Chain Drive Calculator \| Design Calculators |
| `bernoulli-equation.html` | Calculator | Mechanical | https://designcalculators.co.in/bernoulli-equation | Yes | Professional Bernoulli Equation Solver \| Design Calculators |
| `boiler-efficiency.html` | Calculator | Mechanical | https://designcalculators.co.in/boiler-efficiency | Yes | Boiler Efficiency Analyzer (ASME PTC 4) \| Design Calculators |
| `bolt-torque.html` | Calculator | Mechanical | https://designcalculators.co.in/bolt-torque | Yes | Bolt Torque & Preload Calculator \| Design Calculators |
| `breaker-sizing.html` | Calculator | Electrical | https://designcalculators.co.in/breaker-sizing | Yes | Advanced Electrical Breaker Sizing Tool \| Design Calculators |
| `busbarampacity.html` | Calculator | Electrical | https://designcalculators.co.in/busbarampacity | Yes | Busbar Ampacity Calculator (DIN 43671) \| Design Calculators |
| `busbarshortcircuit.html` | Calculator | Electrical | https://designcalculators.co.in/busbarshortcircuit | Yes | IEC 60865 Busbar Force & Dynamic \| Design Calculators |
| `cable-sizing.html` | Calculator | Electrical | https://designcalculators.co.in/cable-sizing | Yes | Professional Cable Sizing Calculator \| Design Calculators |
| `cable-thermal-rating.html` | Calculator | Electrical | https://designcalculators.co.in/cable-thermal-rating | Yes | Cable Ampacity Calculator \| Design Calculators |
| `cablepulling.html` | Calculator | Electrical | https://designcalculators.co.in/cablepulling | Yes | Cable Pulling Tension Calculator (IEEE 1185) \| Design Calculators |
| `capacitance-level.html` | Calculator | Instrumentation | https://designcalculators.co.in/capacitance-level | Yes | Capacitance Level Sensor Calculator \| Design Calculators |
| `capillarylengthtemperatureerror.html` | Calculator | Instrumentation | https://designcalculators.co.in/capillarylengthtemperatureerror | Yes | Capillary Length, Response Time \| Design Calculators |
| `chiller-capacity.html` | Calculator | Mechanical | https://designcalculators.co.in/chiller-capacity | Yes | Chiller Capacity, Efficiency & Heat \| Design Calculators |
| `comm-cable-loss.html` | Calculator | Electrical | https://designcalculators.co.in/comm-cable-loss | Yes | Communication Cable Loss & Link Budget \| Design Calculators |
| `compressor-power.html` | Calculator | Mechanical | https://designcalculators.co.in/compressor-power | Yes | Compressor Power Calculator \| Design Calculators |
| `conduction-convection-radiation.html` | Calculator | Mechanical | https://designcalculators.co.in/conduction-convection-radiation | Yes | Basic Heat Transfer Modes Calculator \| Design Calculators |
| `conduit-fill.html` | Calculator | Electrical | https://designcalculators.co.in/conduit-fill | Yes | NEC Conduit Fill Calculator \| NFPA 70 \| Design Calculators |
| `contact.html` | Site / Legal / Resource | General | https://designcalculators.co.in/contact | Yes | Contact Us \| Design Calculators |
| `control-valve-cavitation-vs-flashing-prevention-guide.html` | Technical Article / Guide | Instrumentation | https://designcalculators.co.in/control-valve-cavitation-vs-flashing-prevention-guide | Yes | Valve Cavitation vs Flashing Guide \| Design Calculators |
| `controlvalveactuator.html` | Calculator | Mechanical | https://designcalculators.co.in/controlvalveactuator | Yes | Control Valve Actuator Sizing & Torque \| Design Calculators |
| `controlvalveauthority.html` | Calculator | Instrumentation | https://designcalculators.co.in/controlvalveauthority | Yes | Control Valve Authority & Installed \| Design Calculators |
| `controlvalveleakage.html` | Calculator | Instrumentation | https://designcalculators.co.in/controlvalveleakage | Yes | Control Valve Leakage Calculator (IEC 60534-4) \| Design Calculators |
| `controlvalvenoise.html` | Calculator | Instrumentation | https://designcalculators.co.in/controlvalvenoise | Yes | Control Valve Noise Calculator (IEC 60534-8) \| Design Calculators |
| `cooling-tower-sizing.html` | Calculator | Mechanical | https://designcalculators.co.in/cooling-tower-sizing | Yes | Cooling Tower Thermal Design & Water \| Design Calculators |
| `corrosion-rate.html` | Calculator | Mechanical | https://designcalculators.co.in/corrosion-rate | Yes | Corrosion Rate Calculator \| Design Calculators |
| `ctsaturation.html` | Calculator | Electrical | https://designcalculators.co.in/ctsaturation | Yes | CT Saturation & Knee Point Calculator \| Design Calculators |
| `darcy-weisbach.html` | Calculator | Mechanical | https://designcalculators.co.in/darcy-weisbach | Yes | Darcy-Weisbach Pressure Drop \| Design Calculators |
| `dbcalculator.html` | Calculator | Instrumentation | https://designcalculators.co.in/dbcalculator | Yes | Industrial dB Calculator & RF Link \| Design Calculators |
| `dp-flow-conversion.html` | Calculator | Instrumentation | https://designcalculators.co.in/dp-flow-conversion | Yes | Differential Pressure to Flow \| Design Calculators |
| `dp-level.html` | Calculator | Instrumentation | https://designcalculators.co.in/dp-level | Yes | DP Level Measurement Calculator \| Design Calculators |
| `earth-conductor-size.html` | Calculator | Electrical | https://designcalculators.co.in/earth-conductor-size | Yes | Earthing Cable Sizing Calculator (IEC 60364) \| Design Calculators |
| `earthingfaultsimulator.html` | Calculator | Electrical | https://designcalculators.co.in/earthingfaultsimulator | Yes | Earthing Fault Simulator (IEEE 80) \| Design Calculators |
| `electrical-calculators.html` | Department Hub | General | https://designcalculators.co.in/electrical-calculators | Yes | Electrical Engineering Calculators \| Design Calculators |
| `electricalresidentialload.html` | Calculator | Electrical | https://designcalculators.co.in/electricalresidentialload | Yes | Global Electrical Load Calculator \| Design Calculators |
| `engineering-excel-calculation-templates.html` | Calculator | General | https://designcalculators.co.in/engineering-excel-calculation-templates | Yes | Engineering Excel Sheets & Templates \| Design Calculators |
| `engineering-glossary.html` | Site / Legal / Resource | General | https://designcalculators.co.in/engineering-glossary | Yes | Engineering Standards Glossary \| Design Calculators |
| `equipment-relay.html` | Calculator | Electrical | https://designcalculators.co.in/equipment-relay | Yes | Advanced Breaker Relay Settings \| Design Calculators |
| `fan-laws.html` | Calculator | Mechanical | https://designcalculators.co.in/fan-laws | Yes | Fan Laws Performance Calculator \| Design Calculators |
| `faq.html` | Site / Legal / Resource | General | https://designcalculators.co.in/faq | Yes | FAQ \| Design Calculators |
| `fatigue.html` | Calculator | Mechanical | https://designcalculators.co.in/fatigue | Yes | Fatigue Analysis (S-N Curve) Calculator \| Design Calculators |
| `finned-tube-heat-transfer.html` | Calculator | Mechanical | https://designcalculators.co.in/finned-tube-heat-transfer | Yes | Finned Tube Heat Transfer Calculator \| Design Calculators |
| `flowprofiledistortioncalculator.html` | Calculator | Instrumentation | https://designcalculators.co.in/flowprofiledistortioncalculator | Yes | Flow Meter Straight Length & Profile \| Design Calculators |
| `folink.html` | Calculator | Instrumentation | https://designcalculators.co.in/folink | Yes | Commercial Fiber Optic Link Budget \| Design Calculators |
| `foundation.html` | Calculator | Mechanical | https://designcalculators.co.in/foundation | Yes | Foundation Fieldbus Segment Calculator \| Design Calculators |
| `frictionfactortool.html` | Calculator | Mechanical | https://designcalculators.co.in/frictionfactortool | Yes | Advanced Friction Factor & Head Loss \| Design Calculators |
| `fuel-combustion.html` | Calculator | Mechanical | https://designcalculators.co.in/fuel-combustion | Yes | Fuel Combustion & Flue Gas Analysis \| Design Calculators |
| `furnace-heat-duty.html` | Calculator | Mechanical | https://designcalculators.co.in/furnace-heat-duty | Yes | Furnace Heat Duty Calculator (API 560) \| Design Calculators |
| `gas-laws.html` | Calculator | Mechanical | https://designcalculators.co.in/gas-laws | Yes | Advanced Gas Law Calculator (Ideal \| Design Calculators |
| `gas.html` | Calculator | Mechanical | https://designcalculators.co.in/gas | Yes | Gas Detection System Calculator \| Design Calculators |
| `gascompressibility.html` | Calculator | Instrumentation | https://designcalculators.co.in/gascompressibility | Yes | Gas Compressibility Factor (Z) \| Design Calculators |
| `gear-design.html` | Calculator | Mechanical | https://designcalculators.co.in/gear-design | Yes | Mechanical Gear Design Calculator \| Design Calculators |
| `generatorsizing.html` | Calculator | Electrical | https://designcalculators.co.in/generatorsizing | Yes | Generator Sizing & Fuel Consumption \| Design Calculators |
| `grounding.html` | Calculator | Electrical | https://designcalculators.co.in/grounding | Yes | Advanced Grounding/Earthing System \| Design Calculators |
| `hardness.html` | Calculator | Mechanical | https://designcalculators.co.in/hardness | Yes | Professional Hardness Converter \| Design Calculators |
| `harmonic-distortion.html` | Calculator | Electrical | https://designcalculators.co.in/harmonic-distortion | Yes | Advanced Harmonic Distortion Calculator \| Design Calculators |
| `harmonicsanalyser.html` | Calculator | Electrical | https://designcalculators.co.in/harmonicsanalyser | Yes | Harmonic Signature & IEEE 519 Analyzer \| Design Calculators |
| `hartdevices.html` | Calculator | Instrumentation | https://designcalculators.co.in/hartdevices | Yes | HART Protocol Loop Calculator - Hybrid \| Design Calculators |
| `heat-exchanger.html` | Calculator | Mechanical | https://designcalculators.co.in/heat-exchanger | Yes | Heat Exchanger Design \| Design Calculators |
| `heat-loss-pipes.html` | Calculator | Mechanical | https://designcalculators.co.in/heat-loss-pipes | Yes | Pipe Heat Loss & Insulation (ISO 12241) \| Design Calculators |
| `hvac-sizing.html` | Calculator | Electrical | https://designcalculators.co.in/hvac-sizing | Yes | HVAC Sizing \| Design Calculators |
| `hydroliccylinder.html` | Calculator | Mechanical | https://designcalculators.co.in/hydroliccylinder | Yes | Professional Hydraulic Cylinder Analyst \| Design Calculators |
| `hydrostatic-level.html` | Calculator | Instrumentation | https://designcalculators.co.in/hydrostatic-level | Yes | Hydrostatic Level Calculator \| Design Calculators |
| `ieee-80-substation-grounding-design-step-touch-potential.html` | Technical Article / Guide | Electrical | https://designcalculators.co.in/ieee-80-substation-grounding-design-step-touch-potential | Yes | IEEE 80 Step & Touch Potential Guide \| Design Calculators |
| `impulse-pressure-drop.html` | Calculator | Instrumentation | https://designcalculators.co.in/impulse-pressure-drop | Yes | Pressure Drop Calculator (Impulse \| Design Calculators |
| `impulselinefreezing.html` | Calculator | Instrumentation | https://designcalculators.co.in/impulselinefreezing | Yes | Impulse Line Freezing Risk & Heat \| Design Calculators |
| `index.html` | Homepage | General | https://designcalculators.co.in/ | Yes | Design Calculators \| IEC, API, ISA \| Design Calculators |
| `indexele.html` | Redirect / Legacy Stub | General | https://designcalculators.co.in/indexele | No (301) | Electrical Engineering Calculators \| Design Calculators |
| `indexinst.html` | Redirect / Legacy Stub | General | https://designcalculators.co.in/indexinst | No (301) | Instrumentation Engineering \| Design Calculators |
| `indexmech.html` | Redirect / Legacy Stub | General | https://designcalculators.co.in/indexmech | No (301) | Mechanical Engineering Calculators \| Design Calculators |
| `industriallighting.html` | Calculator | Electrical | https://designcalculators.co.in/industriallighting | Yes | Industrial Lighting Lux Calculator \| Design Calculators |
| `instrument-range.html` | Calculator | Instrumentation | https://designcalculators.co.in/instrument-range | Yes | Instrument Rangeability & Span \| Design Calculators |
| `instrumentation-calculators.html` | Department Hub | Instrumentation | https://designcalculators.co.in/instrumentation-calculators | Yes | Instrumentation Engineering \| Design Calculators |
| `insulationresistance.html` | Calculator | Electrical | https://designcalculators.co.in/insulationresistance | Yes | Heavy Industry Insulation Resistance \| Design Calculators |
| `intrinsic-safety.html` | Calculator | Instrumentation | https://designcalculators.co.in/intrinsic-safety | Yes | Ex i Intrinsically Safe Loop \| Design Calculators |
| `jacketed-vessel-heat-transfer.html` | Calculator | Mechanical | https://designcalculators.co.in/jacketed-vessel-heat-transfer | Yes | Jacketed Vessel Heat Transfer \| Design Calculators |
| `junctionbox.html` | Calculator | Instrumentation | https://designcalculators.co.in/junctionbox | Yes | Junction Box Load Calculator \| Design Calculators |
| `lcresonancecalculator.html` | Calculator | Electrical | https://designcalculators.co.in/lcresonancecalculator | Yes | Advanced LC Resonance & Filter \| Design Calculators |
| `license.html` | Site / Legal / Resource | General | https://designcalculators.co.in/license | Yes | License \| Design Calculators |
| `lighting-calulator.html` | Calculator | Electrical | https://designcalculators.co.in/lighting-calulator | Yes | Lighting Load Calculator \| Design Calculators |
| `logicgate.html` | Calculator | Electrical | https://designcalculators.co.in/logicgate | Yes | Industrial PLC Logic Simulator \| Design Calculators |
| `loop-impedance.html` | Calculator | Instrumentation | https://designcalculators.co.in/loop-impedance | Yes | Loop Impedance & Voltage Drop \| Design Calculators |
| `machining.html` | Calculator | Mechanical | https://designcalculators.co.in/machining | Yes | Industrial Machining Speeds & Feeds \| Design Calculators |
| `maintenance-guide.html` | Technical Article / Guide | Electrical | https://designcalculators.co.in/maintenance-guide | Yes | Industrial Maintenance Guide \| Design Calculators |
| `material-compatibility.html` | Calculator | Mechanical | https://designcalculators.co.in/material-compatibility | Yes | Material Compatibility Chart \| Design Calculators |
| `measurement.html` | Calculator | Instrumentation | https://designcalculators.co.in/measurement | Yes | Measurement Uncertainty Calculator \| Design Calculators |
| `mechanical-calculators.html` | Department Hub | General | https://designcalculators.co.in/mechanical-calculators | Yes | Mechanical Engineering Calculators \| Design Calculators |
| `metalweight.html` | Calculator | Mechanical | https://designcalculators.co.in/metalweight | Yes | Professional Metal Weight Analyst \| Design Calculators |
| `momentofinertia.html` | Calculator | Mechanical | https://designcalculators.co.in/momentofinertia | Yes | Professional Moment of Inertia Analyst \| Design Calculators |
| `motor-efficiency.html` | Calculator | Electrical | https://designcalculators.co.in/motor-efficiency | Yes | NEMA Motor Efficiency Calculator \| Design Calculators |
| `motor-starting.html` | Calculator | Electrical | https://designcalculators.co.in/motor-starting | Yes | Advanced Motor Starting Current \| Design Calculators |
| `nemaipconvertor.html` | Calculator | Electrical | https://designcalculators.co.in/nemaipconvertor | Yes | NEMA vs. IP Rating Converter \| Design Calculators |
| `neutral-earth-fault-current.html` | Calculator | Electrical | https://designcalculators.co.in/neutral-earth-fault-current | Yes | Neutral Earth Fault Current \| Design Calculators |
| `nozzle-reinforcement.html` | Calculator | Mechanical | https://designcalculators.co.in/nozzle-reinforcement | Yes | Nozzle Reinforcement Calculator \| Design Calculators |
| `nptbspthreadcalculator.html` | Calculator | Mechanical | https://designcalculators.co.in/nptbspthreadcalculator | Yes | NPT / BSP Master Thread Calculator \| Design Calculators |
| `ohms-law.html` | Calculator | Electrical | https://designcalculators.co.in/ohms-law | Yes | Ohm's Law & DC Power Calculator \| Design Calculators |
| `openchannelflow.html` | Calculator | Mechanical | https://designcalculators.co.in/openchannelflow | Yes | Open Channel Flow Calculator \| Design Calculators |
| `orifice-flow.html` | Calculator | Instrumentation | https://designcalculators.co.in/orifice-flow | Yes | Orifice Plate Flow Calculator \| Design Calculators |
| `orifice-plate.html` | Calculator | Instrumentation | https://designcalculators.co.in/orifice-plate | Yes | Orifice Plate Beta Ratio & Sizing \| Design Calculators |
| `oring.html` | Calculator | Mechanical | https://designcalculators.co.in/oring | Yes | Industrial O-Ring Analyst & Tolerance \| Design Calculators |
| `overall-heat-transfer.html` | Calculator | Mechanical | https://designcalculators.co.in/overall-heat-transfer | Yes | Overall Heat Transfer Calc \| Design Calculators |
| `pcbtrace.html` | Calculator | Electrical | https://designcalculators.co.in/pcbtrace | Yes | PCB Trace Width Calculator - IPC-2221 \| Design Calculators |
| `ph-temp-comp.html` | Calculator | Instrumentation | https://designcalculators.co.in/ph-temp-comp | Yes | pH Sensor Temperature Compensation \| Design Calculators |
| `pid-symbol-library.html` | Calculator | Instrumentation | https://designcalculators.co.in/pid-symbol-library | Yes | P&ID Symbol Library \| Design Calculators |
| `pid-tuning.html` | Calculator | Instrumentation | https://designcalculators.co.in/pid-tuning | Yes | PID Controller Tuning Calculator \| Design Calculators |
| `pipe-flow.html` | Calculator | Mechanical | https://designcalculators.co.in/pipe-flow | Yes | Pipe Flow Sizing & Pressure Drop \| Design Calculators |
| `pipe-stress-flexibility.html` | Calculator | Mechanical | https://designcalculators.co.in/pipe-stress-flexibility | Yes | Pipe Stress & Flexibility Calculator \| Design Calculators |
| `pipescheduletool.html` | Calculator | Mechanical | https://designcalculators.co.in/pipescheduletool | Yes | Pipe Schedule & Stress (ASME B36.10/B31.3) \| Design Calculators |
| `plc-pid-jitter-impact.html` | Calculator | Instrumentation | https://designcalculators.co.in/plc-pid-jitter-impact | Yes | PLC Scan Time & PID Impact Calculator \| Design Calculators |
| `plcscantime.html` | Calculator | Instrumentation | https://designcalculators.co.in/plcscantime | Yes | PLC Scan Time Calculator (IEC 61131-3) \| Design Calculators |
| `power-factor.html` | Calculator | Electrical | https://designcalculators.co.in/power-factor | Yes | Industrial Power Factor Calculator \| Design Calculators |
| `power-supply-load.html` | Calculator | Instrumentation | https://designcalculators.co.in/power-supply-load | Yes | Instrument Power Supply Load Calculator \| Design Calculators |
| `powertriangletool.html` | Calculator | Electrical | https://designcalculators.co.in/powertriangletool | Yes | Power Triangle Calculator - kW, kVA \| Design Calculators |
| `pressurereliefvalve.html` | Calculator | Instrumentation | https://designcalculators.co.in/pressurereliefvalve | Yes | Pressure Relief Valve Sizing (API 520) \| Design Calculators |
| `pressuretransmitteroverrange.html` | Calculator | Instrumentation | https://designcalculators.co.in/pressuretransmitteroverrange | Yes | Pressure Transmitter Overrange & Surge \| Design Calculators |
| `privacy-policy.html` | Site / Legal / Resource | General | https://designcalculators.co.in/privacy-policy | Yes | Privacy Policy \| Design Calculators |
| `profibus.html` | Calculator | Instrumentation | https://designcalculators.co.in/profibus | Yes | Profibus DP/PA Segment Calculator \| Design Calculators |
| `protection-device.html` | Calculator | Electrical | https://designcalculators.co.in/protection-device | Yes | Electrical Protective Device Selector \| Design Calculators |
| `psychrometric.html` | Calculator | Mechanical | https://designcalculators.co.in/psychrometric | Yes | Psychrometric Calculator \| Design Calculators |
| `pump-head.html` | Calculator | Mechanical | https://designcalculators.co.in/pump-head | Yes | Professional Pump Head Calculator \| Design Calculators |
| `pump-power.html` | Calculator | Mechanical | https://designcalculators.co.in/pump-power | Yes | Pump Power Calculator \| Design Calculators |
| `relay-coordination.html` | Calculator | Electrical | https://designcalculators.co.in/relay-coordination | Yes | Protective Relay Coordination \| Design Calculators |
| `resistor.html` | Calculator | Electrical | https://designcalculators.co.in/resistor | Yes | Resistor Color Code Calculator, SMD \| Design Calculators |
| `reynolds-number.html` | Calculator | Instrumentation | https://designcalculators.co.in/reynolds-number | Yes | Reynolds Number Calculator \| Design Calculators |
| `rtd-lead-comp.html` | Calculator | Instrumentation | https://designcalculators.co.in/rtd-lead-comp | Yes | RTD Wiring Lead Compensation Calculator \| Design Calculators |
| `rtd-tc-conversion.html` | Calculator | Instrumentation | https://designcalculators.co.in/rtd-tc-conversion | Yes | RTD / Thermocouple Conversion Tool \| Design Calculators |
| `rtdexcitationcurrentselection.html` | Calculator | Instrumentation | https://designcalculators.co.in/rtdexcitationcurrentselection | Yes | RTD Excitation Current Optimization \| Design Calculators |
| `rtdselfheating.html` | Calculator | Instrumentation | https://designcalculators.co.in/rtdselfheating | Yes | RTD Self-Heating Error Calculator \| Design Calculators |
| `sealfluidzeroshift.html` | Calculator | Instrumentation | https://designcalculators.co.in/sealfluidzeroshift | Yes | Remote Seal Zero-Shift & Density \| Design Calculators |
| `shaft-power-torque.html` | Calculator | Mechanical | https://designcalculators.co.in/shaft-power-torque | Yes | Shaft Power & Torque Calculator \| Design Calculators |
| `short-circuit.html` | Calculator | Electrical | https://designcalculators.co.in/short-circuit | Yes | Advanced Short Circuit & Fault Current \| Design Calculators |
| `signal-scaling.html` | Calculator | Instrumentation | https://designcalculators.co.in/signal-scaling | Yes | 4-20 mA Signal Scaling \| Design Calculators |
| `sil.html` | Calculator | Instrumentation | https://designcalculators.co.in/sil | Yes | SIL Verification Calculator (IEC 61508/61511) \| Design Calculators |
| `sitemap2.html` | Site / Legal / Resource | General | https://designcalculators.co.in/sitemap2 | Yes | Sitemap \| Design Calculators |
| `skindepth.html` | Calculator | Electrical | https://designcalculators.co.in/skindepth | Yes | Advanced Skin Depth, AC Resistance \| Design Calculators |
| `snr-calculator.html` | Calculator | Instrumentation | https://designcalculators.co.in/snr-calculator | Yes | Signal-to-Noise Ratio (SNR) Calculator \| Design Calculators |
| `solarcable.html` | Calculator | Electrical | https://designcalculators.co.in/solarcable | Yes | Solar & BESS DC Cable Sizing \| Design Calculators |
| `solarpvarray.html` | Calculator | Electrical | https://designcalculators.co.in/solarpvarray | Yes | Solar PV Array Sizer & String \| Design Calculators |
| `specific-heat-enthalpy.html` | Calculator | Mechanical | https://designcalculators.co.in/specific-heat-enthalpy | Yes | Specific Heat & Enthalpy Change \| Design Calculators |
| `spring.html` | Calculator | Mechanical | https://designcalculators.co.in/spring | Yes | Industrial Spring Design Calculator \| Design Calculators |
| `staticheadcal.html` | Calculator | Instrumentation | https://designcalculators.co.in/staticheadcal | Yes | Static Head Correction & DP Level \| Design Calculators |
| `steam-table.html` | Calculator | Mechanical | https://designcalculators.co.in/steam-table | Yes | Steam Table Tool \| Design Calculators |
| `steamflow.html` | Calculator | Instrumentation | https://designcalculators.co.in/steamflow | Yes | Steam Flow Calculator (ISO 5167 & IS 14615) \| Design Calculators |
| `storage-tank-volume.html` | Calculator | Mechanical | https://designcalculators.co.in/storage-tank-volume | Yes | Storage Tank Volume Calculator \| Design Calculators |
| `symmetricalcomponents.html` | Calculator | Electrical | https://designcalculators.co.in/symmetricalcomponents | Yes | Symmetrical Components Calculator \| Design Calculators |
| `systemxrcalculator.html` | Calculator | Electrical | https://designcalculators.co.in/systemxrcalculator | Yes | System X/R Ratio Calculator – Short \| Design Calculators |
| `temperaturesensorlag.html` | Calculator | Instrumentation | https://designcalculators.co.in/temperaturesensorlag | Yes | Temperature Sensor Lag & Dynamic Error \| Design Calculators |
| `tempsensorresponse.html` | Calculator | Instrumentation | https://designcalculators.co.in/tempsensorresponse | Yes | Temperature Sensor Response Time (τ) \| Design Calculators |
| `terms-of-service.html` | Site / Legal / Resource | General | https://designcalculators.co.in/terms-of-service | Yes | Terms of Service \| Design Calculators |
| `thermal-expansion.html` | Calculator | Mechanical | https://designcalculators.co.in/thermal-expansion | Yes | Thermal Expansion Calculator \| Design Calculators |
| `thermocouplecjccalculator.html` | Calculator | Instrumentation | https://designcalculators.co.in/thermocouplecjccalculator | Yes | Thermocouple Cold Junction \| Design Calculators |
| `thermocouplecolor.html` | Calculator | Instrumentation | https://designcalculators.co.in/thermocouplecolor | Yes | Thermocouple Color Code & EMF \| Design Calculators |
| `thermocoupleextensioncable.html` | Calculator | Instrumentation | https://designcalculators.co.in/thermocoupleextensioncable | Yes | Thermocouple Extension & Compensating \| Design Calculators |
| `thermowell-wake.html` | Calculator | Instrumentation | https://designcalculators.co.in/thermowell-wake | Yes | Thermowell Wake Frequency \| Design Calculators |
| `thermowellwakefreq.html` | Redirect / Legacy Stub | General | https://designcalculators.co.in/thermowellwakefreq | No (301) | Thermowell Wake Frequency (ASME PTC 19.3 TW) \| Design Calculators |
| `transformer-calculator.html` | Calculator | Electrical | https://designcalculators.co.in/transformer-calculator | Yes | Advanced Transformer Sizing Calculator \| Design Calculators |
| `transformerinrush.html` | Calculator | Electrical | https://designcalculators.co.in/transformerinrush | Yes | Transformer Protection Settings \| Design Calculators |
| `transmissionline.html` | Calculator | Electrical | https://designcalculators.co.in/transmissionline | Yes | Transmission Line ABCD Parameters \| Design Calculators |
| `turndown.html` | Calculator | Instrumentation | https://designcalculators.co.in/turndown | Yes | Turndown Ratio Calculator - Instrument \| Design Calculators |
| `ultrasoniclevel.html` | Calculator | Instrumentation | https://designcalculators.co.in/ultrasoniclevel | Yes | Radar Level Beam Angle & Reflection \| Design Calculators |
| `unit-converter-instrumentation.html` | Calculator | Instrumentation | https://designcalculators.co.in/unit-converter-instrumentation | Yes | Unit Converter \| Design Calculators |
| `unit-converter-mechanical.html` | Calculator | Mechanical | https://designcalculators.co.in/unit-converter-mechanical | Yes | Unit Converter for Mechanical Engineers \| Design Calculators |
| `unit-converter.html` | Calculator | Electrical | https://designcalculators.co.in/unit-converter | Yes | Electrical Unit Converter Pro - World \| Design Calculators |
| `ups-sizing.html` | Calculator | Electrical | https://designcalculators.co.in/ups-sizing | Yes | Industrial UPS Sizing Calculator \| Design Calculators |
| `valve-cv.html` | Calculator | Instrumentation | https://designcalculators.co.in/valve-cv | Yes | Control Valve Cv Calculator \| Design Calculators |
| `valvecavitationcalculator.html` | Calculator | Instrumentation | https://designcalculators.co.in/valvecavitationcalculator | Yes | Valve Cavitation & Flashing Prediction \| Design Calculators |
| `vfd-selection.html` | Calculator | Electrical | https://designcalculators.co.in/vfd-selection | Yes | World-Class VFD Selection Tool \| Design Calculators |
| `vibrationanalysis.html` | Calculator | Mechanical | https://designcalculators.co.in/vibrationanalysis | Yes | Vibration Analysis Calculator \| Design Calculators |
| `vibrationtransmitter.html` | Calculator | Instrumentation | https://designcalculators.co.in/vibrationtransmitter | Yes | Vibration Transmitter & ISO 10816 \| Design Calculators |
| `voltage-drop.html` | Calculator | Electrical | https://designcalculators.co.in/voltage-drop | Yes | Advanced Voltage Drop & Cable Sizing \| Design Calculators |
| `water-hammer-joukowsky-equation-pipe-surge-analysis.html` | Technical Article / Guide | Mechanical | https://designcalculators.co.in/water-hammer-joukowsky-equation-pipe-surge-analysis | Yes | Water Hammer Joukowsky Analysis \| Design Calculators |
| `weldingstress.html` | Calculator | Mechanical | https://designcalculators.co.in/weldingstress | Yes | Welding Stress Calculator \| Design Calculators |
| `wetlegdensitycompensation.html` | Calculator | Instrumentation | https://designcalculators.co.in/wetlegdensitycompensation | Yes | Wet-Leg Density Compensation \| Design Calculators |
| `wirelesshart.html` | Calculator | Instrumentation | https://designcalculators.co.in/wirelesshart | Yes | WirelessHART Network Planner \| Design Calculators |
| `zoneclassificationhelper.html` | Calculator | Instrumentation | https://designcalculators.co.in/zoneclassificationhelper | Yes | ATEX/IECEx Zone Classification Helper \| Design Calculators |
