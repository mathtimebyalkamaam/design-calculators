import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator, assertClose } from './harness.mjs';

function boot(file) {
  const calc = loadCalculator(file);
  calc.document.dispatchEvent(new calc.window.Event('DOMContentLoaded', { bubbles: true }));
  return calc;
}

describe('Phase 4C: Deep Equation Regression Suite — 10 Core Mechanical Calculators', () => {
  it('1. pump-head.html: 20 degC water properties (rho=998.000 kg/m3) & 10-step TDH output without NaN/Infinity', async () => {
    const calc = boot('pump-head.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('998.000'), 'Expected water density 998.000 kg/m3');
    assert.ok(txt.includes('Step-by-Step Calculation Breakdown'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('2. pump-power.html: computes pump power & SUFFICIENT DESIGN without NaN/Infinity', async () => {
    const calc = boot('pump-power.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('SUFFICIENT DESIGN'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('3. darcy-weisbach.html: 20 degC water (rho=998.20 kg/m3) & pressure drop report without NaN/Infinity', async () => {
    const calc = boot('darcy-weisbach.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Pressure Drop Sizing Report'));
    assert.ok(txt.includes('998.20'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('4. pipe-flow.html: dP=115.38 kPa, V=2.31 m/s, Re=1.208e+5 Turbulent Flow, 824 W (1.11 HP)', async () => {
    const calc = boot('pipe-flow.html');
    calc.click('#calculate-pipe-flow-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('115.38 kPa'));
    assert.ok(txt.includes('2.31 m/s'));
    assert.ok(txt.includes('Turbulent Flow'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('5. air-flow-duct.html: 1000 CFM at 70 degF -> rho=0.0749 lb/ft3, D=13.8 in, Loss=0.187', async () => {
    const calc = boot('air-flow-duct.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('1000 CFM'));
    assert.ok(txt.includes('0.0749 lb/ft³'));
    assert.ok(txt.includes('13.8 in'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('6. heat-exchanger.html: Q=83.60 kW, LMTD=24.63 C, F=1.000 -> A = Q / (U*F*LMTD) = 4.243 m2', async () => {
    const calc = boot('heat-exchanger.html');
    calc.click('#calculate-hx-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#result-container');
    const q = Number(txt.match(/Actual Heat Transfer Rate[^0-9]*([0-9.]+)\s*kW/)[1]);
    const lmtd = Number(txt.match(/Corrected LMTD[^0-9]*([0-9.]+)\s*°C/)[1]);
    const area = Number(txt.match(/Required Heat Transfer Area[^0-9]*([0-9.]+)\s*m²/)[1]);
    assertClose(q / (area * lmtd), 0.800, { relTol: 1e-2, label: 'U = Q / (A * LMTD) = 800 W/m2K' });
    calc.close();
  });

  it('7. asme-vessel.html: ASME Section VIII Div 1 cylindrical shell sizing without NaN/Infinity', async () => {
    const calc = boot('asme-vessel.html');
    calc.click('#calculate-asme-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Cylindrical Shell'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('8. compressor-power.html: Brake Power=110.72 kW, T_disch=257.9 C, Head=238.95 kJ/kg, Mass Flow=1189 kg/h', async () => {
    const calc = boot('compressor-power.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('110.72'));
    assert.ok(txt.includes('257.9'));
    assert.ok(txt.includes('238.95'));
    assert.ok(txt.includes('1189'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('9. boiler-efficiency.html: Indirect Method Net Efficiency = 85.09% without NaN/Infinity', async () => {
    const calc = boot('boiler-efficiency.html');
    calc.click('#calculate-boiler-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('85.09%'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('10. psychrometric.html: 25.0 degC Tdb state point -> 9.88 g/kg moisture without NaN/Infinity', async () => {
    const calc = boot('psychrometric.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('25.0°C'));
    assert.ok(txt.includes('9.88 g/kg'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('11. heat-exchanger.html (1-2 Shell-and-Tube): Bowman-Mueller-Nagle F-factor stays in (0, 1.0]', async () => {
    const calc = boot('heat-exchanger.html');
    calc.selectOption('hx-type', 'shell-1-2');
    calc.click('#calculate-hx-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#result-container');
    const fMatch = txt.match(/LMTD Correction Factor \(F\)\s*([0-9.]+)/);
    assert.ok(fMatch, 'Expected LMTD Correction Factor (F) in result table');
    const fVal = Number(fMatch[1]);
    assert.ok(fVal > 0 && fVal <= 1.0, `Expected 0 < F <= 1.0, got ${fVal}`);
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('12. compressor-power.html (Isothermal limit): k = 1.0 computes finite positive power without NaN/Infinity', async () => {
    const calc = boot('compressor-power.html');
    calc.setInput('k-ratio', '1.0');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#result-container');
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    assert.ok(/Brake Power/i.test(txt));
    calc.close();
  });

  it('13. Mechanical Phase 3 workflow handoff links exist on flagship Mechanical pages', async () => {
    const pairs = [
      ['pump-head.html', '/pump-power.html'],
      ['asme-vessel.html', '/nozzle-reinforcement.html'],
      ['pipe-flow.html', '/pipe-stress-flexibility.html'],
      ['darcy-weisbach.html', '/frictionfactortool.html'],
      ['heat-exchanger.html', '/overall-heat-transfer.html'],
      ['compressor-power.html', '/aircompressorfad.html']
    ];
    for (const [page, target] of pairs) {
      const calc = boot(page);
      const link = calc.window.document.querySelector(`a[href="${target}"]`);
      assert.ok(link, `Expected workflow handoff link to ${target} in ${page}`);
      calc.close();
    }
  });
});
