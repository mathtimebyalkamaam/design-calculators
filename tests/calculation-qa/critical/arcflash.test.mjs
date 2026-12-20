import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator } from '../harness.mjs';

describe('Phase 2C Stage 8 (Non-Licensed & Containment): Arc Flash Calculator (arcflash.html)', () => {
  let calc;

  beforeEach(() => {
    calc = loadCalculator('arcflash.html');
  });

  afterEach(() => {
    calc.close();
  });

  it('Invalid input: zero or negative values abort calculation and keep results hidden', () => {
    calc.setInput('sys-v', '0');
    calc.setInput('sys-ibf', '25');
    calc.setInput('sys-t', '100');
    calc.click('#calculate-btn');

    assert.equal(calc.isVisible('result-container'), false, 'Expected result-container hidden when V = 0');
  });

  it('Invalid input: NaN/empty input aborts calculation safely', () => {
    calc.setInput('sys-ibf', '');
    calc.click('#calculate-btn');

    assert.equal(calc.isVisible('result-container'), false, 'Expected result-container hidden on empty Ibf');
  });

  it('ARC-P1-003 Containment: out-of-scope inputs (D < 305 mm, V > 15 kV) are blocked instead of extrapolated', () => {
    calc.setInput('sys-v', '0.48');
    calc.setInput('sys-ibf', '25');
    calc.setInput('sys-t', '100');
    calc.setInput('eq-dist', '200'); // < 305 mm
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('result-container'), false, 'Expected D < 305 mm to be blocked');

    calc.setInput('eq-dist', '457');
    calc.setInput('sys-v', '20'); // > 15 kV
    calc.click('#calculate-btn');
    assert.equal(calc.isVisible('result-container'), false, 'Expected V > 15 kV to be blocked');
  });

  it('ARC-P0-001 & ARC-P1-002 Containment: restricts IE/I_arc/AFB/PPE outputs and step-by-step heuristic leaks', () => {
    calc.setInput('sys-v', '0.48');
    calc.setInput('sys-ibf', '25');
    calc.setInput('sys-t', '100');
    calc.selectOption('eq-config', 'VCB');
    calc.setInput('eq-gap', '32');
    calc.setInput('eq-dist', '457');
    calc.click('#calculate-btn');

    assert.equal(calc.isVisible('result-container'), true);
    assert.ok(calc.getText('res-ie').includes('RESTRICTED'), 'Expected IE output restricted');
    assert.ok(calc.getText('res-iarc').includes('RESTRICTED'), 'Expected I_arc output restricted');
    assert.ok(calc.getText('res-afb').includes('RESTRICTED'), 'Expected AFB output restricted');
    assert.ok(calc.getText('res-ppe').includes('RESTRICTED'), 'Expected PPE output restricted');
    const notice = calc.getText('.highlight-box p');
    assert.ok(notice.includes('SAFETY CONTAINMENT NOTICE'), 'Expected prominent containment notice');
    assert.ok(!notice.includes('follow IEEE 1584-2018'), 'Expected unsupported IEEE 1584-2018 compliance claim removed');

    const timeline = calc.getText('step-by-step-timeline');
    assert.ok(timeline.includes('RESTRICTED'), 'Expected step-by-step timeline restricted');
    assert.ok(!timeline.includes('Applied based on IEEE 1584-2018 tables'), 'Must not claim IEEE 1584-2018 tables applied');
    assert.ok(!timeline.includes('cal/cm²'), 'Must not leak unverified heuristic incident energy in steps');
  });

  it('ARC-P1-001 Fix: calculateShockBoundaries returns 0 mm below 50 V and Fixed-part boundaries for 480 V', () => {
    const lowV = calc.window.calculateShockBoundaries(0.024);
    assert.equal(lowV.limited_mm, 0);
    assert.equal(lowV.restricted_mm, 0);

    const v480 = calc.window.calculateShockBoundaries(0.48);
    assert.equal(v480.limited_mm, 1000);
    assert.equal(v480.restricted_mm, 300);
  });

  it.skip('REVIEW REQUIRED: IEEE 1584-2018 independent benchmark comparison (licensed IEEE 1584-2018 equations not implemented)', () => {});
});
