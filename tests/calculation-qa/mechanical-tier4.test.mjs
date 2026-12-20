import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loadCalculator } from './harness.mjs';

function boot(file) {
  const calc = loadCalculator(file);
  calc.document.dispatchEvent(new calc.window.Event('DOMContentLoaded', { bubbles: true }));
  return calc;
}

describe('Phase 4L: Final 18 Mechanical Calculators Regression Suite', () => {
  it('1. metalweight.html: renders weight estimation without NaN/Infinity', async () => {
    const calc = boot('metalweight.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Total Net Weight') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('2. momentofinertia.html: 100x200 mm rectangle Ix=6.667e+7 mm4, Iy=1.667e+7 mm4, Sx=6.667e+5 mm3', async () => {
    const calc = boot('momentofinertia.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('6.667e+7') && txt.includes('1.667e+7') && txt.includes('6.667e+5'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('3. nozzle-reinforcement.html: ASME Sec VIII Div 1 corroded thickness 10 - 1.5 = 8.500 mm', async () => {
    const calc = boot('nozzle-reinforcement.html');
    calc.click('#calculate-nozzle-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('8.500') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('3b. nozzle-reinforcement.html: t_r uses seamless E=1.0 when on welded seam (E1=0.85) and A41 counts both weld sides', async () => {
    const calc = boot('nozzle-reinforcement.html');
    calc.selectOption('#opening-location', 'seam');
    calc.setInput('#joint-efficiency-shell', 0.85);
    calc.click('#calculate-nozzle-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    const P = parseFloat(calc.document.getElementById('design-pressure').value);
    const ID_v = parseFloat(calc.document.getElementById('vessel-id').value);
    const CA_v = parseFloat(calc.document.getElementById('corrosion-allowance-vessel').value);
    const S = parseFloat(calc.document.getElementById('shell-material-allowable-stress').value);
    const OD_n = parseFloat(calc.document.getElementById('nozzle-od').value);
    const t_n_nom = parseFloat(calc.document.getElementById('nozzle-thickness-nom').value);
    const CA_n = parseFloat(calc.document.getElementById('corrosion-allowance-nozzle').value);
    const S_n = parseFloat(calc.document.getElementById('nozzle-material-allowable-stress').value);
    const F = parseFloat(calc.document.getElementById('correction-factor-f').value);
    const Wo = parseFloat(calc.document.getElementById('weld-leg-outer').value);
    const R_corr = ID_v / 2 + CA_v;
    const t_r_expected = (P * R_corr) / (S - 0.6 * P);
    const t_n = t_n_nom - CA_n;
    const d = OD_n - 2 * t_n;
    const fr1 = Math.min(1.0, S_n / S);
    const A_req_expected = d * t_r_expected * F + 2 * t_n * t_r_expected * F * (1 - fr1);
    const A41_expected = (Wo ** 2) * fr1;
    assert.ok(txt.includes(t_r_expected.toFixed(3)), `Expected seamless t_r=${t_r_expected.toFixed(3)} in output`);
    assert.ok(txt.includes(A_req_expected.toFixed(3)), `Expected A_req=${A_req_expected.toFixed(3)} in output`);
    assert.ok(txt.includes(A41_expected.toFixed(3)), `Expected two-sided A41=${A41_expected.toFixed(3)} in output`);
    calc.close();
  });

  it('4. nptbspthreadcalculator.html: thread lookup runs cleanly without NaN/Infinity', async () => {
    const calc = boot('nptbspthreadcalculator.html');
    calc.click('button[onclick="calcThread()"]');
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#main-result');
    assert.ok(txt.includes('Thread Specification') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('5. openchannelflow.html: weir discharge 304.5 L/s (4,827 GPM) without NaN/Infinity', async () => {
    const calc = boot('openchannelflow.html');
    calc.click('button[onclick="calcWeir()"]');
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#main-result');
    assert.ok(txt.includes('304.5 L/s') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('6. oring.html: G=4.80 mm, D=3.00 mm gland stack-up without NaN/Infinity', async () => {
    const calc = boot('oring.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('4.80 mm') && txt.includes('3.00 mm'));
    assert.ok(!/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('7. overall-heat-transfer.html: overall U-value calculation without NaN/Infinity', async () => {
    const calc = boot('overall-heat-transfer.html');
    calc.click('#calculate-u-value-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('1500.00') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('8. pipe-stress-flexibility.html: 10-step pipe stress analysis without NaN/Infinity', async () => {
    const calc = boot('pipe-stress-flexibility.html');
    calc.click('#calculate-pipe-stress-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Step-by-Step Design calculations') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('9. pipescheduletool.html: pipe schedule dimensions compute cleanly without NaN/Infinity', async () => {
    const calc = boot('pipescheduletool.html');
    calc.click('button[onclick="calcPipe()"]');
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#main-result');
    assert.ok(txt.includes('Pipe Specifications') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('10. shaft-power-torque.html: torsional sizing report renders cleanly without NaN/Infinity', async () => {
    const calc = boot('shaft-power-torque.html');
    calc.click('#calculate-shaft-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Sizing & Torsional Sizing Report') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('11. specific-heat-enthalpy.html: delta h = 1500.00 - 200.00 = 1300.00 kJ/kg', async () => {
    const calc = boot('specific-heat-enthalpy.html');
    calc.click('#calculate-enthalpy-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('1300.00') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('12. spring.html: Mean Coil Diameter D = 20 - 2.5 = 17.500 mm without NaN/Infinity', async () => {
    const calc = boot('spring.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 650));
    const txt = calc.getText('#result-container');
    const cleanTxt = txt.replace(/Infinity \(Unconditionally Stable\)/g, 'Unconditionally Stable');
    assert.ok(txt.includes('17.500 mm') && !/\bNaN\b|\bInfinity\b/.test(cleanTxt));
    calc.close();
  });

  it('13. steam-table.html: Saturated Vapor T_sat = 100.000 C without NaN/Infinity', async () => {
    const calc = boot('steam-table.html');
    calc.click('#calculate-steam-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('100.000') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('14. storage-tank-volume.html: computes tank volume cleanly without MathJax.typeset TypeError', async () => {
    const calc = boot('storage-tank-volume.html');
    calc.click('#calculate-volume-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Dynamic Tank Sizing') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('15. thermal-expansion.html: 10 m pipe thermal expansion without NaN/Infinity', async () => {
    const calc = boot('thermal-expansion.html');
    calc.click('#calculate-thermal-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('10 m') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('16. unit-converter-mechanical.html: 1.000000 Pa = 0.001000 kPa without NaN/Infinity', async () => {
    const calc = boot('unit-converter-mechanical.html');
    calc.click('#convert-btn');
    await new Promise(r => setTimeout(r, 200));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('0.001000 Kilopascal') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('17. vibrationanalysis.html: structural vibration analysis without NaN/Infinity', async () => {
    const calc = boot('vibrationanalysis.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Vibration Analysis Results') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });

  it('18. weldingstress.html: welding stress analysis without NaN/Infinity', async () => {
    const calc = boot('weldingstress.html');
    calc.click('#calculate-btn');
    await new Promise(r => setTimeout(r, 300));
    const txt = calc.getText('#result-container');
    assert.ok(txt.includes('Step-by-Step Welding Stress Analysis') && !/\bNaN\b|\bInfinity\b/.test(txt));
    calc.close();
  });
});
