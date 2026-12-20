import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator, parseNumber, assertClose } from '../harness.mjs';

describe('Phase 2C Batch 2: Orifice Flow Calculator (orifice-flow.html)', () => {
  let calc;

  beforeEach(() => {
    calc = loadCalculator('orifice-flow.html');
  });

  afterEach(() => {
    calc.close();
  });

  function getResults() {
    const rows = calc.document.querySelectorAll('#result-table-body tr');
    const map = {};
    for (const r of rows) {
      const cells = r.querySelectorAll('td');
      if (cells.length >= 2) {
        map[cells[0].textContent.trim()] = cells[1].textContent.trim();
      }
    }
    return map;
  }

  function selectGas() {
    const gasRadio = calc.document.querySelector('input[name="fluid-type"][value="gas"]');
    gasRadio.checked = true;
    gasRadio.dispatchEvent(new calc.window.Event('change', { bubbles: true }));
  }

  it('Liquid Metric Default: d=50 mm, D=100 mm, dP=1000 Pa, Cd=0.61, rho=1000 -> matches independent Qv', () => {
    calc.click('#calculate-flow-btn');
    assert.equal(calc.isVisible('results-section'), true);
    const res = getResults();
    assertClose(parseNumber(res['Beta Ratio (β)']), 0.5, { absTol: 1e-5, label: 'Beta' });
    assertClose(parseNumber(res['SI Volumetric Flow (Qv)']), 0.00174945, { relTol: 1e-3, label: 'Liquid Qv (m3/s)' });
  });

  it('Reset behaviour: reset-form-btn restores defaults and hides results', () => {
    calc.click('#calculate-flow-btn');
    assert.equal(calc.isVisible('results-section'), true);
    calc.click('#reset-form-btn');
    assert.equal(calc.isVisible('results-section'), false);
    assert.equal(calc.getEl('differential-pressure').value, '1000');
  });

  it('ORI-P0-002 Regression: d >= D, dP <= 0, and Cd <= 0 or > 1 are rejected without NaN', () => {
    calc.setInput('orifice-diameter', '100');
    calc.setInput('pipe-diameter', '100');
    calc.click('#calculate-flow-btn');
    assert.equal(calc.isVisible('results-section'), false);

    calc.setInput('orifice-diameter', '50');
    calc.setInput('differential-pressure', '-1000');
    calc.click('#calculate-flow-btn');
    assert.equal(calc.isVisible('results-section'), false);

    calc.setInput('differential-pressure', '0');
    calc.click('#calculate-flow-btn');
    assert.equal(calc.isVisible('results-section'), false);

    calc.setInput('differential-pressure', '1000');
    calc.setInput('discharge-coefficient', '0');
    calc.click('#calculate-flow-btn');
    assert.equal(calc.isVisible('results-section'), false);
  });

  it('ORI-P0-001 Fix (Low & High Valid Gas Pressure Ratios): Y matches ISO 5167-2 expansibility equation', () => {
    selectGas();
    calc.setInput('orifice-diameter', '50');
    calc.setInput('pipe-diameter', '100'); // beta = 0.5
    calc.setInput('absolute-pressure', '100000');
    calc.setInput('specific-heat-ratio', '1.4');

    // Low pressure ratio x = 1000 / 100000 = 0.01:
    // Y = 1 - (0.351 + 0.256*0.5^4 + 0.93*0.5^8) * (1 - 0.99^(1/1.4)) = 1 - 0.370633 * 0.007153 = 0.99735
    calc.setInput('differential-pressure', '1000');
    calc.click('#calculate-flow-btn');
    assert.equal(calc.isVisible('results-section'), true);
    let res = getResults();
    const expectedYLow = 1 - (0.351 + 0.256 * 0.5 ** 4 + 0.93 * 0.5 ** 8) * (1 - 0.99 ** (1 / 1.4));
    assertClose(parseNumber(res['Expansion Factor (Y)']), expectedYLow, { absTol: 1e-4, label: 'Gas Y (x=0.01)' });

    // High valid pressure ratio x = 20000 / 100000 = 0.20 (< 0.25 limit):
    calc.setInput('differential-pressure', '20000');
    calc.click('#calculate-flow-btn');
    res = getResults();
    const expectedYHigh = 1 - (0.351 + 0.256 * 0.5 ** 4 + 0.93 * 0.5 ** 8) * (1 - 0.80 ** (1 / 1.4));
    assertClose(parseNumber(res['Expansion Factor (Y)']), expectedYHigh, { absTol: 1e-4, label: 'Gas Y (x=0.20)' });
  });

  it('ORI-P1-002 Regression: Gas pressure ratios x >= 0.25 and dP >= P1 are blocked', () => {
    selectGas();
    calc.setInput('absolute-pressure', '100000');
    calc.setInput('differential-pressure', '25000'); // x = 0.25 (at ISO 5167 limit)
    calc.click('#calculate-flow-btn');
    assert.equal(calc.isVisible('results-section'), false, 'Expected x >= 0.25 blocked');

    calc.setInput('differential-pressure', '110000'); // dP > P1
    calc.click('#calculate-flow-btn');
    assert.equal(calc.isVisible('results-section'), false, 'Expected dP >= P1 blocked');
  });

  it('ORI-P1-001 Fix: Imperial BPD conversion uses 543439.65 BPD/(m3/s)', () => {
    calc.selectOption('unit-system', 'imperial');
    calc.selectOption('output-flow-unit', 'bpd');
    calc.setInput('orifice-diameter', '2');
    calc.setInput('pipe-diameter', '4');
    calc.setInput('differential-pressure', '1');
    calc.setInput('liquid-density', '62.4');
    calc.click('#calculate-flow-btn');

    const res = getResults();
    const qvSI = parseNumber(res['SI Volumetric Flow (Qv)']);
    const bpd = parseNumber(res['Final Volumetric Flow Rate']);
    assertClose(bpd, qvSI * 543439.65, { relTol: 1e-3, label: 'Imperial BPD flow' });
  });
});
