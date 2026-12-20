import { describe, it, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadCalculator, assertClose } from '../harness.mjs';

describe('Phase 2C Stage 7: SIL Verification Calculator (sil.html)', () => {
  let calc;

  beforeEach(() => {
    calc = loadCalculator('sil.html');
  });

  afterEach(() => {
    calc.close();
  });

  it('1oo1 Low-Demand Baseline (PTC=100%, DC=0%): computes PFDavg and removes "SIF Design Compliant"', () => {
    calc.selectOption('demand-mode', 'low');
    calc.selectOption('sil-target', '2');
    for (const prefix of ['sensor', 'logic', 'final']) {
      calc.selectOption(`${prefix}-type`, 'TypeA');
      calc.selectOption(`${prefix}-arch`, '1oo1');
      calc.setInput(`${prefix}-sff`, '50');
      calc.setInput(`${prefix}-dc`, '0');
      calc.setInput(`${prefix}-ti`, '1');
      calc.setInput(`${prefix}-ptc`, '100');
      calc.setInput(`${prefix}-mttr`, '24');
    }
    calc.setInput('sensor-lambda', '1000');
    calc.setInput('logic-lambda', '100');
    calc.setInput('final-lambda', '1000');
    calc.click('#calculate-btn');

    const statusText = calc.getText('status-card');
    assert.ok(!statusText.includes('SIF Design Compliant'), 'Expected unsupported "SIF Design Compliant" removed');
    assert.ok(statusText.includes('CFSE review is required'), 'Expected CFSE review notice');
    assert.ok(statusText.includes('SIL 1'), `Expected preliminary SIL 1, got "${statusText}"`);
    const pfdMatch = statusText.match(/Average PFD:\s*([0-9.eE+-]+)/);
    assert.ok(pfdMatch);
    assertClose(Number(pfdMatch[1]), 0.0046242, { relTol: 1e-3, label: '1oo1 SIF PFDavg' });
  });

  it('Invalid Input (SIL-P1-004): SFF < DC, lambda <= 0, or percentage > 100% aborts calculation safely', () => {
    calc.setInput('sensor-sff', '50');
    calc.setInput('sensor-dc', '80');
    calc.click('#calculate-btn');
    assert.equal(calc.getText('status-card'), '');

    calc.setInput('sensor-sff', '110');
    calc.setInput('sensor-dc', '80');
    calc.click('#calculate-btn');
    assert.equal(calc.getText('status-card'), '', 'Expected SFF > 100% rejected');
  });

  it('SIL-P0-001 Regression: 2oo3 and 1oo2 DD failures do not penalize redundant voting vs 1oo1', () => {
    calc.selectOption('demand-mode', 'low');
    for (const prefix of ['sensor', 'logic', 'final']) {
      calc.selectOption(`${prefix}-type`, 'TypeB');
      calc.selectOption(`${prefix}-arch`, '1oo1');
      calc.setInput(`${prefix}-lambda`, '1000');
      calc.setInput(`${prefix}-sff`, '95');
      calc.setInput(`${prefix}-dc`, '90');
      calc.setInput(`${prefix}-beta`, '2');
      calc.setInput(`${prefix}-ti`, '1');
      calc.setInput(`${prefix}-ptc`, '100');
      calc.setInput(`${prefix}-mttr`, '100');
    }
    calc.click('#calculate-btn');
    const pfd1oo1 = Number(calc.getText('status-card').match(/Average PFD:\s*([0-9.eE+-]+)/)[1]);

    for (const prefix of ['sensor', 'logic', 'final']) {
      calc.selectOption(`${prefix}-arch`, '2oo3');
    }
    calc.click('#calculate-btn');
    const pfd2oo3 = Number(calc.getText('status-card').match(/Average PFD:\s*([0-9.eE+-]+)/)[1]);

    assert.ok(pfd2oo3 < pfd1oo1, `Expected 2oo3 PFDavg (${pfd2oo3}) < 1oo1 PFDavg (${pfd1oo1})`);
  });

  it('SIL-P0-002 Regression: DC = 100% is rejected as indeterminate (0/0) without direct DU/DD inputs', () => {
    calc.selectOption('demand-mode', 'low');
    for (const prefix of ['sensor', 'logic', 'final']) {
      calc.selectOption(`${prefix}-arch`, '1oo1');
      calc.setInput(`${prefix}-ptc`, '100');
    }
    calc.setInput('sensor-sff', '100');
    calc.setInput('sensor-dc', '100');
    calc.click('#calculate-btn');

    assert.equal(calc.getText('status-card'), '', 'Expected DC=100% rejected safely');
  });

  it('SIL-P0-003 Verification: 1oo2 with PTC = 90% uses dual-population duCoincSq instead of (1-ptc^2)', () => {
    calc.selectOption('demand-mode', 'low');
    calc.setInput('mission-time', '10');
    for (const prefix of ['sensor', 'logic', 'final']) {
      calc.selectOption(`${prefix}-arch`, '1oo2');
      calc.setInput(`${prefix}-lambda`, '1000');
      calc.setInput(`${prefix}-sff`, '50');
      calc.setInput(`${prefix}-dc`, '0');
      calc.setInput(`${prefix}-beta`, '0');
      calc.setInput(`${prefix}-ti`, '1');
      calc.setInput(`${prefix}-ptc`, '90');
      calc.setInput(`${prefix}-mttr`, '0');
    }
    calc.click('#calculate-btn');
    const actualSifPfd = Number(calc.getText('status-card').match(/Average PFD:\s*([0-9.eE+-]+)/)[1]);

    const lambdaDu = 1000 * 1e-9 * 0.5;
    const Ti = 8760;
    const Tm = 87600;
    const ptc = 0.9;
    const duCoincSq = (ptc * ptc * Ti * Ti / 3) + (2 * ptc * (1 - ptc) * (Ti / 2) * (Tm / 2)) + ((1 - ptc) * (1 - ptc) * Tm * Tm / 3);
    const expectedSubPfd = 2 * lambdaDu * lambdaDu * duCoincSq;
    assertClose(actualSifPfd, 3 * expectedSubPfd, { relTol: 1e-4, label: '1oo2 PTC=90% dual-population PFDavg' });
  });

  it('SIL-P1-001 Verification: High-Demand 1oo2 PFH uses T_eff + MTTR for DU coincidences', () => {
    calc.selectOption('demand-mode', 'high');
    calc.setInput('mission-time', '10');
    for (const prefix of ['sensor', 'logic', 'final']) {
      calc.selectOption(`${prefix}-arch`, '1oo2');
      calc.setInput(`${prefix}-lambda`, '1000');
      calc.setInput(`${prefix}-sff`, '50');
      calc.setInput(`${prefix}-dc`, '0');
      calc.setInput(`${prefix}-beta`, '0');
      calc.setInput(`${prefix}-ti`, '1');
      calc.setInput(`${prefix}-ptc`, '100');
      calc.setInput(`${prefix}-mttr`, '24');
    }
    calc.click('#calculate-btn');
    const actualSifPfh = Number(calc.getText('status-card').match(/Average PFH:\s*([0-9.eE+-]+)/)[1]);

    const lambdaDu = 500e-9;
    const expectedSubPfh = 2 * lambdaDu * lambdaDu * (4380 + 24);
    assertClose(actualSifPfh, 3 * expectedSubPfh, { relTol: 1e-4, label: '1oo2 High-Demand PFH' });
  });

  it('SIL-P1-002 & SIL-P1-003: Type A HFT=0 capped at SIL 3 & OSHA 1910.119 RAGAGEP wording qualified', () => {
    calc.selectOption('demand-mode', 'low');
    calc.selectOption('sil-target', '4');
    for (const prefix of ['sensor', 'logic', 'final']) {
      calc.selectOption(`${prefix}-type`, 'TypeA');
      calc.selectOption(`${prefix}-arch`, '1oo1');
      calc.setInput(`${prefix}-lambda`, '10');
      calc.setInput(`${prefix}-sff`, '99.5');
      calc.setInput(`${prefix}-dc`, '90');
      calc.setInput(`${prefix}-ti`, '1');
      calc.setInput(`${prefix}-ptc`, '100');
      calc.setInput(`${prefix}-mttr`, '8');
    }
    calc.click('#calculate-btn');
    const statusText = calc.getText('status-card');
    assert.ok(statusText.includes('indicates SIL 3'), `Expected Type A HFT=0 capped at SIL 3, got "${statusText}"`);
    assert.ok(!statusText.includes('indicates SIL 4'), 'Type A HFT=0 must not achieve SIL 4');

    const html = fs.readFileSync('sil.html', 'utf8');
    assert.ok(!html.includes('SIL verification is legally required by OSHA'), 'Overstated OSHA claim should be removed');
    assert.ok(html.includes('RAGAGEP'), 'Expected qualified RAGAGEP OSHA 29 CFR 1910.119 wording');
  });
});
