import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator, parseNumber, assertClose } from '../harness.mjs';

describe('Phase 2C Batch 2: PRV Sizing Calculator (pressurereliefvalve.html)', () => {
  let calc;

  beforeEach(() => {
    calc = loadCalculator('pressurereliefvalve.html');
  });

  afterEach(() => {
    calc.close();
  });

  function getResults() {
    const rows = calc.document.querySelectorAll('#results-tbody tr');
    const map = {};
    for (const r of rows) {
      const cells = r.querySelectorAll('td');
      if (cells.length >= 2) {
        map[cells[0].textContent.trim()] = cells[1].textContent.trim();
      }
    }
    return map;
  }

  it('Gas Critical Flow: W=10000 lb/hr, Pset=100 psig, 10% OP, Kd=0.975 -> A_req = 1.0152 in^2', () => {
    calc.selectOption('fluid-type', 'gas');
    calc.selectOption('valve-type', 'conventional');
    calc.setInput('set-pressure', '100');
    calc.setInput('overpressure', '10');
    calc.setInput('back-pressure', '0');
    calc.setInput('kd', '0.975');
    calc.setInput('kb', '1');
    calc.setInput('kc', '1');
    calc.setInput('mass-flow', '10000');
    calc.setInput('temp', '100');
    calc.setInput('mw', '28.97');
    calc.setInput('k-value', '1.4');
    calc.setInput('z-factor', '1.0');
    calc.click('#calculate-btn');

    assert.equal(calc.isVisible('results-section'), true);
    const res = getResults();
    assertClose(parseNumber(res['Required Sized Area ($A_{req}$)']), 1.0152, { relTol: 5e-3, label: 'Gas Critical A_req (in^2)' });
  });

  it('Gas Subcritical Flow (Kb = 1.0): Pset=20 psig, 10% OP, Pback=18 psig (r=0.891 > r_cf=0.528) matches F2 equation', () => {
    // Independent hand calculation:
    // P1 = 20*1.1 + 14.7 = 36.7 psia; P2 = 18 + 14.7 = 32.7 psia; r = 32.7/36.7 = 0.891008
    // F2 = sqrt((1.4/0.4) * r^(2/1.4) * (1 - r^(0.4/1.4)) / (1 - r)) = sqrt(0.883944) = 0.940183
    // A_req = (10000 / (735 * 0.940183 * 0.975 * 1)) * sqrt((559.67 * 1) / (28.97 * 36.7 * 4)) = 14.8421 * 0.36291 = 5.3864 in^2
    calc.selectOption('fluid-type', 'gas');
    calc.selectOption('valve-type', 'conventional');
    calc.setInput('set-pressure', '20');
    calc.setInput('overpressure', '10');
    calc.setInput('back-pressure', '18');
    calc.setInput('kd', '0.975');
    calc.setInput('kb', '1');
    calc.setInput('kc', '1');
    calc.setInput('mass-flow', '10000');
    calc.setInput('temp', '100');
    calc.setInput('mw', '28.97');
    calc.setInput('k-value', '1.4');
    calc.setInput('z-factor', '1.0');
    calc.click('#calculate-btn');

    const res = getResults();
    assertClose(parseNumber(res['Required Sized Area ($A_{req}$)']), 5.3864, { relTol: 1e-3, label: 'Gas Subcritical A_req (in^2)' });
  });

  it('PRV-P1-002 Regression: Subcritical gas with Kb < 1.0 remains restricted', () => {
    calc.selectOption('fluid-type', 'gas');
    calc.setInput('set-pressure', '20');
    calc.setInput('overpressure', '10');
    calc.setInput('back-pressure', '18');
    calc.setInput('kb', '0.85');
    calc.click('#calculate-btn');

    assert.equal(calc.isVisible('results-section'), false, 'Expected subcritical gas with Kb < 1.0 restricted');
  });

  it('Steam Choked (P2/P1 <= 0.55) & Liquid (Kv) Unaffected Functionality', () => {
    calc.selectOption('fluid-type', 'steam');
    calc.setInput('set-pressure', '150');
    calc.setInput('overpressure', '10');
    calc.setInput('back-pressure', '0');
    calc.setInput('kd', '0.975');
    calc.setInput('kb', '1');
    calc.setInput('kc', '1');
    calc.setInput('mass-flow', '20000');
    calc.setInput('temp', '370');
    calc.click('#calculate-btn');
    assertClose(parseNumber(getResults()['Required Sized Area ($A_{req}$)']), 2.2165, { relTol: 5e-3, label: 'Steam A_req (in^2)' });

    calc.selectOption('fluid-type', 'liquid');
    calc.setInput('set-pressure', '100');
    calc.setInput('kd', '0.65');
    calc.setInput('vol-flow', '500');
    calc.setInput('sg', '1.0');
    calc.setInput('viscosity', '1');
    calc.click('#calculate-btn');
    assertClose(parseNumber(getResults()['Required Sized Area ($A_{req}$)']), 1.936, { relTol: 1e-2, label: 'Liquid A_req (in^2)' });
  });

  it('PRV-P0-001 & PRV-P1-001 Regression: Kd/Kb/Kc <= 0 or > 1 and subcritical steam P2/P1 > 0.55 are blocked', () => {
    calc.selectOption('fluid-type', 'gas');
    calc.setInput('kd', '0');
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('results-section'), false);

    calc.setInput('kd', '1.2');
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('results-section'), false);

    calc.setInput('kd', '0.975');
    calc.selectOption('fluid-type', 'steam');
    calc.setInput('set-pressure', '20');
    calc.setInput('back-pressure', '18');
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('results-section'), false);
  });
});
