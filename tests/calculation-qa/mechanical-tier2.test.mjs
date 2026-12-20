import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator, assertClose } from './harness.mjs';

function boot(file) {
  const calc = loadCalculator(file);
  calc.document.dispatchEvent(new calc.window.Event('DOMContentLoaded', { bubbles: true }));
  return calc;
}

describe('Task A (Phase 4F): Deep Equation Regression Suite — 10 Mechanical Tier-2 Calculators', () => {
  it('1. aircompressorfad.html: 500 cfm intake -> Shaft Power 89.9 kW, Motor Input 97.7 kW', async () => {
    const calc = boot('aircompressorfad.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('89.9 kW'));
    assert.ok(txt.includes('97.7 kW'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('2. allowable-stress-safety-factor.html: Tresca (141.42) >= Von Mises (132.29) >= Rankine (120.71)', async () => {
    const calc = boot('allowable-stress-safety-factor.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('132.29 MPa'));
    assert.ok(txt.includes('141.42 MPa'));
    assert.ok(txt.includes('120.71 MPa'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('3. beam-deflection.html: Max Deflection 0.195 mm, Bending Stress 1.875 MPa, M_max 1.2500 kNm', async () => {
    const calc = boot('beam-deflection.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('0.195'));
    assert.ok(txt.includes('1.875'));
    assert.ok(txt.includes('1.2500'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('4. bearinglife.html: ISO 281 step-by-step calculation completes without NaN/Infinity', async () => {
    const calc = boot('bearinglife.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('ISO 281'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('5. belt-pulley.html: 100 mm @ 1750 RPM -> 200 mm @ 875 RPM (Ratio 2.000 : 1)', async () => {
    const calc = boot('belt-pulley.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('1750 RPM'));
    assert.ok(txt.includes('875 RPM'));
    assert.ok(txt.includes('2.000 : 1'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('6. bernoulli-equation.html: Bernoulli analysis completes without NaN/Infinity', async () => {
    const calc = boot('bernoulli-equation.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Bernoulli Analysis Results'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('7. bolt-torque.html: Nominal Torque 260.8 ft-lb, Clamping Force 24549.0 lbf, Stress 73500 psi', async () => {
    const calc = boot('bolt-torque.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('260.8'));
    assert.ok(txt.includes('24549.0'));
    assert.ok(txt.includes('73500'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('8. chiller-capacity.html: 209.0 Tons = 734.9 kW and COP = 3.51685 / (0.335 kW/Ton) = 10.50', async () => {
    const calc = boot('chiller-capacity.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('209.0'));
    assert.ok(txt.includes('734.9'));
    assertClose(3.51685 / 0.335, 10.50, { absTol: 0.02, label: 'COP from kW/Ton' });
    assert.ok(txt.includes('10.50'));
    calc.close();
  });

  it('9. conduction-convection-radiation.html: Fourier conduction Qk = k*A*dT/dx = 400000.00 W', async () => {
    const calc = boot('conduction-convection-radiation.html');
    calc.click('#calculate-heat-transfer-modes-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('400000.00 W'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('10. cooling-tower-sizing.html: Total Make-up (12.8 GPM) = Evap (9.6 GPM) + Blowdown (3.2 GPM)', async () => {
    const calc = boot('cooling-tower-sizing.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('417.2'));
    assert.ok(txt.includes('12.8'));
    assert.ok(txt.includes('9.6'));
    assert.ok(txt.includes('3.2'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });
});
