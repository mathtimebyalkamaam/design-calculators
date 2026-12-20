import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator } from './harness.mjs';

function boot(file) {
  const calc = loadCalculator(file);
  calc.document.dispatchEvent(new calc.window.Event('DOMContentLoaded', { bubbles: true }));
  return calc;
}

describe('Phase 4G: Deep Equation Regression Suite — 10 Electrical Tier-3 Calculators', () => {
  it('1. batterylife.html: 48V 100Ah = 4.80 kWh nominal capacity at 30% DoD', async () => {
    const calc = boot('batterylife.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('4.80 kWh'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('2. comm-cable-loss.html: Cat6 100 m @ 100 MHz -> 19.800 dB (LINK COMPLIANT)', async () => {
    const calc = boot('comm-cable-loss.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('LINK COMPLIANT'));
    assert.ok(txt.includes('19.800'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('3. earthingfaultsimulator.html: IEEE 80 GPR = 13132 V, Rg = 1.237 Ohm', async () => {
    const calc = boot('earthingfaultsimulator.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('13132 V'));
    assert.ok(txt.includes('1.237 Ω'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('4. equipment-relay.html: FLC 52.5 A, Pickup 65.6 A (1.25x), Trip Time 0.004 s', async () => {
    const calc = boot('equipment-relay.html');
    calc.click('#calc-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('52.5 A'));
    assert.ok(txt.includes('65.6 A'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('5. hvac-sizing.html: Room geometry & cooling load calculation without NaN/Infinity', async () => {
    const calc = boot('hvac-sizing.html');
    calc.click('#calculate-hvac-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('HVAC Sizing Results'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('6. lcresonancecalculator.html: Resonance stress sizing & IEEE Std 18 warning without NaN/Infinity', async () => {
    const calc = boot('lcresonancecalculator.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('6325 V'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('7. lighting-calulator.html: 10 m x 8 m = 80.00 m2 room area without NaN/Infinity', async () => {
    const calc = boot('lighting-calulator.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('80.00 m²'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('8. motor-efficiency.html: Motor efficiency summary renders cleanly without NaN/Infinity', async () => {
    const calc = boot('motor-efficiency.html');
    calc.click('#calculate-efficiency-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Calculation Summary'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('9. electricalresidentialload.html: Residential service load calculation runs cleanly', async () => {
    const calc = boot('electricalresidentialload.html');
    calc.click(`button[onclick="calcLoad('residential')"]`);
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#main-result');
    assert.ok(txt.length > 10 && !/\bNaN\b|\bInfinity\b/.test(txt), `Unexpected result: "${txt}"`);
    calc.close();
  });

  it('10. insulationresistance.html: Spot IR forensic analysis runs cleanly', async () => {
    const calc = boot('insulationresistance.html');
    calc.click('button[onclick="calcSpot()"]');
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#main-result');
    assert.ok(txt.length > 10 && !/\bNaN\b|\bInfinity\b/.test(txt), `Unexpected result: "${txt}"`);
    calc.close();
  });
});
