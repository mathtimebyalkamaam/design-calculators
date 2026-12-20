import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator } from './harness.mjs';

function boot(file) {
  const calc = loadCalculator(file);
  calc.document.dispatchEvent(new calc.window.Event('DOMContentLoaded', { bubbles: true }));
  return calc;
}

describe('Phase 4H: Remaining Electrical Calculators Regression Suite (13 Calculators)', () => {
  it('1. neutral-earth-fault-current.html: calculates fault current without NaN/Infinity', async () => {
    const calc = boot('neutral-earth-fault-current.html');
    calc.click('#calculate-fault-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.length > 20 && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('2. pcbtrace.html: IPC-2221 calculation runs cleanly without ChartDataLabels ReferenceError', async () => {
    const calc = boot('pcbtrace.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const mainTxt = calc.document.getElementById('res-main').innerText || calc.getText('#res-main');
    const val1 = calc.document.getElementById('val-1').innerText || calc.getText('#val-1');
    assert.ok(mainTxt.includes('mils') && val1.includes('Ω'), `Unexpected result: "${mainTxt}" / "${val1}"`);
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(mainTxt + val1));
    calc.close();
  });

  it('3. powertriangletool.html: P, Q, S, PF calculation runs cleanly without NaN/Infinity', async () => {
    const calc = boot('powertriangletool.html');
    calc.click('button[onclick="calcTriangle()"]');
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#main-result');
    assert.ok(txt.includes('Real Power') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('4. skindepth.html: Levasseur skin depth & Rac/Rdc without NaN/Infinity', async () => {
    const calc = boot('skindepth.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('0.2601 mΩ') && txt.includes('0.2605 mΩ'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('5. solarcable.html: NEC 690 / IEC 60364 string cable sizing runs cleanly', async () => {
    const calc = boot('solarcable.html');
    calc.click(`button[onclick="calcCable('string')"]`);
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#main-result');
    assert.ok(txt.includes('Recommended Minimum Cable Size') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('6. solarpvarray.html: 24 max panels, 8 min panels, 2 strings without NaN/Infinity', async () => {
    const calc = boot('solarpvarray.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('24') && txt.includes('8'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('7. symmetricalcomponents.html: VUF 0.00% Balanced without NaN/Infinity', async () => {
    const calc = boot('symmetricalcomponents.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('0.00%'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('8. systemxrcalculator.html: X/R = 10.40, tau = 33.11 ms without NaN/Infinity', async () => {
    const calc = boot('systemxrcalculator.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('10.40') && txt.includes('33.11 ms'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('9. transformerinrush.html: ANSI 50 = 3480 A, ANSI 51 = 200 A without NaN/Infinity', async () => {
    const calc = boot('transformerinrush.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('3480 A') && txt.includes('200 A'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('10. transmissionline.html: nominal pi Vs = 244.99 kV, Efficiency = 94.97% without NaN/Infinity', async () => {
    const calc = boot('transmissionline.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('244.99 kV') && txt.includes('94.97 %'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('11. unit-converter.html: converts electrical units without NaN/Infinity', async () => {
    const calc = boot('unit-converter.html');
    calc.click('#convert-btn');
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Conversion Result') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('12. vfd-selection.html: VFD selection completes without NaN/Infinity', async () => {
    const calc = boot('vfd-selection.html');
    calc.click('#calculate-vfd-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('VFD Selection Results') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('13. industriallighting.html: Quick lumen-method estimate (Area 150.0 m2) runs cleanly', async () => {
    const calc = boot('industriallighting.html');
    calc.click('button[onclick="calcQuick()"]');
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#main-result');
    assert.ok(txt.includes('150.0') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });
});
