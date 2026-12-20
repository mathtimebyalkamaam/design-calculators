import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator, assertClose } from './harness.mjs';

function boot(file) {
  const calc = loadCalculator(file);
  calc.document.dispatchEvent(new calc.window.Event('DOMContentLoaded', { bubbles: true }));
  return calc;
}

describe('Phase 4B: Deep Equation Regression Suite — 10 Core Instrumentation Calculators', () => {
  it('1. valve-cv.html: Liquid sizing Subcritical flow (dP=15 psi < dP_choked=48.21 psi)', async () => {
    const calc = boot('valve-cv.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#results-section');
    assert.ok(txt.includes('Subcritical Liquid Flow'));
    assert.ok(txt.includes('15.00 psi'));
    assert.ok(txt.includes('48.21 psi'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('2. controlvalveauthority.html: computes authority cleanly without MathJax.typeset TypeError', async () => {
    const calc = boot('controlvalveauthority.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Authority'), `Expected Authority output, got "${txt.slice(0, 150)}"`);
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('3. controlvalvenoise.html: Gas Subsonic SPL = 83.2 dBA (< 85 dBA)', async () => {
    const calc = boot('controlvalvenoise.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.includes('83.2 dBA'));
    assert.ok(txt.includes('Acceptable (< 85 dBA)'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('4. dp-flow-conversion.html: Qm = rho * Qv (1000 * 2.0318 = 2031.76 kg/hr), Beta = 0.5000', async () => {
    const calc = boot('dp-flow-conversion.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    const qv = Number(txt.match(/Volumetric Flow Rate \(Operating\)\s*([0-9.]+)\s*m³/)[1]);
    const qm = Number(txt.match(/Mass Flow Rate\s*([0-9.]+)\s*kg\/hr/)[1]);
    assertClose(qm, qv * 1000, { relTol: 1e-3, label: 'Mass flow = rho * Qv' });
    assert.ok(txt.includes('0.5000'), 'Expected Beta = 0.5000');
    calc.close();
  });

  it('5. dp-level.html: computes level cleanly without NaN/Infinity', async () => {
    const calc = boot('dp-level.html');
    calc.click('#calculate-level-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.includes('Current Level:'), `Expected Current Level, got "${txt.slice(0, 120)}"`);
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('6. rtd-lead-comp.html: 4-wire Pt100 103.9000 Ohm -> ~10.0 degC with 0.0000 Ohm lead error', async () => {
    const calc = boot('rtd-lead-comp.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.includes('0.0000 Ω'));
    assert.ok(txt.includes('103.9000 Ω'));
    assert.ok(txt.includes('9.994 °C'));
    calc.close();
  });

  it('7. pid-tuning.html: FOPDT calculation renders Kc, Ti, Td without NaN/Infinity', async () => {
    const calc = boot('pid-tuning.html');
    calc.click('#calculate-tuning-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Proportional Gain (Kc):'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('8. intrinsic-safety.html: IEC 60079-11 50% rule & COMPLIANT loop check', async () => {
    const calc = boot('intrinsic-safety.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#results-section');
    assert.ok(txt.includes('COMPLIANT (All Checks Passed)'));
    assert.ok(txt.includes('50% Rule Applied'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('9. thermowell-wake.html: fs/fn = 69.29 / 487.11 = 0.142 (< 0.8 STABLE)', async () => {
    const calc = boot('thermowell-wake.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    const fsVal = Number(txt.match(/Wake Freq\.\s*fs\s*([0-9.]+)\s*Hz/)[1]);
    const fnVal = Number(txt.match(/Natural Freq\.\s*fn\s*([0-9.]+)\s*Hz/)[1]);
    const ratio = Number(txt.match(/fs\/fn ratio\s*([0-9.]+)/)[1]);
    assertClose(ratio, fsVal / fnVal, { absTol: 0.002, label: 'Thermowell fs/fn ratio' });
    assert.ok(txt.includes('STABLE'));
    calc.close();
  });

  it('10. gascompressibility.html: Fpv = 1/sqrt(Z) and rho_real = rho_ideal / Z', async () => {
    const calc = boot('gascompressibility.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    const Z = Number(txt.match(/Compressibility Factor \(Z\)\s*([0-9.]+)/)[1]);
    const Fpv = Number(txt.match(/Supercompressibility \(Fpv\)\s*([0-9.]+)/)[1]);
    const rhoReal = Number(txt.match(/Real Gas Density\s*([0-9.]+)/)[1]);
    const rhoIdeal = Number(txt.match(/Ideal Gas Density\s*([0-9.]+)/)[1]);
    assertClose(Fpv, 1 / Math.sqrt(Z), { relTol: 1e-3, label: 'Fpv = 1/sqrt(Z)' });
    assertClose(rhoReal, rhoIdeal / Z, { relTol: 1e-3, label: 'rho_real = rho_ideal / Z' });
    calc.close();
  });
});
