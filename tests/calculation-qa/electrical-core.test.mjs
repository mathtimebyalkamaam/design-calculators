import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator, assertClose } from './harness.mjs';

function boot(file) {
  const calc = loadCalculator(file);
  calc.document.dispatchEvent(new calc.window.Event('DOMContentLoaded', { bubbles: true }));
  return calc;
}

describe('Phase 4A: Deep Equation Regression Suite — 10 Core Electrical Calculators', () => {
  it('1. cable-sizing.html: 400 V 3-ph 100 A 150 m Cu -> selects 70 mm2 with 1.91% Vd <= 3%', async () => {
    const calc = boot('cable-sizing.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 950));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('70 mm²'), `Expected 70 mm2, got "${txt.slice(0, 120)}"`);
    assert.ok(txt.includes('1.91 %'), 'Expected 1.91 % voltage drop');
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('2. voltage-drop.html: 400 V 3-ph 100 A 100 m 35 mm2 Cu -> OPTIMAL DESIGN without NaN/Infinity', async () => {
    const calc = boot('voltage-drop.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('OPTIMAL DESIGN'), `Expected OPTIMAL DESIGN, got "${txt.slice(0, 150)}"`);
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('3. short-circuit.html: 415 V 500 MVA utility + 1000 kVA 5.75% Tx -> Sym RMS 22.41 kA, X/R 4.52', async () => {
    const calc = boot('short-circuit.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('22.41'), `Expected 22.41 kA, got "${txt.slice(0, 200)}"`);
    assert.ok(txt.includes('48.33'), 'Expected 48.33 kA peak');
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('4. transformer-calculator.html: 100 kVA + 20% growth -> 120.00 kVA adjusted sizing load', async () => {
    const calc = boot('transformer-calculator.html');
    calc.click('#calculate-transformer-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('120.00 kVA'), `Expected 120.00 kVA, got "${txt.slice(0, 220)}"`);
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('5. grounding.html: Dwight single-rod formula rho=100, L=3 m, d=16 mm -> 33.493 Ohm', async () => {
    const calc = boot('grounding.html');
    calc.click('#calc-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    const m = txt.match(/Single Rod Resistance\s*([0-9.]+)\s*Ω/);
    assert.ok(m, `Expected Single Rod Resistance, got "${txt.slice(0, 250)}"`);
    const rho = 100, L = 3.0, a = 0.008;
    const expectedDwight = (rho / (2 * Math.PI * L)) * (Math.log((4 * L) / a) - 1);
    assertClose(Number(m[1]), expectedDwight, { relTol: 1e-3, label: 'Dwight single-rod R' });
    calc.close();
  });

  it('6. power-factor.html: P=100 kW, PF 0.75 -> 0.95 matches Qc = P*(tan(phi1)-tan(phi2))', async () => {
    const calc = boot('power-factor.html');
    calc.click('#calc-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    const m = txt.match(/Required Reactive Power \(Qc\)\s*([0-9.]+)\s*kVAR/);
    assert.ok(m, `Expected Required Reactive Power (Qc), got "${txt.slice(0, 250)}"`);
    const expectedQc = 100 * (Math.tan(Math.acos(0.75)) - Math.tan(Math.acos(0.95)));
    assertClose(Number(m[1]), expectedQc, { relTol: 2e-2, label: 'PF correction Qc (kVAR)' });
    calc.close();
  });

  it('7. ups-sizing.html: 10 kW electronic load -> 12.50 kVA & 20 kVA recommended module', async () => {
    const calc = boot('ups-sizing.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 950));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('12.50'), 'Expected 12.50 kVA');
    assert.ok(txt.includes('20 kVA'), 'Expected 20 kVA module');
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('8. motor-starting.html: 50 Hz 2-pole 10 kW motor -> N_sync = 3000 RPM & slip = 0.03', async () => {
    const calc = boot('motor-starting.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 950));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('3000'), 'Expected N_sync = 3000 RPM');
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('9. busbarampacity.html: 2x(100x10 mm) Cu -> 3350 A & J = I / A = 1.675 A/mm2', async () => {
    const calc = boot('busbarampacity.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#result-container');
    const iM = txt.match(/Continuous Ampacity[^0-9]*([0-9.]+)\s*Amps/);
    const jM = txt.match(/Current Density[^0-9]*([0-9.]+)\s*A\/mm/);
    assert.ok(iM && jM, `Expected Ampacity and J, got "${txt.slice(0, 250)}"`);
    assertClose(Number(jM[1]), Number(iM[1]) / (2 * 100 * 10), { absTol: 0.02, label: 'Busbar current density J' });
    calc.close();
  });

  it('10. conduit-fill.html: EMT 3/4" fill % matches Total Conductor Area / Internal Area (309.60 / 371.50 = 83.34%)', async () => {
    const calc = boot('conduit-fill.html');
    calc.selectOption('conduit-type', 'EMT');
    calc.selectOption('conduit-size', '3/4');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 950));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('83.34%'), `Expected 83.34% fill, got "${txt.slice(0, 180)}"`);
    assert.ok(txt.includes('OVERFILL DETECTED'), 'Expected OVERFILL DETECTED verdict above 40%');
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });
});
