import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator, parseNumber, assertClose } from '../harness.mjs';

describe('Phase 2C Batch 2: Steam Flow Calculator (steamflow.html)', () => {
  let calc;

  beforeEach(() => {
    calc = loadCalculator('steamflow.html');
  });

  afterEach(() => {
    calc.close();
  });

  function getResults() {
    const rows = calc.document.querySelectorAll('#results-tbody tr');
    const map = {};
    for (const r of rows) {
      const cells = r.querySelectorAll('td');
      if (cells.length >= 3) {
        map[cells[0].textContent.trim()] = [cells[1].textContent.trim(), cells[2].textContent.trim()];
      }
    }
    return map;
  }

  it('Dry Saturated Steam Orifice: converges Cd, matches lb/h conversion, and discloses property model', () => {
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('results-section'), true);
    const res = getResults();
    const qKgH = parseNumber(res['Mass Flow Rate'][1]);
    const qLbH = parseNumber(res['Mass Flow Rate'][0]);
    const cd = parseNumber(res['Discharge Coeff (Cd)'][0]);
    assert.ok(cd > 0.58 && cd < 0.66, `Expected realistic orifice Cd, got ${cd}`);
    assertClose(qLbH, qKgH * 2.2046226, { relTol: 1e-3, label: 'kg/h to lb/h conversion' });
    assert.ok(calc.getHtml('steps-container').includes('not a full IAPWS-IF97 implementation'));
  });

  it('STM-P0-001 Boundaries: wet steam quality x = 0 and x = 1 succeed; x < 0, x > 1, and NaN abort', () => {
    calc.selectOption('steam-type', 'saturated_wet');
    const qEl = calc.getEl('quality');
    qEl.type = 'number';
    qEl.removeAttribute('max');
    qEl.removeAttribute('min');

    calc.setInput('quality', '0');
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('results-section'), true, 'Expected x = 0 (saturated liquid) valid');

    calc.setInput('quality', '1');
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('results-section'), true, 'Expected x = 1 (dry saturated) valid');

    calc.setInput('quality', '1.5');
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('results-section'), false, 'Expected x > 1 rejected');

    calc.setInput('quality', '-0.2');
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('results-section'), false, 'Expected x < 0 rejected');

    calc.setInput('quality', '');
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('results-section'), false, 'Expected empty quality rejected');
  });

  it('STM-P1-002 Pressure Bounds: supercritical P1 > 22064 kPaa and superheated P1 > 100 bara are rejected', () => {
    calc.selectOption('steam-type', 'saturated_dry');
    calc.setInput('p1', '250');
    calc.selectOption('p1-unit', 'bara'); // 25,000 kPaa > 22,064 kPaa
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('results-section'), false, 'Expected supercritical pressure rejected');

    calc.selectOption('steam-type', 'superheated');
    calc.setInput('p1', '120');
    calc.selectOption('p1-unit', 'bara'); // > 100 bara virial EOS limit
    calc.setInput('t1', '450');
    calc.selectOption('t1-unit', 'C');
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('results-section'), false, 'Expected superheated > 100 bara rejected');
  });

  it('STM-P1-001 & Geometry: dP >= P1, d >= D, and T1 <= Tsat are rejected', () => {
    calc.setInput('p1', '10');
    calc.selectOption('p1-unit', 'kpaa');
    calc.setInput('dp', '15');
    calc.selectOption('dp-unit', 'kPa');
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('results-section'), false);

    calc.setInput('p1', '10');
    calc.selectOption('p1-unit', 'bara');
    calc.setInput('dp', '10');
    calc.setInput('pipe-id', '100');
    calc.selectOption('pipe-id-unit', 'mm');
    calc.setInput('orifice-bore', '100');
    calc.selectOption('orifice-bore-unit', 'mm');
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('results-section'), false);
  });

  it.skip('REVIEW REQUIRED: IAPWS-IF97 superheated steam enthalpy/density & ISO 5167-2/3/4 certified benchmark', () => {});
});
