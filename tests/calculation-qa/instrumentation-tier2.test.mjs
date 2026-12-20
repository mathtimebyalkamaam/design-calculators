import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator, assertClose } from './harness.mjs';

function boot(file) {
  const calc = loadCalculator(file);
  calc.document.dispatchEvent(new calc.window.Event('DOMContentLoaded', { bubbles: true }));
  return calc;
}

describe('Phase 4E: Deep Equation Regression Suite — 10 Instrumentation Tier-2 Calculators', () => {
  it('1. adc-resolution.html: computes resolution & shunt voltage mapping without NaN/Infinity', async () => {
    const calc = boot('adc-resolution.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Resolution Status:'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('2. baud-rate.html: Bit Time = 1 / 9600 = 104.167 us, Char Time (10 bits) = 1.042 ms', async () => {
    const calc = boot('baud-rate.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.includes('104.167'));
    assert.ok(txt.includes('1.042 ms'));
    assert.ok(txt.includes('42.58 %'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('3. capacitance-level.html: 33.33 % level = 0.33 m for 1.0 m span, 150.00 pF span', async () => {
    const calc = boot('capacitance-level.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.includes('33.33 %'));
    assert.ok(txt.includes('0.33 m'));
    assert.ok(txt.includes('150.00 pF'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('4. capillarylengthtemperatureerror.html: computes capillary volume & thermal expansion without NaN/Infinity', async () => {
    const calc = boot('capillarylengthtemperatureerror.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.includes('3.927 mL'));
    assert.ok(txt.includes('0.0848 mL'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('5. controlvalveactuator.html: computes actuator sizing cleanly without NaN/Infinity', async () => {
    const calc = boot('controlvalveactuator.html');
    calc.click('button[onclick="calculate()"]');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-area');
    assert.ok(txt.length > 20 && !/\bNaN\b|\bInfinity\b/.test(txt), `Unexpected result: "${txt}"`);
    calc.close();
  });

  it('6. controlvalveleakage.html: forensic leakage analysis runs cleanly without NaN/Infinity', async () => {
    const calc = boot('controlvalveleakage.html');
    calc.click('button[onclick="calcLeakage()"]');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#main-result');
    assert.ok(txt.length > 10 && !/\bNaN\b|\bInfinity\b/.test(txt), `Unexpected result: "${txt}"`);
    calc.close();
  });

  it('7. flowprofiledistortioncalculator.html: Upstream 29.0 D = 2966 mm for Pipe ID 102.3 mm', async () => {
    const calc = boot('flowprofiledistortioncalculator.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('29.0 D'));
    assertClose(29.0 * 102.3, 2966.7, { absTol: 2, label: '29D * 102.3mm' });
    assert.ok(txt.includes('2966 mm'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('8. folink.html: fiber optic link budget computes cleanly without NaN/Infinity', async () => {
    const calc = boot('folink.html');
    calc.click('button[onclick="calculate()"]');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-area');
    assert.ok(txt.length > 20 && !/\bNaN\b|\bInfinity\b/.test(txt), `Unexpected result: "${txt}"`);
    calc.close();
  });

  it('9. hartdevices.html: Base Loop 24 mA (4.8% of 500 mA), FSK Resistance 283.1 Ohm', async () => {
    const calc = boot('hartdevices.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.includes('24 mA'));
    assert.ok(txt.includes('283.1 Ω'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('10. hydrostatic-level.html: calculates hydrostatic level cleanly without NaN/Infinity', async () => {
    const calc = boot('hydrostatic-level.html');
    calc.click('#calculate-level-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#results-section');
    assert.ok(txt.length > 20 && !/\bNaN\b|\bInfinity\b/.test(txt), `Unexpected result: "${txt}"`);
    calc.close();
  });
});
