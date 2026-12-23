/**
 * Shared PDF Engineering Report Generator for Design Calculators (designcalculators.co.in)
 * Renders website branding, selected inputs, calculated results, and PRELIMINARY footer.
 */
(function (global) {
  function cleanText(str) {
    return String(str || '').replace(/\s+/g, ' ').trim();
  }

  function collectInputs() {
    const rows = [];
    const form = document.querySelector('main form, .tool-container form, form');
    if (!form) return rows;
    const seen = new Set();
    form.querySelectorAll('input, select').forEach((el) => {
      if (el.type === 'hidden' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') return;
      if (el.offsetParent === null) return;
      const key = el.id || el.name;
      if (key && seen.has(key)) return;
      if (key) seen.add(key);

      let labelText = '';
      if (el.id) {
        const lbl = form.querySelector(`label[for="${CSS.escape(el.id)}"]`);
        if (lbl) labelText = cleanText(lbl.textContent);
      }
      if (!labelText) {
        const parentLbl = el.closest('.form-group')?.querySelector('label');
        if (parentLbl) labelText = cleanText(parentLbl.textContent);
      }
      if (!labelText) labelText = key || 'Parameter';

      let val = '';
      if (el.tagName === 'SELECT') {
        val = el.options[el.selectedIndex]?.text || el.value;
      } else if (el.type === 'checkbox' || el.type === 'radio') {
        if (!el.checked) return;
        val = el.value || 'Selected';
      } else {
        val = el.value;
      }
      if (cleanText(val) !== '') {
        rows.push([labelText, cleanText(val)]);
      }
    });
    return rows;
  }

  function collectResults() {
    const rows = [];
    const tableBody = document.getElementById('result-table-body') ||
      document.querySelector('#result-container .result-table tbody, #results-section .result-table tbody, .result-table tbody');
    if (tableBody) {
      tableBody.querySelectorAll('tr').forEach((tr) => {
        const cells = [...tr.querySelectorAll('th, td')].map((td) => cleanText(td.textContent));
        if (cells.length >= 2 && cells.some(Boolean)) {
          rows.push([cells[0], cells.slice(1).join(' | ')]);
        }
      });
    }
    if (rows.length === 0) {
      document.querySelectorAll('#calculation-steps .step-card, #calculation-steps .step-result, .result-card').forEach((el, idx) => {
        const txt = cleanText(el.textContent);
        if (txt) rows.push([`Result ${idx + 1}`, txt.slice(0, 220)]);
      });
    }
    return rows;
  }

  global.exportCalculatorPDF = function exportCalculatorPDF(opts = {}) {
    if (!global.jspdf || !global.jspdf.jsPDF) {
      alert('PDF library is still loading. Please try again in a moment.');
      return;
    }
    const results = collectResults();
    if (results.length === 0) {
      alert('Please run a calculation first before downloading the PDF report.');
      return;
    }

    const { jsPDF } = global.jspdf;
    const doc = new jsPDF('p', 'mm', 'a4');
    const title = opts.title || cleanText(document.querySelector('h1')?.textContent) || 'Engineering Calculation Report';
    const filename = opts.filename || 'Design_Calculators_Report.pdf';

    // Header
    doc.setFillColor(30, 58, 138);
    doc.rect(0, 0, 210, 24, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.text('Design Calculators — https://designcalculators.co.in', 14, 11);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.text(`${title}  |  Generated: ${new Date().toLocaleString()}`, 14, 18.5);

    let y = 32;
    const inputs = collectInputs();
    if (inputs.length > 0 && typeof doc.autoTable === 'function') {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(30, 58, 138);
      doc.text('1. Selected Inputs', 14, y);
      y += 4;
      doc.autoTable({
        startY: y,
        head: [['Input Parameter', 'Selected Value']],
        body: inputs,
        margin: { left: 14, right: 14 },
        theme: 'grid',
        styles: { fontSize: 8.5, cellPadding: 2.5 },
        headStyles: { fillColor: [30, 58, 138] }
      });
      y = doc.lastAutoTable.finalY + 10;
    }

    if (typeof doc.autoTable === 'function') {
      if (y > 240) {
        doc.addPage();
        y = 20;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(30, 58, 138);
      doc.text('2. Calculated Results', 14, y);
      y += 4;
      doc.autoTable({
        startY: y,
        head: [['Result Parameter', 'Calculated Value']],
        body: results,
        margin: { left: 14, right: 14 },
        theme: 'grid',
        styles: { fontSize: 8.5, cellPadding: 2.5 },
        headStyles: { fillColor: [16, 185, 129] }
      });
    }

    const totalPages = doc.internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(120);
      doc.setDrawColor(220, 226, 232);
      doc.line(14, 282, 196, 282);
      doc.text('PRELIMINARY — VERIFY AGAINST PROJECT STANDARDS | https://designcalculators.co.in', 14, 287);
      doc.text(`Page ${i} of ${totalPages}`, 196, 287, { align: 'right' });
    }

    doc.save(filename);
  };
})(window);
