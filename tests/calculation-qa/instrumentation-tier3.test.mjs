import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator } from './harness.mjs';

function boot(file) {
  const calc = loadCalculator(file);
  calc.document.dispatchEvent(new calc.window.Event('DOMContentLoaded', { bubbles: true }));
  return calc;
}

describe('Phase 4I: Deep Equation Regression Suite — 15 Instrumentation Calculators', () => {
  it('1. impulse-pressure-drop.html: renders pressure drop results without NaN/Infinity', async () => {
    const calc = boot('impulse-pressure-drop.html');
    calc.click('#calculate-pressure-drop-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Pressure Drop Calculation Results') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('2. impulselinefreezing.html: Total Time (397 min) = Sensible (101 min) + Plateau (296 min)', async () => {
    const calc = boot('impulselinefreezing.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('101') && txt.includes('296') && txt.includes('397'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('3. instrument-range.html: LRL=0, URL=100, LRV=0, URV=100 -> Configuration is valid', async () => {
    const calc = boot('instrument-range.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.includes('Configuration is valid') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('4. junctionbox.html: 2 devices total (3.6 mA each) without NaN/Infinity', async () => {
    const calc = boot('junctionbox.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('2 devices total') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('5. loop-impedance.html: 4-20 mA voltage budget renders cleanly without NaN/Infinity', async () => {
    const calc = boot('loop-impedance.html');
    calc.click('#calculate-loop-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Loop Calculation Results') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('6. measurement.html: GUM uncertainty budget renders cleanly without NaN/Infinity', async () => {
    const calc = boot('measurement.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('GUM Methodology') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('7. ph-temp-comp.html: Compensated pH at 25.0 C = 7.00 without NaN/Infinity', async () => {
    const calc = boot('ph-temp-comp.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.includes('7.00') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('8. plc-pid-jitter-impact.html: Digital Delay 75.0 ms, Fs 10.0 Hz, Phase Lag -13.50 deg', async () => {
    const calc = boot('plc-pid-jitter-impact.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('75.0 ms') && txt.includes('10.0 Hz') && txt.includes('-13.50°'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('9. plcscantime.html: PLC scan time breakdown renders without NaN/Infinity', async () => {
    const calc = boot('plcscantime.html');
    calc.click('button[onclick="calculate()"]');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-area');
    assert.ok(txt.includes('Cycle Time Breakdown') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('10. power-supply-load.html: Continuous 0.02 A @ 24.0 VDC, Peak 0.03 A without NaN/Infinity', async () => {
    const calc = boot('power-supply-load.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.includes('0.02 A') && txt.includes('0.03 A'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('11. pressuretransmitteroverrange.html: Joukowsky surge +29.60 bar -> 69.60 bar peak (SAFE)', async () => {
    const calc = boot('pressuretransmitteroverrange.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('29.60') && txt.includes('69.60') && txt.includes('SAFE OPERATION'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('12. profibus.html: EN 50170 500 kbit/s Type A max trunk length = 400 m without NaN/Infinity', async () => {
    const calc = boot('profibus.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('400 m') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('13. rtdexcitationcurrentselection.html: Self-heating 0.0693 C, Resolution 0.1006 C, Mismatch 0.0659 C', async () => {
    const calc = boot('rtdexcitationcurrentselection.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('0.0693') && txt.includes('0.1006') && txt.includes('0.0659'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('14. rtdselfheating.html: Pt100 at 100 C -> R(t) = 138.505 Ohm without NaN/Infinity', async () => {
    const calc = boot('rtdselfheating.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('138.505') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('15. sealfluidzeroshift.html: Zero Shift 59.6 mmH2O (1.99% span) without NaN/Infinity', async () => {
    const calc = boot('sealfluidzeroshift.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('59.6') && txt.includes('1.99%'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });
});
