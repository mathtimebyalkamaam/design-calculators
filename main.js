document.addEventListener('DOMContentLoaded', () => {
    // --- COOKIE CONSENT & ADSENSE LOGIC START ---
    let cookieBanner = document.getElementById('cookie-banner');
    const consent = localStorage.getItem('cookieConsent');

    function updateGtagConsent(granted) {
        const val = granted ? 'granted' : 'denied';
        window.dataLayer = window.dataLayer || [];
        if (typeof window.gtag === 'function') {
            window.gtag('consent', 'update', {
                ad_storage: val,
                ad_user_data: val,
                ad_personalization: val,
                analytics_storage: val
            });
        }
    }

    // Function to load AdSense dynamically (currently inactive under Option B)
    function loadAdSense() {
        // Google AdSense (ca-pub-5936527763614780) is currently inactive for Core Web Vitals.
        return;
    }

    if (!cookieBanner && !consent && document.body) {
        cookieBanner = document.createElement('div');
        cookieBanner.id = 'cookie-banner';
        cookieBanner.className = 'cookie-banner';
        cookieBanner.setAttribute('role', 'region');
        cookieBanner.setAttribute('aria-label', 'Cookie consent');
        cookieBanner.innerHTML =
            '<p>We use cookies to analyze traffic and improve site experience. By clicking "Accept," you consent to our use of cookies. Read our <a href="/privacy-policy">Privacy Policy</a>.</p>' +
            '<div class="cookie-buttons">' +
            '<button type="button" id="decline-cookies" class="cookie-btn decline">Decline</button>' +
            '<button type="button" id="accept-cookies" class="cookie-btn accept">Accept</button>' +
            '</div>';
        document.body.appendChild(cookieBanner);
    }

    const acceptBtn = document.getElementById('accept-cookies');
    const declineBtn = document.getElementById('decline-cookies');

    if (consent === 'accepted') {
        updateGtagConsent(true);
        loadAdSense();
    } else if (consent === 'declined') {
        updateGtagConsent(false);
    } else if (cookieBanner) {
        cookieBanner.style.display = 'flex';
    }

    if (cookieBanner && acceptBtn && declineBtn) {
        acceptBtn.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'accepted');
            cookieBanner.style.display = 'none';
            updateGtagConsent(true);
            loadAdSense();
        });

        declineBtn.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'declined');
            cookieBanner.style.display = 'none';
            updateGtagConsent(false);
        });
    }
    // --- COOKIE CONSENT & ADSENSE LOGIC END ---

    // Theme Toggle
    const themeSwitch = document.getElementById('theme-switch');
    const body = document.body;
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme === 'dark-mode' || currentTheme === 'dark') {
        body.classList.add('dark-mode');
        if (themeSwitch) themeSwitch.checked = true;
    } else if (currentTheme === 'light-mode' || currentTheme === 'light') {
        body.classList.remove('dark-mode');
        if (themeSwitch) themeSwitch.checked = false;
    }

    if (themeSwitch) {
        themeSwitch.addEventListener('change', () => {
            if (themeSwitch.checked) {
                body.classList.add('dark-mode');
                localStorage.setItem('theme', 'dark-mode');
            } else {
                body.classList.remove('dark-mode');
                localStorage.setItem('theme', 'light-mode');
            }
        });
    }

    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinkItems = document.querySelectorAll('.nav-links a');

    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });

        // Close mobile menu when a link is clicked (Modified for Dropdowns)
        navLinkItems.forEach(link => {
            link.addEventListener('click', (e) => {
                // If it's a dropdown toggle and we are on mobile, toggle the dropdown instad of closing menu
                if (link.classList.contains('dropdown-toggle') && window.innerWidth <= 768) {
                    e.preventDefault();
                    link.parentElement.classList.toggle('active');
                    return; 
                }

                // Normal link behavior
                navLinks.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            if (question && !question.hasAttribute('onclick') && !item.hasAttribute('onclick')) {
                question.addEventListener('click', () => {
                    // Close other active items
                    faqItems.forEach(otherItem => {
                        if (otherItem !== item && otherItem.classList.contains('active')) {
                            otherItem.classList.remove('active');
                        }
                    });
                    // Toggle current item
                    item.classList.toggle('active');
                });
            }
        });
    }

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));


    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- SEARCH LOGIC START ---
    const searchInput = document.getElementById('toolSearch');
    const searchResultsContainer = document.getElementById('search-results');

    if (searchInput && searchResultsContainer) {
        // Collect all tool data from the visible topical silos
        // Collect all tool data from static DB (generated from sitemap)
        const allTools = window.TOOLS_DB || [];

        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();

            // Clear previous results
            searchResultsContainer.innerHTML = '';

            if (searchTerm.length === 0) {
                searchResultsContainer.classList.remove('active');
                return;
            }

            // Filter tools
            const filteredTools = allTools.filter(tool =>
                tool.name.toLowerCase().includes(searchTerm) ||
                tool.href.toLowerCase().includes(searchTerm)
            );

            if (filteredTools.length > 0) {
                filteredTools.forEach(tool => {
                    const resultItem = document.createElement('a');
                    resultItem.href = tool.href;
                    resultItem.className = `search-result-item ${tool.category}`;
                    resultItem.innerHTML = `
                        <i class="${tool.icon}"></i>
                        <div class="search-result-text">
                            <span class="result-name">${tool.name}</span>
                        </div>
                    `;
                    searchResultsContainer.appendChild(resultItem);
                });
                searchResultsContainer.classList.add('active');
            } else {
                const noResult = document.createElement('div');
                noResult.className = 'no-results-msg';
                noResult.textContent = 'No matching tools found.';
                searchResultsContainer.appendChild(noResult);
                searchResultsContainer.classList.add('active');
            }
        });

        // Close search results when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResultsContainer.contains(e.target)) {
                searchResultsContainer.classList.remove('active');
            }
        });

        // Open results again if input has focus and text
        searchInput.addEventListener('focus', () => {
            if (searchInput.value.trim().length > 0) {
                searchResultsContainer.classList.add('active');
            }
        });
    }
    // --- SEARCH LOGIC END ---
});

// --- UNIVERSAL ENGINEERING REPORT EXPORT & PRINT HELPERS ---
(function () {
    function cleanCellText(el) {
        if (!el) return '';
        const clone = el.cloneNode(true);
        clone.querySelectorAll('.tooltiptext, script, style').forEach(n => n.remove());
        return (clone.textContent || '').replace(/\s+/g, ' ').trim();
    }

    function escapeCsv(val) {
        const s = String(val == null ? '' : val).replace(/\r?\n/g, ' ').trim();
        return /[",]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }

    function isElementVisible(el) {
        if (!el || el.classList.contains('hidden')) return false;
        const style = window.getComputedStyle(el);
        return style.display !== 'none' && style.visibility !== 'hidden';
    }

    function findResultsRoot() {
        const selectors = ['#result-container', '#results-section', '.result-container', '#results-card'];
        for (const sel of selectors) {
            const el = document.querySelector(sel);
            if (el) return el;
        }
        return null;
    }

    function ensureExcelJS() {
        if (typeof window.ExcelJS !== 'undefined') return Promise.resolve(window.ExcelJS);
        if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent || '')) {
            return Promise.reject(new Error('JSDOM dry-run'));
        }
        return new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = 'https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js';
            s.onload = () => (typeof window.ExcelJS !== 'undefined' ? resolve(window.ExcelJS) : reject(new Error('ExcelJS unavailable')));
            s.onerror = () => reject(new Error('ExcelJS load failed'));
            document.head.appendChild(s);
        });
    }

    window.exportCalculationToCSV = function () {
        const resultsRoot = findResultsRoot();
        if (resultsRoot && !isElementVisible(resultsRoot)) {
            alert('Please run a calculation first before exporting results to CSV.');
            return;
        }

        const pageHeading = cleanCellText(document.querySelector('main h1, h1')) || document.title;
        const pageUrl = document.querySelector('link[rel="canonical"]')?.href || window.location.href.split('?')[0];
        const exportedAt = new Date().toISOString().replace('T', ' ').substring(0, 19);
        const promoRemark = 'Engineering Wisdom Ecosystem by Anil Sharma: Design Calculators (https://designcalculators.co.in) | Reliability Tools — MTBF, Weibull, FMEA & IEC 61508 (https://reliabilitytools.co.in) | Live Simulators — Real-Time Physics & Control Labs (https://livesimulators.com)';

        const inputScope = document.querySelector('main') || document.body;
        const inputRows = [];
        inputScope.querySelectorAll('input:not([type="hidden"]):not([type="button"]):not([type="submit"]), select').forEach(ctrl => {
            if (!isElementVisible(ctrl) || ctrl.id === 'toolSearch' || ctrl.id === 'theme-switch') return;
            let labelText = '';
            if (ctrl.id) {
                const lbl = inputScope.querySelector(`label[for="${CSS.escape(ctrl.id)}"]`);
                if (lbl) labelText = cleanCellText(lbl);
            }
            if (!labelText) {
                const group = ctrl.closest('.form-group, .input-group, .field-group');
                const lbl = group ? group.querySelector('label') : null;
                if (lbl) labelText = cleanCellText(lbl);
            }
            if (!labelText) labelText = ctrl.name || ctrl.id || '';
            if (!labelText) return;

            let valText = '';
            if (ctrl.tagName === 'SELECT') {
                valText = ctrl.options[ctrl.selectedIndex] ? ctrl.options[ctrl.selectedIndex].text.trim() : ctrl.value;
            } else if (ctrl.type === 'checkbox' || ctrl.type === 'radio') {
                if (!ctrl.checked) return;
                valText = ctrl.value || 'Checked';
            } else {
                valText = ctrl.value;
            }
            inputRows.push([labelText, valText]);
        });

        const scope = resultsRoot || document.querySelector('main') || document.body;
        const outputBlocks = [];
        let capturedOutputs = 0;

        scope.querySelectorAll('table').forEach(tbl => {
            const trs = tbl.querySelectorAll('tr');
            if (!trs.length) return;
            const tableRows = [];
            trs.forEach(tr => {
                const cells = Array.from(tr.querySelectorAll('th, td')).map(c => cleanCellText(c));
                if (cells.some(Boolean)) {
                    tableRows.push(cells);
                    capturedOutputs++;
                }
            });
            if (tableRows.length) outputBlocks.push({ title: '--- Calculation Results ---', rows: tableRows });
        });

        if (!capturedOutputs) {
            const metricSelectors = '.kpi-card, .metric-card, .res-card, .result-card, .result-item, .summary-item, .stat-card';
            const metricRows = [];
            scope.querySelectorAll(metricSelectors).forEach(card => {
                const lbl = cleanCellText(card.querySelector('.kpi-label, .metric-label, .res-label, .result-label, .label, h4, h5, strong'));
                const val = cleanCellText(card.querySelector('.kpi-value, .metric-value, .res-val, .res-value, .result-value, .value, span'));
                if (lbl && val && lbl !== val) metricRows.push([lbl, val]);
            });
            if (metricRows.length) {
                outputBlocks.push({ title: '--- Summary Metrics ---', rows: [['Metric', 'Value'], ...metricRows] });
                capturedOutputs += metricRows.length;
            }
        }

        if (!capturedOutputs && !inputRows.length) {
            alert('No calculation results are available to export yet.');
            return;
        }

        const slug = (window.location.pathname.split('/').pop() || 'calculation').replace(/\.html$/i, '') || 'calculation';

        const fallbackCsv = () => {
            const rows = [
                ['Website', 'Design Calculators (https://designcalculators.co.in)'],
                ['Calculation Report', pageHeading],
                ['Tool URL', pageUrl],
                ['Exported At', exportedAt],
                ['Ecosystem Remark', promoRemark],
                []
            ];
            if (inputRows.length) {
                rows.push(['--- Design Inputs ---', '']);
                rows.push(['Parameter', 'Value']);
                inputRows.forEach(r => rows.push(r));
                rows.push([]);
            }
            outputBlocks.forEach(blk => {
                rows.push([blk.title, '']);
                blk.rows.forEach(r => rows.push(r));
                rows.push([]);
            });
            const csvContent = '\uFEFF' + rows.map(r => r.map(escapeCsv).join(',')).join('\r\n');
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${slug}-calculation.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        };

        ensureExcelJS().then(async (ExcelJS) => {
            const wb = new ExcelJS.Workbook();
            wb.creator = 'Anil Sharma — Design Calculators';
            wb.company = 'Design Calculators (https://designcalculators.co.in)';
            const ws = wb.addWorksheet('Calculation Sheet');
            ws.columns = [{ width: 38 }, { width: 28 }, { width: 26 }, { width: 30 }];

            const r1 = ws.addRow(['Design Calculators — ' + pageHeading]);
            ws.mergeCells('A1:D1');
            r1.font = { bold: true, size: 13, color: { argb: 'FFFFFFFF' } };
            r1.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1E3A8A' } };
            r1.height = 24;

            const r2 = ws.addRow(['Website: Design Calculators', 'URL: ' + pageUrl, 'Author: Anil Sharma (25+ Yrs Exp.)', 'Exported: ' + exportedAt]);
            r2.font = { bold: true, size: 10, color: { argb: 'FF0F172A' } };
            r2.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE2E8F0' } };

            const r3 = ws.addRow([promoRemark]);
            ws.mergeCells('A3:D3');
            r3.font = { italic: true, size: 9.5, color: { argb: 'FF1E40AF' } };
            r3.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEFF6FF' } };
            r3.alignment = { wrapText: true };
            r3.height = 28;
            ws.addRow([]);

            if (inputRows.length) {
                const hdrIn = ws.addRow(['1. DESIGN INPUT PARAMETERS (Edit Blue Cells)', 'Value', 'Status']);
                ws.mergeCells('C' + hdrIn.number + ':D' + hdrIn.number);
                hdrIn.font = { bold: true, color: { argb: 'FFFFFFFF' } };
                hdrIn.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2563EB' } };
                inputRows.forEach(r => {
                    const row = ws.addRow([r[0], r[1], 'Editable Input']);
                    const valCell = row.getCell(2);
                    valCell.protection = { locked: false };
                    valCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFDBEAFE' } };
                    valCell.font = { bold: true, color: { argb: 'FF1E3A8A' } };
                });
                ws.addRow([]);
            }

            outputBlocks.forEach(blk => {
                const hdrOut = ws.addRow([blk.title.replace(/---/g, '').trim() + ' (Locked)', 'Value']);
                ws.mergeCells('B' + hdrOut.number + ':D' + hdrOut.number);
                hdrOut.font = { bold: true, color: { argb: 'FFFFFFFF' } };
                hdrOut.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF059669' } };
                blk.rows.forEach(r => {
                    const row = ws.addRow(r);
                    if (row.getCell(2)) row.getCell(2).font = { bold: true };
                });
                ws.addRow([]);
            });

            const rFoot = ws.addRow(['Remark & Ecosystem Promotion (Locked): ' + promoRemark + ' | Guidance only — verify against project codes.']);
            ws.mergeCells('A' + rFoot.number + ':D' + rFoot.number);
            rFoot.font = { italic: true, size: 9, color: { argb: 'FF475569' } };
            rFoot.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
            rFoot.alignment = { wrapText: true };
            rFoot.height = 30;

            await ws.protect('DC-AnilSharma-2026', {
                selectLockedCells: false,
                selectUnlockedCells: true,
                formatCells: false,
                formatColumns: false,
                formatRows: false,
                insertColumns: false,
                insertRows: false,
                deleteColumns: false,
                deleteRows: false
            });

            const buf = await wb.xlsx.writeBuffer();
            const blob = new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${slug}-calculation.xlsx`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }).catch(fallbackCsv);
    };

    window.printCalculationReport = function () {
        const resultsRoot = findResultsRoot();
        if (resultsRoot && !isElementVisible(resultsRoot)) {
            alert('Please run a calculation first before printing the report.');
            return;
        }
        window.print();
    };
})();

// --- GLOBAL NON-BLOCKING TOAST & QUICK SEARCH (Ctrl+K) ---
(function () {
    let toastStack = null;
    window.showSiteToast = function (msg, kind) {
        if (!document.body) return;
        if (!toastStack) {
            toastStack = document.createElement('div');
            toastStack.className = 'dc-toast-stack';
            toastStack.setAttribute('aria-live', 'polite');
            document.body.appendChild(toastStack);
        }
        const el = document.createElement('div');
        el.className = 'dc-toast' + (kind === 'warn' ? ' dc-toast-warn' : '');
        el.setAttribute('role', 'alert');
        const textSpan = document.createElement('span');
        textSpan.textContent = String(msg || '');
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'dc-toast-close';
        closeBtn.setAttribute('aria-label', 'Close notification');
        closeBtn.textContent = '×';
        closeBtn.addEventListener('click', () => el.remove());
        el.appendChild(textSpan);
        el.appendChild(closeBtn);
        toastStack.appendChild(el);
        setTimeout(() => {
            if (el.parentNode) el.remove();
        }, 5500);
    };

    window.alert = function (msg) {
        if (document.body) {
            window.showSiteToast(msg, 'warn');
        }
    };

    function ensureToolsDb(cb) {
        if (Array.isArray(window.TOOLS_DB) && window.TOOLS_DB.length) {
            cb(window.TOOLS_DB);
            return;
        }
        if (document.querySelector('script[data-dc-tools-db]')) {
            const check = setInterval(() => {
                if (Array.isArray(window.TOOLS_DB)) {
                    clearInterval(check);
                    cb(window.TOOLS_DB);
                }
            }, 50);
            return;
        }
        const s = document.createElement('script');
        s.src = '/tools_db.js?v=20261226d';
        s.setAttribute('data-dc-tools-db', '1');
        s.onload = () => cb(window.TOOLS_DB || []);
        s.onerror = () => cb([]);
        document.head.appendChild(s);
    }

    document.addEventListener('DOMContentLoaded', () => {
        const navMenu = document.querySelector('header .nav-menu, header .navbar');
        const themeToggle = document.querySelector('header .theme-toggle');
        if (navMenu && !document.querySelector('.dc-search-trigger')) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'dc-search-trigger';
            btn.setAttribute('aria-label', 'Search engineering calculators (Ctrl+K)');
            btn.innerHTML = '<i class="fas fa-search"></i><span>Search</span><kbd>Ctrl K</kbd>';
            if (themeToggle && themeToggle.parentNode) {
                themeToggle.parentNode.insertBefore(btn, themeToggle);
            } else {
                navMenu.appendChild(btn);
            }
            btn.addEventListener('click', openSearchModal);
        }

        let modal = null;
        let input = null;
        let list = null;
        let activeIdx = 0;
        let currentItems = [];

        function buildModal() {
            modal = document.createElement('div');
            modal.className = 'dc-search-modal';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.setAttribute('aria-label', 'Search Engineering Calculators');
            modal.innerHTML = `
                <div class="dc-search-dialog">
                    <div class="dc-search-head">
                        <i class="fas fa-search"></i>
                        <input type="text" class="dc-search-input" placeholder="Search 170+ calculators (e.g. pump head, cable sizing, valve cv)..." autocomplete="off">
                        <button type="button" class="dc-search-close">ESC</button>
                    </div>
                    <div class="dc-search-list"></div>
                </div>
            `;
            document.body.appendChild(modal);
            input = modal.querySelector('.dc-search-input');
            list = modal.querySelector('.dc-search-list');
            modal.querySelector('.dc-search-close').addEventListener('click', closeSearchModal);
            modal.addEventListener('click', (e) => {
                if (e.target === modal) closeSearchModal();
            });
            input.addEventListener('input', () => renderResults(input.value));
            input.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    if (currentItems.length) {
                        activeIdx = (activeIdx + 1) % currentItems.length;
                        highlightItem();
                    }
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    if (currentItems.length) {
                        activeIdx = (activeIdx - 1 + currentItems.length) % currentItems.length;
                        highlightItem();
                    }
                } else if (e.key === 'Enter' && currentItems[activeIdx]) {
                    e.preventDefault();
                    window.location.href = '/' + currentItems[activeIdx].href.replace(/^\//, '');
                } else if (e.key === 'Escape') {
                    closeSearchModal();
                }
            });
        }

        function highlightItem() {
            if (!list) return;
            const els = list.querySelectorAll('.dc-search-item');
            els.forEach((el, idx) => el.classList.toggle('active', idx === activeIdx));
            if (els[activeIdx]) els[activeIdx].scrollIntoView({ block: 'nearest' });
        }

        function renderResults(q) {
            if (!list) return;
            ensureToolsDb((tools) => {
                const term = String(q || '').toLowerCase().trim();
                const matches = term
                    ? tools.filter(t => t.name.toLowerCase().includes(term) || t.href.toLowerCase().includes(term) || (t.category || '').toLowerCase().includes(term)).slice(0, 20)
                    : tools.slice(0, 12);
                currentItems = matches;
                activeIdx = 0;
                list.innerHTML = '';
                if (!matches.length) {
                    const empty = document.createElement('div');
                    empty.className = 'dc-search-empty';
                    empty.textContent = 'No matching calculators found.';
                    list.appendChild(empty);
                    return;
                }
                matches.forEach((t, idx) => {
                    const a = document.createElement('a');
                    a.className = 'dc-search-item' + (idx === 0 ? ' active' : '');
                    a.href = '/' + t.href.replace(/^\//, '');
                    a.innerHTML = `<span class="dc-search-item-main"><i class="${t.icon || 'fas fa-calculator'}"></i><span></span></span><span class="dc-search-item-cat"></span>`;
                    a.querySelector('.dc-search-item-main span').textContent = t.name;
                    a.querySelector('.dc-search-item-cat').textContent = t.category || 'tool';
                    list.appendChild(a);
                });
            });
        }

        function openSearchModal() {
            if (!modal) buildModal();
            modal.classList.add('open');
            input.value = '';
            renderResults('');
            setTimeout(() => input.focus(), 20);
        }

        function closeSearchModal() {
            if (modal) modal.classList.remove('open');
        }

        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (modal && modal.classList.contains('open')) closeSearchModal();
                else openSearchModal();
            } else if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
                closeSearchModal();
            }
        });
    });
})();

// --- UNIVERSAL EXPORT TOOLBAR & SHAREABLE CALCULATION LINK ---
(function () {
    function collectInputState() {
        const scope = document.querySelector('main') || document.body;
        const state = {};
        scope.querySelectorAll('input[id], select[id], textarea[id]').forEach(el => {
            const id = el.id;
            if (!id || id === 'toolSearch' || id === 'theme-switch') return;
            const type = (el.type || '').toLowerCase();
            if (type === 'button' || type === 'submit' || type === 'reset' || type === 'password' || type === 'file') return;
            if (type === 'checkbox' || type === 'radio') {
                state[id] = Boolean(el.checked);
            } else {
                state[id] = el.value;
            }
        });
        return state;
    }

    function encodeStateBase64(obj) {
        const json = JSON.stringify(obj);
        const bytes = new TextEncoder().encode(json);
        let bin = '';
        bytes.forEach(b => { bin += String.fromCharCode(b); });
        return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }

    function decodeStateBase64(b64url) {
        const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
        const bin = atob(b64);
        const bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
        return JSON.parse(new TextDecoder().decode(bytes));
    }

    window.copyShareableCalculationLink = function () {
        try {
            const state = collectInputState();
            const url = new URL(window.location.href);
            url.searchParams.set('dc_state', encodeStateBase64(state));
            const finalUrl = url.toString();
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(finalUrl).then(() => {
                    if (window.showSiteToast) window.showSiteToast('Shareable calculation link copied to clipboard.');
                }).catch(() => fallbackCopy(finalUrl));
            } else {
                fallbackCopy(finalUrl);
            }
        } catch (err) {
            if (window.showSiteToast) window.showSiteToast('Could not generate share link for this page.', 'warn');
        }
    };

    function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand('copy');
            if (window.showSiteToast) window.showSiteToast('Shareable calculation link copied to clipboard.');
        } catch (_) {
            if (window.showSiteToast) window.showSiteToast('Copy failed. Please copy the URL from your address bar.', 'warn');
        }
        document.body.removeChild(ta);
    }

    window.copyEmbedWidgetCode = function () {
        try {
            const canonical = document.querySelector('link[rel="canonical"]')?.href || window.location.href.split('?')[0];
            const title = (document.querySelector('h1')?.textContent || document.title || 'Engineering Calculator').replace(/\s+/g, ' ').trim();
            const snippet = `<iframe src="${canonical}" title="${title}" width="100%" height="780" style="border:1px solid #e2e8f0;border-radius:12px;" loading="lazy"></iframe>\n<p style="font-size:12px;text-align:center;">Powered by <a href="${canonical}" target="_blank" rel="noopener">Design Calculators — ${title}</a></p>`;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(snippet).then(() => {
                    if (window.showSiteToast) window.showSiteToast('Embed iframe + attribution link copied to clipboard.');
                }).catch(() => fallbackCopy(snippet));
            } else {
                fallbackCopy(snippet);
            }
        } catch (_) {
            if (window.showSiteToast) window.showSiteToast('Could not generate embed code.', 'warn');
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        // 1. Restore calculation inputs if dc_state OR matching ?inputId=value query params are present
        let restoredFromUrl = false;
        try {
            const params = new URLSearchParams(window.location.search);
            const rawState = params.get('dc_state');
            if (rawState) {
                const state = decodeStateBase64(rawState);
                Object.keys(state).forEach(id => {
                    const el = document.getElementById(id);
                    if (!el) return;
                    const type = (el.type || '').toLowerCase();
                    if (type === 'checkbox' || type === 'radio') {
                        el.checked = Boolean(state[id]);
                    } else {
                        el.value = state[id];
                    }
                    el.dispatchEvent(new Event('change', { bubbles: true }));
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    restoredFromUrl = true;
                });
            } else {
                params.forEach((val, key) => {
                    if (key === 'utm_source' || key === 'utm_medium' || key === 'utm_campaign') return;
                    const el = document.getElementById(key);
                    if (!el || !/^(INPUT|SELECT|TEXTAREA)$/i.test(el.tagName)) return;
                    const type = (el.type || '').toLowerCase();
                    if (type === 'checkbox' || type === 'radio') {
                        el.checked = (val === '1' || val === 'true');
                    } else {
                        el.value = val;
                    }
                    el.dispatchEvent(new Event('change', { bubbles: true }));
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    restoredFromUrl = true;
                });
            }
            if (restoredFromUrl) {
                if (window.showSiteToast) window.showSiteToast('Shared calculation inputs loaded.');
                const calcBtn = document.querySelector('#calculate-btn, button[id*="calc" i], button[type="submit"], .calculate-btn');
                if (calcBtn) setTimeout(() => calcBtn.click(), 80);
            }
        } catch (_) {}

        // 2. Append Copy Share Link & Embed Tool to existing export bars or inject full bar into result containers
        const existingBar = document.querySelector('.export-actions-bar, .export-buttons');
        if (existingBar) {
            if (!existingBar.querySelector('.btn-share-link')) {
                const shareBtn = document.createElement('button');
                shareBtn.type = 'button';
                shareBtn.className = 'btn-share-link';
                shareBtn.innerHTML = '<i class="fas fa-link"></i> Copy Share Link';
                shareBtn.addEventListener('click', window.copyShareableCalculationLink);
                existingBar.appendChild(shareBtn);
            }
            if (!existingBar.querySelector('.btn-embed-tool')) {
                const embedBtn = document.createElement('button');
                embedBtn.type = 'button';
                embedBtn.className = 'btn-embed-tool';
                embedBtn.innerHTML = '<i class="fas fa-code"></i> Embed Tool';
                embedBtn.addEventListener('click', window.copyEmbedWidgetCode);
                existingBar.appendChild(embedBtn);
            }
            return;
        }

        const resultRoot = document.querySelector('#result-container, #results-section, .result-container, #results-card');
        if (resultRoot && !resultRoot.querySelector('.export-actions-bar')) {
            const bar = document.createElement('div');
            bar.className = 'export-actions-bar';
            bar.innerHTML =
                '<button type="button" class="btn-export-csv" onclick="exportCalculationToCSV()"><i class="fas fa-file-csv"></i> Export CSV / Excel</button>' +
                '<button type="button" class="btn-print-sheet" onclick="printCalculationReport()"><i class="fas fa-print"></i> Print Official Sheet</button>' +
                '<button type="button" class="btn-share-link" onclick="copyShareableCalculationLink()"><i class="fas fa-link"></i> Copy Share Link</button>' +
                '<button type="button" class="btn-embed-tool" onclick="copyEmbedWidgetCode()"><i class="fas fa-code"></i> Embed Tool</button>';
            const firstHeading = resultRoot.querySelector('h2, h3');
            if (firstHeading && firstHeading.parentNode === resultRoot) {
                firstHeading.insertAdjacentElement('afterend', bar);
            } else {
                resultRoot.insertAdjacentElement('afterbegin', bar);
            }
        }

        // 3. Inject a Reset button on calculator forms/cards that lack one
        try {
            const calcForm = document.querySelector('.calculator-form form, .calc-container form, form[id*="calc" i], form[id*="form" i]') || document.querySelector('.calculator-form, .calc-container');
            if (calcForm && !calcForm.querySelector('button[type="reset"], [id*="reset" i], [class*="reset" i], [onclick*="reset" i]')) {
                const calcBtn = calcForm.querySelector('#calculate-btn, button[id*="calc" i], button[type="submit"], .calculate-btn, .btn-primary');
                if (calcBtn && calcBtn.parentNode) {
                    const resetBtn = document.createElement('button');
                    resetBtn.type = 'button';
                    resetBtn.className = 'btn-reset-form';
                    resetBtn.innerHTML = '<i class="fas fa-undo"></i> Reset';
                    resetBtn.addEventListener('click', () => {
                        calcForm.querySelectorAll('input, select, textarea').forEach((el) => {
                            if (el.type === 'checkbox' || el.type === 'radio') {
                                el.checked = el.defaultChecked;
                            } else if (el.tagName === 'SELECT') {
                                Array.from(el.options).forEach((opt) => {
                                    opt.selected = opt.defaultSelected;
                                });
                            } else if (el.type !== 'button' && el.type !== 'submit' && el.type !== 'reset') {
                                el.value = el.defaultValue;
                            }
                        });
                        const res = document.querySelector('#result-container, #results-section, .result-container, #results-card');
                        if (res) res.style.display = 'none';
                        if (window.showSiteToast) window.showSiteToast('Inputs reset to defaults.');
                    });
                    calcBtn.insertAdjacentElement('afterend', resetBtn);
                }
            }
        } catch (_) {}
    });

    // Safe MathJax fallback: only stub after window load if MathJax CDN failed/blocked
    window.addEventListener('load', function () {
        if (typeof window.MathJax === 'undefined') {
            window.MathJax = {};
        }
        if (typeof window.MathJax.typesetPromise !== 'function') {
            window.MathJax.typesetPromise = function () { return Promise.resolve(); };
        }
        if (typeof window.MathJax.typeset !== 'function') {
            window.MathJax.typeset = function () {};
        }
    });

    // Ecosystem Cross-Promotion Strip in Footer
    document.addEventListener('DOMContentLoaded', function () {
        // #16: Recent Calculations Local History Drawer
        try {
            const HIST_KEY = 'dc_calc_history_v1';
            const isNonCalcPath = /^\/(?:index(?:\.html)?)?$/i.test(location.pathname) ||
                /(?:electrical-calculators|instrumentation-calculators|mechanical-calculators|indexele|indexinst|indexmech|sitemap|articles|about|contact|faq|glossary|templates|privacy-policy|terms-of-service|license|404|search|workflow-|article|-guide|ieee-80-|water-hammer)/i.test(location.pathname);
            const isCalcPage = !!(!isNonCalcPath && document.querySelector('h1') && document.querySelector('input, select'));
            const readHist = () => {
                try { return JSON.parse(localStorage.getItem(HIST_KEY) || '[]'); } catch (_) { return []; }
            };
            const writeHist = (arr) => {
                try { localStorage.setItem(HIST_KEY, JSON.stringify(arr.slice(0, 12))); } catch (_) {}
            };
            if (isCalcPage) {
                const saveCurrentRun = () => {
                    try {
                        const scope = document.querySelector('main') || document.body;
                        const state = {};
                        const summaryParts = [];
                        scope.querySelectorAll('input[id], select[id]').forEach(el => {
                            if (el.type === 'hidden' || el.id === 'embedCodeInput') return;
                            state[el.id] = (el.type === 'checkbox' || el.type === 'radio') ? el.checked : el.value;
                            if (summaryParts.length < 3 && el.value !== '' && el.type !== 'checkbox' && el.type !== 'radio') {
                                summaryParts.push(el.id.replace(/[-_]+/g, ' ') + ': ' + el.value);
                            }
                        });
                        if (!Object.keys(state).length) return;
                        const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
                        const url = new URL(window.location.href);
                        url.search = '';
                        url.searchParams.set('dc_state', encoded);
                        const title = (document.querySelector('h1')?.textContent || document.title || 'Calculation').replace(/\s+/g, ' ').trim();
                        const hist = readHist().filter(x => x.url !== url.toString());
                        hist.unshift({ title, url: url.toString(), summary: summaryParts.join(' | '), ts: new Date().toLocaleString() });
                        writeHist(hist);
                    } catch (_) {}
                };

                document.addEventListener('click', (e) => {
                    const b = e.target && e.target.closest ? e.target.closest('button, input[type="submit"]') : null;
                    if (b && /calc|compute|run|convert|check|analyze|size|design|evaluate|solve|submit/i.test((b.id || '') + ' ' + (b.className || '') + ' ' + (b.textContent || b.value || ''))) {
                        setTimeout(saveCurrentRun, 120);
                    }
                });

                if (!document.getElementById('dc-history-toggle')) {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.id = 'dc-history-toggle';
                    btn.className = 'dc-history-toggle';
                    btn.innerHTML = '<i class="fas fa-history"></i> Recent Runs';
                    btn.setAttribute('aria-label', 'Open recent calculations history');

                    const bread = document.querySelector('.breadcrumb-nav');
                    if (bread) {
                        bread.appendChild(btn);
                    } else {
                        const mainEl = document.querySelector('main') || document.body;
                        mainEl.prepend(btn);
                    }

                    const drawer = document.createElement('aside');
                    drawer.id = 'dc-history-drawer';
                    drawer.className = 'dc-history-drawer';
                    drawer.setAttribute('aria-label', 'Recent Calculations History');
                    drawer.innerHTML = '<div class="dc-hd-head"><strong><i class="fas fa-history"></i> Recent Calculations</strong><button type="button" id="dc-hd-close" aria-label="Close history">&times;</button></div><div id="dc-hd-list" class="dc-hd-list"></div><div class="dc-hd-foot"><button type="button" id="dc-hd-clear">Clear History</button></div>';
                    document.body.appendChild(drawer);

                    const renderHist = () => {
                        const list = document.getElementById('dc-hd-list');
                        const items = readHist();
                        if (!items.length) {
                            list.innerHTML = '<p class="dc-hd-empty">No saved runs yet. Click Calculate on any tool to save parameters locally.</p>';
                            return;
                        }
                        list.innerHTML = items.map(item =>
                            `<a class="dc-hd-item" href="${item.url}"><div class="dc-hd-title">${item.title}</div><div class="dc-hd-meta">${item.summary || 'Saved configuration'}</div><div class="dc-hd-ts">${item.ts}</div></a>`
                        ).join('');
                    };

                    btn.addEventListener('click', () => { renderHist(); drawer.classList.toggle('open'); });
                    drawer.querySelector('#dc-hd-close').addEventListener('click', () => drawer.classList.remove('open'));
                    drawer.querySelector('#dc-hd-clear').addEventListener('click', () => { writeHist([]); renderHist(); });
                }
            }
        } catch (_) {}

        // Universal Stale-Banner Fallback Guard
        try {
            const banner = document.getElementById('stale-banner');
            if (banner && !window.__dcStaleGuardBound) {
                window.__dcStaleGuardBound = true;
                let hasCalc = false;
                const markCalc = () => { hasCalc = true; banner.classList.remove('visible', 'show'); };
                document.addEventListener('click', (e) => {
                    const b = e.target && e.target.closest ? e.target.closest('button, input[type="submit"]') : null;
                    if (b && /calc|compute|run|convert|check|analyze|size|design|evaluate|solve|submit/i.test((b.id || '') + ' ' + (b.className || '') + ' ' + (b.textContent || b.value || ''))) {
                        markCalc();
                    }
                });
                document.addEventListener('submit', markCalc);
                const onDirty = (e) => {
                    if (!hasCalc) return;
                    const t = e.target;
                    if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA')) {
                        banner.classList.add('visible', 'show');
                    }
                };
                document.addEventListener('input', onDirty);
                document.addEventListener('change', onDirty);
            }
        } catch (_) {}

        // Phase 3 Non-Calc UX: Discipline Filter Toolbar, Article Auto-TOC, FAQ & Glossary Filter
        try {
            const p = location.pathname;
            // 1. Discipline Pages (.silo-grid)
            const siloGrid = document.querySelector('.silo-grid');
            if (siloGrid && /(?:electrical-calculators|instrumentation-calculators|mechanical-calculators)/i.test(p)) {
                // Clamp long 8-line intro paragraph to 2 lines with toggle so tools sit above the fold
                const introP = document.querySelector('.page-intro-block p');
                if (introP && !document.getElementById('dc-intro-more')) {
                    introP.classList.add('dc-intro-clamped');
                    const moreBtn = document.createElement('button');
                    moreBtn.type = 'button';
                    moreBtn.id = 'dc-intro-more';
                    moreBtn.className = 'dc-intro-more-btn';
                    moreBtn.textContent = 'Read full overview';
                    moreBtn.addEventListener('click', () => {
                        const expanded = introP.classList.toggle('expanded');
                        moreBtn.textContent = expanded ? 'Show less' : 'Read full overview';
                    });
                    introP.insertAdjacentElement('afterend', moreBtn);
                }

                const cards = [...siloGrid.querySelectorAll('.silo-card')];
                const h1 = document.querySelector('h1');
                const badge = document.createElement('span');
                badge.className = 'dc-tool-count-badge';
                badge.textContent = `${cards.length} Tools`;
                if (h1 && !h1.querySelector('.dc-tool-count-badge')) h1.appendChild(badge);

                if (cards.length && !document.getElementById('dc-disc-toolbar')) {
                    const stds = /electrical/i.test(p) ? ['All', 'IEC', 'IEEE', 'NEC', 'Cable', 'Motor', 'Fault', 'Battery']
                        : /instrumentation/i.test(p) ? ['All', 'ISA', 'IEC', 'ISO', 'API', 'Valve', 'Flow', 'Level', 'RTD']
                        : ['All', 'ASME', 'API', 'ISO', 'Pump', 'Pipe', 'Heat', 'Vessel'];
                    const bar = document.createElement('div');
                    bar.id = 'dc-disc-toolbar';
                    bar.className = 'dc-disc-toolbar';
                    bar.innerHTML = `<input type="search" id="dc-disc-filter" placeholder="Filter ${cards.length} calculators by name, formula, or standard..." aria-label="Filter calculators">` +
                        `<div class="dc-std-chips">${stds.map((s, idx) => `<button type="button" class="dc-std-chip${idx === 0 ? ' active' : ''}" data-std="${s}">${s}</button>`).join('')}</div>` +
                        `<div class="dc-view-switch" role="group" aria-label="Layout view">` +
                        `<button type="button" class="dc-view-btn active" data-view="grid" title="Card Grid"><i class="fas fa-th-large"></i></button>` +
                        `<button type="button" class="dc-view-btn" data-view="list" title="Compact List"><i class="fas fa-list"></i></button>` +
                        `</div>` +
                        `<span id="dc-disc-shown" class="dc-disc-shown">${cards.length} shown</span>`;
                    siloGrid.parentNode.insertBefore(bar, siloGrid);

                    // Flagship Top-3 Split-Card Spotlight (breaks 50-card monotony)
                    const flagshipHrefs = /electrical/i.test(p) ? ['/arcflash', '/cable-sizing', '/short-circuit']
                        : /instrumentation/i.test(p) ? ['/orifice-plate', '/valve-cv', '/loop-power-budget']
                        : ['/pipe-flow', '/pump-head', '/asme-vessel'];
                    const flagshipCards = flagshipHrefs.map(href => cards.find(c => (c.getAttribute('href') || '').includes(href))).filter(Boolean);
                    if (flagshipCards.length && !document.getElementById('dc-flagship-row')) {
                        const fWrap = document.createElement('div');
                        fWrap.id = 'dc-flagship-row';
                        fWrap.className = 'dc-flagship-row';
                        fWrap.innerHTML = `<div class="dc-flagship-label"><i class="fas fa-star"></i> Most Popular Engineering Tools</div>` +
                            `<div class="dc-flagship-grid">${flagshipCards.map(c => {
                                const title = (c.querySelector('span')?.textContent || '').trim();
                                const desc = (c.querySelector('p')?.textContent || '').trim();
                                const iconCls = (c.querySelector('i')?.className || 'fas fa-calculator');
                                const href = c.getAttribute('href');
                                return `<a class="dc-flagship-card" href="${href}"><div class="dc-fc-icon"><i class="${iconCls}"></i></div><div class="dc-fc-body"><strong>${title}</strong><span>${desc}</span></div><span class="dc-fc-cta">Open &rarr;</span></a>`;
                            }).join('')}</div>`;
                        bar.parentNode.insertBefore(fWrap, bar);
                    }

                    const emptyBox = document.createElement('div');
                    emptyBox.id = 'dc-disc-empty';
                    emptyBox.className = 'dc-disc-empty';
                    emptyBox.style.display = 'none';
                    emptyBox.innerHTML = `No matching calculators found. <button type="button" id="dc-disc-reset">Reset Filters</button>`;
                    siloGrid.parentNode.insertBefore(emptyBox, siloGrid.nextSibling);

                    let activeStd = 'All';
                    const applyFilter = () => {
                        const q = (document.getElementById('dc-disc-filter').value || '').trim().toLowerCase();
                        let shown = 0;
                        cards.forEach(c => {
                            const txt = (c.textContent || '').toLowerCase();
                            const matchQ = !q || txt.includes(q);
                            const matchS = activeStd === 'All' || txt.includes(activeStd.toLowerCase());
                            const ok = matchQ && matchS;
                            c.style.display = ok ? '' : 'none';
                            if (ok) shown++;
                        });
                        document.getElementById('dc-disc-shown').textContent = `${shown} shown`;
                        emptyBox.style.display = shown === 0 ? 'block' : 'none';
                    };
                    document.getElementById('dc-disc-filter').addEventListener('input', applyFilter);
                    bar.querySelectorAll('.dc-std-chip').forEach(ch => {
                        ch.addEventListener('click', () => {
                            bar.querySelectorAll('.dc-std-chip').forEach(x => x.classList.remove('active'));
                            ch.classList.add('active');
                            activeStd = ch.dataset.std || 'All';
                            applyFilter();
                        });
                    });
                    bar.querySelectorAll('.dc-view-btn').forEach(vb => {
                        vb.addEventListener('click', () => {
                            bar.querySelectorAll('.dc-view-btn').forEach(x => x.classList.remove('active'));
                            vb.classList.add('active');
                            siloGrid.classList.toggle('dc-compact-list', vb.dataset.view === 'list');
                        });
                    });
                    document.getElementById('dc-disc-reset').addEventListener('click', () => {
                        document.getElementById('dc-disc-filter').value = '';
                        activeStd = 'All';
                        bar.querySelectorAll('.dc-std-chip').forEach((x, idx) => x.classList.toggle('active', idx === 0));
                        applyFilter();
                    });
                }
            }

            // 2. Technical Articles (/article*) -> Auto Table of Contents + Reading Progress Bar
            if (/\/article/i.test(p) && !/\/articles(?:\.html)?$/i.test(p)) {
                if (!document.getElementById('dc-read-progress')) {
                    const prog = document.createElement('div');
                    prog.id = 'dc-read-progress';
                    prog.className = 'dc-read-progress';
                    document.body.appendChild(prog);
                    window.addEventListener('scroll', () => {
                        const docEl = document.documentElement;
                        const max = docEl.scrollHeight - docEl.clientHeight;
                        prog.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + '%';
                    }, { passive: true });
                }
                const headings = [...document.querySelectorAll('main h2, article h2, .article-content h2')].filter(h => (h.textContent || '').trim().length > 2);
                if (headings.length >= 3 && !document.getElementById('dc-article-toc')) {
                    const toc = document.createElement('nav');
                    toc.id = 'dc-article-toc';
                    toc.className = 'dc-article-toc';
                    toc.setAttribute('aria-label', 'Table of Contents');
                    const links = headings.map((h, i) => {
                        if (!h.id) h.id = 'sec-' + (i + 1);
                        return `<a href="#${h.id}">${h.textContent.trim()}</a>`;
                    }).join('');
                    toc.innerHTML = `<div class="dc-toc-head"><strong>In This Guide</strong><button type="button" class="dc-print-guide-btn" onclick="window.print()"><i class="fas fa-print"></i> Print Guide</button></div><div class="dc-toc-links">${links}</div>`;
                    headings[0].parentNode.insertBefore(toc, headings[0]);
                }
                const lastHeading = headings[headings.length - 1];
                if (lastHeading && !document.getElementById('dc-article-wf-callout')) {
                    const wf = /valve|orifice|pid|sil|thermowell/i.test(p)
                        ? ['/workflow-instrumentation-control-loop-design', '8-Step Instrumentation & Control Loop Workflow']
                        : /pump|pipe|asme|heat|hvac/i.test(p)
                        ? ['/workflow-mechanical-piping-pump-design', '8-Step Piping, Pump & Thermal Design Workflow']
                        : ['/workflow-electrical-substation-design', '8-Step Substation & Electrical Design Workflow'];
                    const callout = document.createElement('div');
                    callout.id = 'dc-article-wf-callout';
                    callout.className = 'dc-article-wf-callout';
                    callout.innerHTML = `<div><strong>Put This Theory Into Practice:</strong> Open our <a href="${wf[0]}">${wf[1]}</a> or browse <a href="/articles">All Engineering Guides</a>.</div>`;
                    lastHeading.parentNode.appendChild(callout);
                }
            }

            // 2b. Workflow Hubs (/workflow-*) -> 8-Step Horizontal Connected Progress Strip
            if (/\/workflow-/i.test(p)) {
                const wfGrid = document.querySelector('.workflow-grid');
                const steps = wfGrid ? [...wfGrid.querySelectorAll('.workflow-step-card')] : [];
                if (steps.length && !document.getElementById('dc-wf-progress')) {
                    const strip = document.createElement('div');
                    strip.id = 'dc-wf-progress';
                    strip.className = 'dc-wf-progress';
                    strip.innerHTML = steps.map((s, idx) => {
                        if (!s.id) s.id = 'wf-step-' + (idx + 1);
                        const title = (s.querySelector('h2')?.textContent || `Step ${idx + 1}`).split(':')[0].trim();
                        return `<a href="#${s.id}" class="dc-wf-pill"><span>${idx + 1}</span> ${title}</a>`;
                    }).join('');
                    wfGrid.parentNode.insertBefore(strip, wfGrid);
                }
            }

            // 2c. Excel Templates (/engineering-excel-calculation-templates) -> Discipline Filter Tabs
            if (/\/engineering-excel-calculation-templates/i.test(p)) {
                const tGrid = document.querySelector('.templates-grid');
                const tCards = tGrid ? [...tGrid.querySelectorAll('.template-card')] : [];
                if (tCards.length && !document.getElementById('dc-tpl-toolbar')) {
                    const bar = document.createElement('div');
                    bar.id = 'dc-tpl-toolbar';
                    bar.className = 'dc-disc-toolbar';
                    bar.innerHTML = `<div class="dc-std-chips">${['All', 'Electrical', 'Instrumentation', 'Mechanical'].map((c, i) => `<button type="button" class="dc-std-chip${i === 0 ? ' active' : ''}" data-cat="${c}">${c}</button>`).join('')}</div><span class="dc-disc-shown" id="dc-tpl-shown">${tCards.length} templates</span>`;
                    tGrid.parentNode.insertBefore(bar, tGrid);
                    bar.querySelectorAll('.dc-std-chip').forEach(btn => btn.addEventListener('click', () => {
                        bar.querySelectorAll('.dc-std-chip').forEach(x => x.classList.remove('active'));
                        btn.classList.add('active');
                        const cat = btn.dataset.cat;
                        let shown = 0;
                        tCards.forEach(c => {
                            const ok = cat === 'All' || (c.textContent || '').toLowerCase().includes(cat.toLowerCase());
                            c.style.display = ok ? '' : 'none';
                            if (ok) shown++;
                        });
                        document.getElementById('dc-tpl-shown').textContent = `${shown} templates`;
                    }));
                }
            }

            // 2d. Contact (/contact) -> Quick-Topic Chips & Response Banner; About (/about) -> Ecosystem Highlight
            if (/\/contact(?:\.html)?$/i.test(p)) {
                const form = document.querySelector('form.commercial-form, main form');
                if (form && !document.getElementById('dc-contact-topics')) {
                    const bar = document.createElement('div');
                    bar.id = 'dc-contact-topics';
                    bar.className = 'dc-contact-topics';
                    bar.innerHTML = `<div class="dc-response-note"><i class="fas fa-clock"></i> Typical engineering response time: <strong>24–48 business hours</strong>.</div>` +
                        `<div class="dc-std-chips">${['Bug Report', 'Standard Request', 'New Calculator Idea', 'Partnership'].map(t => `<button type="button" class="dc-std-chip" data-topic="${t}">${t}</button>`).join('')}</div>`;
                    form.parentNode.insertBefore(bar, form);
                    bar.querySelectorAll('[data-topic]').forEach(b => b.addEventListener('click', () => {
                        const subj = form.querySelector('input[name*="subject" i], input[id*="subject" i], select');
                        const msg = form.querySelector('textarea');
                        if (subj && subj.tagName === 'INPUT') subj.value = `[${b.dataset.topic}] `;
                        else if (msg && !msg.value.startsWith('[')) msg.value = `[${b.dataset.topic}] ` + msg.value;
                    }));
                }
            }
            if (/\/about(?:\.html)?$/i.test(p)) {
                const mainEl = document.querySelector('main .container, main');
                if (mainEl && !document.getElementById('dc-about-eco')) {
                    const box = document.createElement('div');
                    box.id = 'dc-about-eco';
                    box.className = 'workflow-spotlight-banner';
                    box.innerHTML = `<div><h3>Engineering Wisdom Ecosystem — Anil Sharma (25+ Years Experience)</h3><p>Explore our sister platforms: <a href="https://reliabilitytools.co.in" target="_blank" rel="noopener">Reliability Tools</a> (MTBF, Weibull, FMEA, IEC 61508) &amp; <a href="https://livesimulators.com" target="_blank" rel="noopener">Live Simulators</a> (Real-time physics &amp; control labs).</p></div>`;
                    mainEl.appendChild(box);
                }
            }
            if (/\/(?:404|search)(?:\.html)?$/i.test(p)) {
                const mainEl = document.querySelector('main .container, main');
                if (mainEl && !document.getElementById('dc-hub-links')) {
                    const box = document.createElement('div');
                    box.id = 'dc-hub-links';
                    box.className = 'sitemap-jump-bar';
                    box.innerHTML = `<a href="/electrical-calculators">Electrical Tools</a><a href="/instrumentation-calculators">Instrumentation Tools</a><a href="/mechanical-calculators">Mechanical Tools</a><a href="/workflow-electrical-substation-design">Electrical Workflow</a><a href="/workflow-instrumentation-control-loop-design">Instrumentation Workflow</a><a href="/workflow-mechanical-piping-pump-design">Mechanical Workflow</a>`;
                    mainEl.appendChild(box);
                }
            }

            // 3. FAQ & Glossary instant search filter + Expand/Collapse + A-Z Jump Bar
            if (/\/faq(?:\.html)?$/i.test(p)) {
                const items = [...document.querySelectorAll('.faq-item')];
                if (items.length && !document.getElementById('dc-util-filter')) {
                    const box = document.createElement('div');
                    box.className = 'dc-disc-toolbar';
                    box.innerHTML = `<input type="search" id="dc-util-filter" placeholder="Search ${items.length} FAQs..." aria-label="Search FAQs">` +
                        `<button type="button" id="dc-faq-expand" class="dc-std-chip">Expand All</button>` +
                        `<button type="button" id="dc-faq-collapse" class="dc-std-chip">Collapse All</button>`;
                    items[0].parentNode.insertBefore(box, items[0]);
                    document.getElementById('dc-util-filter').addEventListener('input', (e) => {
                        const q = (e.target.value || '').trim().toLowerCase();
                        items.forEach(it => { it.style.display = (!q || (it.textContent || '').toLowerCase().includes(q)) ? '' : 'none'; });
                    });
                    document.getElementById('dc-faq-expand').addEventListener('click', () => items.forEach(it => it.classList.add('active')));
                    document.getElementById('dc-faq-collapse').addEventListener('click', () => items.forEach(it => it.classList.remove('active')));
                }
            }
            if (/\/engineering-glossary(?:\.html)?$/i.test(p)) {
                const terms = [...document.querySelectorAll('.term-card')];
                if (terms.length && !document.getElementById('dc-util-filter')) {
                    const letters = [...new Set(terms.map(t => ((t.querySelector('h3, strong, .term-title') || t).textContent || '').trim().charAt(0).toUpperCase()).filter(c => /[A-Z]/.test(c)))].sort();
                    const box = document.createElement('div');
                    box.className = 'dc-disc-toolbar';
                    box.innerHTML = `<input type="search" id="dc-util-filter" placeholder="Filter ${terms.length} engineering glossary terms..." aria-label="Filter glossary terms">` +
                        `<div class="dc-az-bar"><button type="button" class="dc-std-chip active" data-az="ALL">All</button>${letters.map(l => `<button type="button" class="dc-std-chip" data-az="${l}">${l}</button>`).join('')}</div>`;
                    terms[0].parentNode.parentNode.insertBefore(box, terms[0].parentNode);
                    let activeAz = 'ALL';
                    const filterTerms = () => {
                        const q = (document.getElementById('dc-util-filter').value || '').trim().toLowerCase();
                        terms.forEach(it => {
                            const title = ((it.querySelector('h3, strong, .term-title') || it).textContent || '').trim();
                            const matchQ = !q || (it.textContent || '').toLowerCase().includes(q);
                            const matchAz = activeAz === 'ALL' || title.toUpperCase().startsWith(activeAz);
                            it.style.display = (matchQ && matchAz) ? '' : 'none';
                        });
                    };
                    document.getElementById('dc-util-filter').addEventListener('input', filterTerms);
                    box.querySelectorAll('[data-az]').forEach(b => b.addEventListener('click', () => {
                        box.querySelectorAll('[data-az]').forEach(x => x.classList.remove('active'));
                        b.classList.add('active');
                        activeAz = b.dataset.az;
                        filterTerms();
                    }));
                }
            }
        } catch (_) {}
    });
})();
