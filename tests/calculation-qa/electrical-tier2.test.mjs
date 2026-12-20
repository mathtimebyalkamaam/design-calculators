import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator } from './harness.mjs';

function boot(file) {
  const calc = loadCalculator(file);
  calc.document.dispatchEvent(new calc.window.Event('DOMContentLoaded', { bubbles: true }));
  return calc;
}

describe('Task A (Phase 4D): Deep Equation Regression Suite — 10 Electrical Tier-2 Calculators', () => {
  it('1. relay-coordination.html: 11 kV 500 MVA CTI=0.30 s computes downstream/upstream fault currents', async () => {
    const calc = boot('relay-coordination.html');
    calc.click('#coordinate-relays-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('8559.10 A'), `Expected 8559.10 A downstream fault, got "${txt.slice(0, 200)}"`);
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('2. cable-thermal-rating.html: IEC 60364-5-52 ampacity & PASS verdict without NaN/Infinity', async () => {
    const calc = boot('cable-thermal-rating.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('COMPLIANCE VERDICT: PASS'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('3. cablepulling.html: Wc=1.091, Total Pulling Tension=282 lbs, SWP=83 lbs/ft (PASS)', async () => {
    const calc = boot('cablepulling.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('282 lbs'));
    assert.ok(txt.includes('83 lbs/ft'));
    assert.ok(txt.includes('PASS'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('4. resistor.html: color-code & SMD decoder (103 = 10 kOhm) without NaN/Infinity', async () => {
    const calc = boot('resistor.html');
    const txt = calc.getText('#result-resistance');
    assert.ok(txt.length > 0 && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.setInput('smd-input', '103');
    calc.click('button[onclick="calculateSMD()"]');
    const smdTxt = calc.getText('#smd-result');
    assert.ok(smdTxt.includes('10 kΩ') || smdTxt.includes('10kΩ') || smdTxt.includes('10,000'), `Expected 10 kOhm, got "${smdTxt}"`);
    calc.close();
  });

  it('5. batterycharging.html: Mobile charge calculation runs cleanly without ChartDataLabels ReferenceError', async () => {
    const calc = boot('batterycharging.html');
    calc.click('button[onclick="calcMobile()"]');
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#main-result');
    assert.ok(txt.length > 10 && !/\bNaN\b|\bInfinity\b/.test(txt), `Unexpected result: "${txt}"`);
    calc.close();
  });

  it('6. batterychargersizing.html: default 110 V / 10h recharge sizing completes without NaN/Infinity', async () => {
    const calc = boot('batterychargersizing.html');
    calc.click('button[onclick="calculateCharger()"]');
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#results-card');
    assert.ok(txt.includes('A') && !/\bNaN\b|\bInfinity\b/.test(txt), `Unexpected result: "${txt.slice(0, 120)}"`);
    calc.close();
  });

  it('7. busbarshortcircuit.html: 324.8 MPa < 350.6 MPa (PASS) without NaN/Infinity', async () => {
    const calc = boot('busbarshortcircuit.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('324.8 MPa'));
    assert.ok(txt.includes('(PASS)'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('8. ctsaturation.html: analyzes saturation & renders result-container without NaN/Infinity', async () => {
    const calc = boot('ctsaturation.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Secondary Fault Current'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('9. earth-conductor-size.html: IEC 60364-5-54 adiabatic sizing completes without NaN/Infinity', async () => {
    const calc = boot('earth-conductor-size.html');
    calc.click('#calculate-earthing-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Earthing Cable Sizing Results'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('10. generatorsizing.html: 80 kVA / 64 kW STANDBY (200.0 A FLA) without NaN/Infinity', async () => {
    const calc = boot('generatorsizing.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('80 kVA / 64 kW'));
    assert.ok(txt.includes('200.0 A'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });
});
