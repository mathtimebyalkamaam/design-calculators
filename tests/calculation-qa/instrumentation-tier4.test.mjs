import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator } from './harness.mjs';

function boot(file) {
  const calc = loadCalculator(file);
  calc.document.dispatchEvent(new calc.window.Event('DOMContentLoaded', { bubbles: true }));
  return calc;
}

describe('Phase 4J: Remaining Instrumentation Calculators Regression Suite (15 Calculators)', () => {
  it('1. orifice-plate.html: calculates orifice flow cleanly without NaN/Infinity', async () => {
    const calc = boot('orifice-plate.html');
    calc.click('#calculate-flow-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.length > 20 && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('2. rtd-tc-conversion.html: converts RTD/TC temperature cleanly without NaN/Infinity', async () => {
    const calc = boot('rtd-tc-conversion.html');
    calc.click('#calculate-conversion-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.length > 20 && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('3. snr-calculator.html: P_signal=2e-2 / P_noise=2e-8 = 1e6 (60.00 dB)', async () => {
    const calc = boot('snr-calculator.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.includes('60.00 dB') && txt.includes('1.000e+6'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('4. staticheadcal.html: LRV 500 mmH2O (49.0 mbar), URV 2500 mmH2O (245.2 mbar), Span 2000.0 mmH2O', async () => {
    const calc = boot('staticheadcal.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('500.0') && txt.includes('2500.0') && txt.includes('2000.0'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('5. temperaturesensorlag.html: Well Envelope tau1 = 11.90 s without NaN/Infinity', async () => {
    const calc = boot('temperaturesensorlag.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('11.90 s') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('6. tempsensorresponse.html: tau=3.27 s, t90=7.51 s (tau*ln10), t99=16.34 s', async () => {
    const calc = boot('tempsensorresponse.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('3.27 s') && txt.includes('7.51 s') && txt.includes('16.34 s'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('7. thermocouplecjccalculator.html: Corrected 338.96 C (+/- 2.54 C) without NaN/Infinity', async () => {
    const calc = boot('thermocouplecjccalculator.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('338.96 °C') && txt.includes('2.54 °C'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('8. thermocoupleextensioncable.html: KX Grade (105 C, Chromel) without NaN/Infinity', async () => {
    const calc = boot('thermocoupleextensioncable.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('KX') && txt.includes('105°C'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('9. turndown.html: calibrated span & turndown ratio without NaN/Infinity', async () => {
    const calc = boot('turndown.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Turndown Ratio Analysis Results') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('10. ultrasoniclevel.html: Footprint Dia 1.80 m, Safety Margin 33.2 dB without NaN/Infinity', async () => {
    const calc = boot('ultrasoniclevel.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('1.80 m') && txt.includes('33.2 dB'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('11. valvecavitationcalculator.html: SUBCRITICAL (SAFE), Sigma = 4.99 (> 2.0) without NaN/Infinity', async () => {
    const calc = boot('valvecavitationcalculator.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('SUBCRITICAL (SAFE)') && txt.includes('4.99'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('12. vibrationtransmitter.html: 4.500 mm/s RMS = 0.177 in/s RMS without NaN/Infinity', async () => {
    const calc = boot('vibrationtransmitter.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('4.500') && txt.includes('0.177'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('13. wetlegdensitycompensation.html: True Level 59.69%, Indicated 64.63%, Error +4.93%', async () => {
    const calc = boot('wetlegdensitycompensation.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('59.69%') && txt.includes('64.63%') && txt.includes('+4.93%'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('14. wirelesshart.html: Coverage Area 200*150 = 30000.00 m2 without vis ReferenceError', async () => {
    const calc = boot('wirelesshart.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('30000.00') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('15. zoneclassificationhelper.html: Zone 2, Choked Gas Release 0.351 g/s without MathJax TypeError', async () => {
    const calc = boot('zoneclassificationhelper.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.includes('Zone 2') && txt.includes('0.351'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });
});
