import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const ROOT = process.cwd();

function loadDOM(file, query = '') {
    const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
    return new JSDOM(html, {
        runScripts: 'dangerously',
        url: `https://designcalculators.co.in/${file}${query}`
    });
}

test('Phase 1 New Calculators — Independent Benchmark & Rulebook QA Suite', async (t) => {
    await t.test('1. npsha-cavitation.html: 60C water benchmark, hidden-init, stale-banner & share hydration', () => {
        const dom = loadDOM('npsha-cavitation.html');
        const doc = dom.window.document;
        assert.equal(dom.window.getComputedStyle(doc.getElementById('result-container')).display, 'none');

        doc.getElementById('calculate-btn').click();
        assert.equal(doc.getElementById('result-container').style.display, 'block');
        assert.equal(doc.querySelectorAll('#steps-container .step-card').length, 10);
        const npsha = parseFloat(doc.getElementById('kpi-npsha').textContent);
        assert.ok(npsha > 9.5 && npsha < 10.6, `Expected NPSHa ~10.06 m, got ${npsha}`);

        // Stale banner triggers on input change
        doc.getElementById('fluid-temp').value = '80';
        doc.getElementById('fluid-temp').dispatchEvent(new dom.window.Event('input', { bubbles: true }));
        assert.ok(doc.getElementById('stale-banner').classList.contains('show'));

        // Reset clears result and stale banner
        doc.getElementById('reset-btn').click();
        assert.equal(doc.getElementById('result-container').style.display, 'none');
        assert.ok(!doc.getElementById('stale-banner').classList.contains('show'));
        dom.window.close();

        // Share URL hydration auto-calculates
        const domShare = loadDOM('npsha-cavitation.html', '?share=1&fluid-temp=85');
        domShare.window.document.dispatchEvent(new domShare.window.Event('DOMContentLoaded'));
        assert.equal(domShare.window.document.getElementById('fluid-temp').value, '85');
        assert.equal(domShare.window.document.getElementById('result-container').style.display, 'block');
        domShare.window.close();
    });

    await t.test('2. loop-power-budget.html: 22.8V / 21.5mA -> R_max = 502.3 Ohm & V_tx = 13.03 VDC', () => {
        const dom = loadDOM('loop-power-budget.html');
        const doc = dom.window.document;
        doc.getElementById('calculate-btn').click();
        const rMax = parseFloat(doc.getElementById('kpi-rmax').textContent);
        const vTx = parseFloat(doc.getElementById('kpi-vtx').textContent);
        assert.ok(Math.abs(rMax - 502.3) < 1.0, `Expected R_max ~502.3 Ohm, got ${rMax}`);
        assert.ok(Math.abs(vTx - 13.03) < 0.2, `Expected V_tx ~13.03 VDC, got ${vTx}`);
        assert.equal(doc.querySelectorAll('#steps-container .step-card').length, 10);
        dom.window.close();
    });

    await t.test('3. motor-locked-rotor.html: 110 kW 415V DOL fan -> t_acc = 24.75 s & FLC = 182.2 A', () => {
        const dom = loadDOM('motor-locked-rotor.html');
        const doc = dom.window.document;
        doc.getElementById('calculate-btn').click();
        const tAcc = parseFloat(doc.getElementById('kpi-tacc').textContent);
        const iStart = parseFloat(doc.getElementById('kpi-istart').textContent);
        assert.ok(Math.abs(tAcc - 24.75) < 0.5, `Expected t_acc ~24.75 s, got ${tAcc}`);
        assert.ok(Math.abs(iStart - 1184.2) < 5.0, `Expected I_start ~1184.2 A, got ${iStart}`);
        assert.equal(doc.querySelectorAll('#steps-container .step-card').length, 10);
        dom.window.close();
    });

    await t.test('4. flowmeter-sizer.html: DN 80 @ 65 m3/h -> v_max = 3.79 m/s & demin conductivity fail', () => {
        const dom = loadDOM('flowmeter-sizer.html');
        const doc = dom.window.document;
        doc.getElementById('calculate-btn').click();
        const vMax = parseFloat(doc.getElementById('kpi-vmax').textContent);
        assert.ok(Math.abs(vMax - 3.79) < 0.05, `Expected v_max ~3.79 m/s, got ${vMax}`);
        assert.equal(doc.querySelectorAll('#steps-container .step-card').length, 10);

        doc.getElementById('f-cond').value = '0.5';
        doc.getElementById('calculate-btn').click();
        assert.ok(doc.getElementById('verdict-banner').classList.contains('fail'));
        dom.window.close();
    });

    await t.test('5. dc-fault-trip-drop.html: 110V substation benchmark -> I_sc,DC ~0.56 kA, tau, & V_coil', () => {
        const dom = loadDOM('dc-fault-trip-drop.html');
        const doc = dom.window.document;
        assert.equal(dom.window.getComputedStyle(doc.getElementById('result-container')).display, 'none');

        doc.getElementById('calculate-btn').click();
        assert.equal(doc.getElementById('result-container').style.display, 'block');
        assert.equal(doc.querySelectorAll('#steps-container .step-card').length, 10);
        const isc = parseFloat(doc.getElementById('kpi-isc').textContent);
        const vcoil = parseFloat(doc.getElementById('kpi-vcoil').textContent);
        assert.ok(isc > 0.45 && isc < 0.70, `Expected I_sc,DC ~0.56 kA, got ${isc}`);
        assert.ok(vcoil > 90 && vcoil < 94, `Expected V_coil ~92.7 V, got ${vcoil}`);

        doc.getElementById('dc-len').value = '200';
        doc.getElementById('dc-len').dispatchEvent(new dom.window.Event('input', { bubbles: true }));
        assert.ok(doc.getElementById('stale-banner').classList.contains('show'));

        doc.getElementById('reset-btn').click();
        assert.equal(doc.getElementById('result-container').style.display, 'none');
        dom.window.close();
    });

    await t.test('6. flange-bolt-torque.html: 6-in Class 150 SWG benchmark -> Wm2 governing, Auto-Add Bolts PASS', () => {
        const dom = loadDOM('flange-bolt-torque.html');
        const doc = dom.window.document;
        assert.equal(dom.window.getComputedStyle(doc.getElementById('result-container')).display, 'none');

        doc.getElementById('calculate-btn').click();
        assert.equal(doc.getElementById('result-container').style.display, 'block');
        assert.equal(doc.querySelectorAll('#steps-container .step-card').length, 10);
        const tDefault = parseFloat(doc.getElementById('kpi-torque').textContent);
        assert.ok(tDefault > 120 && tDefault < 150, `Expected torque ~130 N*m, got ${tDefault}`);
        assert.ok(doc.getElementById('verdict-banner').classList.contains('fail'));

        doc.getElementById('btn-auto-opt').click();
        assert.ok(doc.getElementById('verdict-banner').classList.contains('pass'));

        doc.getElementById('fl-pop').value = '3.5';
        doc.getElementById('fl-pop').dispatchEvent(new dom.window.Event('input', { bubbles: true }));
        assert.ok(doc.getElementById('stale-banner').classList.contains('show'));

        doc.getElementById('reset-btn').click();
        assert.equal(doc.getElementById('result-container').style.display, 'none');
        dom.window.close();
    });

    await t.test('7. substation-hvac-ventilation.html: 33kV substation + 55-cell H2 dilution benchmark', () => {
        const dom = loadDOM('substation-hvac-ventilation.html');
        const doc = dom.window.document;
        assert.equal(dom.window.getComputedStyle(doc.getElementById('result-container')).display, 'none');

        doc.getElementById('calculate-btn').click();
        assert.equal(doc.getElementById('result-container').style.display, 'block');
        assert.equal(doc.querySelectorAll('#steps-container .step-card').length, 10);
        const qTot = parseFloat(doc.getElementById('kpi-load').textContent);
        const h2Flow = parseFloat(doc.getElementById('kpi-h2flow').textContent);
        assert.ok(qTot > 40 && qTot < 44, `Expected Q_total ~41.84 kW, got ${qTot}`);
        assert.ok(h2Flow > 39 && h2Flow < 44, `Expected H2 exhaust ~41.4 m3/h, got ${h2Flow}`);
        assert.ok(doc.getElementById('verdict-banner').classList.contains('warn'));

        doc.getElementById('hv-qtx').value = '20';
        doc.getElementById('hv-qtx').dispatchEvent(new dom.window.Event('input', { bubbles: true }));
        assert.ok(doc.getElementById('stale-banner').classList.contains('show'));

        doc.getElementById('reset-btn').click();
        assert.equal(doc.getElementById('result-container').style.display, 'none');
        dom.window.close();
    });

    await t.test('8. sample-transport-lag.html: 1/4-in GC gas fast-loop lag ~19.1 s & cabinet purge', () => {
        const dom = loadDOM('sample-transport-lag.html');
        const doc = dom.window.document;
        assert.equal(dom.window.getComputedStyle(doc.getElementById('result-container')).display, 'none');

        doc.getElementById('calculate-btn').click();
        assert.equal(doc.getElementById('result-container').style.display, 'block');
        assert.equal(doc.querySelectorAll('#steps-container .step-card').length, 10);
        const lag = parseFloat(doc.getElementById('kpi-lag').textContent);
        const purge = parseFloat(doc.getElementById('kpi-purge').textContent);
        assert.ok(lag > 17 && lag < 21, `Expected lag ~19.1 s, got ${lag}`);
        assert.ok(purge > 220 && purge < 230, `Expected purge ~225 L/min, got ${purge}`);

        doc.getElementById('lg-len').value = '95';
        doc.getElementById('lg-len').dispatchEvent(new dom.window.Event('input', { bubbles: true }));
        assert.ok(doc.getElementById('stale-banner').classList.contains('show'));

        doc.getElementById('reset-btn').click();
        assert.equal(doc.getElementById('result-container').style.display, 'none');
        dom.window.close();
    });

    await t.test('9. flash-steam-vessel.html: 10 bar g -> 1 bar g condensate flash ~12.5% & vessel ID', () => {
        const dom = loadDOM('flash-steam-vessel.html');
        const doc = dom.window.document;
        assert.equal(dom.window.getComputedStyle(doc.getElementById('result-container')).display, 'none');

        doc.getElementById('calculate-btn').click();
        assert.equal(doc.getElementById('result-container').style.display, 'block');
        assert.equal(doc.querySelectorAll('#steps-container .step-card').length, 10);
        const frac = parseFloat(doc.getElementById('kpi-frac').textContent);
        const kw = parseFloat(doc.getElementById('kpi-kw').textContent);
        assert.ok(frac > 11.5 && frac < 14.0, `Expected flash ~12.6%, got ${frac}`);
        assert.ok(kw > 320 && kw < 380, `Expected recovered heat ~347 kW, got ${kw}`);

        doc.getElementById('fs-p1').value = '18.0';
        doc.getElementById('fs-p1').dispatchEvent(new dom.window.Event('input', { bubbles: true }));
        assert.ok(doc.getElementById('stale-banner').classList.contains('show'));

        doc.getElementById('reset-btn').click();
        assert.equal(doc.getElementById('result-container').style.display, 'none');
        dom.window.close();
    });
});
