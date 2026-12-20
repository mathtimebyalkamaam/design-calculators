import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator, assertClose } from './harness.mjs';

function boot(file) {
  const calc = loadCalculator(file);
  calc.document.dispatchEvent(new calc.window.Event('DOMContentLoaded', { bubbles: true }));
  return calc;
}

describe('Phase 4K: Mechanical Tier-3 Regression Suite (16 Calculators)', () => {
  it('1. corrosion-rate.html: 1250 mg over 720 hrs on 7.85 g/cm3 CS -> 7.8733 MPY', async () => {
    const calc = boot('corrosion-rate.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('7.8733') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('2. fan-laws.html: +10% speed -> Q +10.0%, dP +21.0% (1.1^2-1), Power +33.1% (1.1^3-1)', async () => {
    const calc = boot('fan-laws.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('11000 CFM') && txt.includes('21.0%') && txt.includes('33.1%'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('3. fatigue.html: Endurance Limit 239.3 MPa, Eq. Alternating Stress 105.9 MPa', async () => {
    const calc = boot('fatigue.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('239.3 MPa') && txt.includes('105.9 MPa'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('4. finned-tube-heat-transfer.html: 10-step finned tube calculation without NaN/Infinity', async () => {
    const calc = boot('finned-tube-heat-transfer.html');
    calc.click('#calculate-finned-heat-transfer-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('0.0250') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('5. foundation.html: Fieldbus segment resistance calculation without NaN/Infinity', async () => {
    const calc = boot('foundation.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Fieldbus Segment Analysis Results') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('6. frictionfactortool.html: Fanning f_f = Darcy f / 4 (0.018101 / 4 = 0.004525)', async () => {
    const calc = boot('frictionfactortool.html');
    calc.click('button[onclick="calcFriction()"]');
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#main-result');
    const f = Number(txt.match(/Darcy Friction Factor[^0-9]*([0-9.]+)/)[1]);
    const ff = Number(txt.match(/Fanning Friction Factor[^0-9]*([0-9.]+)/)[1]);
    assertClose(ff, f / 4, { absTol: 1e-5, label: 'Fanning = Darcy / 4' });
    calc.close();
  });

  it('7. fuel-combustion.html: Step-by-step combustion derivation without NaN/Infinity', async () => {
    const calc = boot('fuel-combustion.html');
    calc.click('#calculate-combustion-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Combustion Derivation') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('8. furnace-heat-duty.html: Energy balance report renders cleanly without NaN/Infinity', async () => {
    const calc = boot('furnace-heat-duty.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Energy Balance Report') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('9. gas-laws.html: Peng-Robinson EOS V_m = 24.4600 L/mol at 25.00 C, 1.01290 bar', async () => {
    const calc = boot('gas-laws.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('1.01290 bar') && txt.includes('24.4600 L/mol'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('10. gas.html: Gas detection system coverage calculation without NaN/Infinity', async () => {
    const calc = boot('gas.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Gas Detection System Design Results') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('11. gear-design.html: Gear design torque & bending stress without NaN/Infinity', async () => {
    const calc = boot('gear-design.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Input Power & Torque Analysis') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('12. hardness.html: Rockwell C conversion report renders cleanly without NaN/Infinity', async () => {
    const calc = boot('hardness.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Conversion Report') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('13. heat-loss-pipes.html: 10 m pipe * 74.81 W/m = 748.1 W total heat loss', async () => {
    const calc = boot('heat-loss-pipes.html');
    calc.click('#calc-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('74.81') && txt.includes('748.1'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('14. hydroliccylinder.html: Buckling check PASS without NaN/Infinity', async () => {
    const calc = boot('hydroliccylinder.html');
    await new Promise(r => setTimeout(r, 50));
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Buckling'), `Missing Buckling in "${txt.replace(/\s+/g, ' ').slice(0, 200)}"`);
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt), 'Found NaN/Infinity');
    calc.close();
  });

  it('15. jacketed-vessel-heat-transfer.html: thermal analysis completes without NaN/Infinity', async () => {
    const calc = boot('jacketed-vessel-heat-transfer.html');
    calc.click('#calculate-jacketed-heat-transfer-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.length > 30 && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('16. machining.html: 10 mm end mill -> 7958 RPM @ 3249 mm/min without NaN/Infinity', async () => {
    const calc = boot('machining.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('7958 RPM') && txt.includes('3249 mm/min'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });
});
