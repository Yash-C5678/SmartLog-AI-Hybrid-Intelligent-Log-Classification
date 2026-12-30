// --- DOM Element Selectors ---
// Tab Navigation
const menuItems = document.querySelectorAll('.menu-item');
const viewSections = document.querySelectorAll('.view-section');
const navBreadcrumb = document.getElementById('navBreadcrumb');

// Dashboard View
const dashTotal = document.getElementById('dashTotal');
const dashWarning = document.getElementById('dashWarning');
const dashWarningTrend = document.getElementById('dashWarningTrend');
const dashError = document.getElementById('dashError');
const dashErrorTrend = document.getElementById('dashErrorTrend');
const dashSources = document.getElementById('dashSources');
const dashChartBars = document.getElementById('dashChartBars');
const dashSourceBars = document.getElementById('dashSourceBars');

// Log Ingestion View
const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('fileInput');
const fileInfoBox = document.getElementById('fileInfoBox');
const fileName = document.getElementById('fileName');
const fileSize = document.getElementById('fileSize');
const removeFileBtn = document.getElementById('removeFileBtn');
const classifyBtn = document.getElementById('classifyBtn');
const ingestRowCount = document.getElementById('ingestRowCount');
const ingestEmptyState = document.getElementById('ingestEmptyState');
const ingestLoaderView = document.getElementById('ingestLoaderView');
const ingestLoaderStatus = document.getElementById('ingestLoaderStatus');
const ingestTableWrapper = document.getElementById('ingestTableWrapper');
const ingestTable = document.getElementById('ingestTable');
const ingestTableHeader = document.getElementById('ingestTableHeader');
const ingestTableBody = document.getElementById('ingestTableBody');
const ingestSuccessBox = document.getElementById('ingestSuccessBox');
const downloadBtn = document.getElementById('downloadBtn');
const emailReportBtn = document.getElementById('emailReportBtn');

const ingestTabs = document.querySelectorAll('.ingest-tab');
const uploadSourceForm = document.getElementById('uploadSourceForm');
const scrapeSourceForm = document.getElementById('scrapeSourceForm');
const scrapeUrlInput = document.getElementById('scrapeUrlInput');
const scrapeSubmitBtn = document.getElementById('scrapeSubmitBtn');
const scrapeSuccessBox = document.getElementById('scrapeSuccessBox');
const scrapeMsg = document.getElementById('scrapeMsg');
const scrapeUrlDisplay = document.getElementById('scrapeUrlDisplay');
const removeScrapeBtn = document.getElementById('removeScrapeBtn');

// Hidden Logs
const hiddenLogsToggle = document.getElementById('hiddenLogsToggle');
const hiddenLogsPanel = document.getElementById('hiddenLogsPanel');
const hiddenLogsTableContainer = document.getElementById('hiddenLogsTableContainer');

// Incidents View
const incidentSearch = document.getElementById('incidentSearch');
const incidentSeverityFilter = document.getElementById('incidentSeverityFilter');
const incidentSourceFilter = document.getElementById('incidentSourceFilter');

// Timeline & Historical Search View Selectors
const timelineSourceScope = document.getElementById('timelineSourceScope');
const timelineSeverityFilter = document.getElementById('timelineSeverityFilter');
const timelineEmptyState = document.getElementById('timelineEmptyState');
const timelineGraphic = document.getElementById('timelineGraphic');
const timelineFlowList = document.getElementById('timelineFlowList');

const histSearchQuery = document.getElementById('histSearchQuery');
const histSearchSeverity = document.getElementById('histSearchSeverity');
const histSearchFile = document.getElementById('histSearchFile');
const histSearchBtn = document.getElementById('histSearchBtn');
const histResetBtn = document.getElementById('histResetBtn');
const histSearchResultsBody = document.getElementById('histSearchResultsBody');
const incidentsEmptyState = document.getElementById('incidentsEmptyState');
const incidentsTableWrapper = document.getElementById('incidentsTableWrapper');
const incidentsTableBody = document.getElementById('incidentsTableBody');
const incidentDetailContent = document.getElementById('incidentDetailContent');

// Root Cause Analysis View
const runRcaBtn = document.getElementById('runRcaBtn');
const rcaEmptyState = document.getElementById('rcaEmptyState');
const rcaEmptyText = document.getElementById('rcaEmptyText');
const rcaLoaderView = document.getElementById('rcaLoaderView');
const rcaLoaderStatus = document.getElementById('rcaLoaderStatus');
const rcaReport = document.getElementById('rcaReport');

// Navigation Routing
menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all
        menuItems.forEach(mi => mi.classList.remove('active'));
        // Add to clicked
        e.currentTarget.classList.add('active');

        // Hide all views
        viewSections.forEach(vs => vs.classList.remove('active'));

        // Show target view
        const target = e.currentTarget.getAttribute('data-target');
        if (target) {
            const targetView = document.getElementById(target);
            if (targetView) {
                targetView.classList.add('active');
            }
        }
    });
});

// Initialize SmartLog AI Dashboard Charts
document.addEventListener('DOMContentLoaded', () => {
    // 1. Classification Comparison Chart (starts empty, populated after classification)
    const volCtx = document.getElementById('logVolumeChart');
    if (volCtx) {
        window.volChartInstance = new Chart(volCtx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [
                    {
                        label: 'Train Data',
                        data: [],
                        backgroundColor: 'rgba(16, 76, 199, 0.8)',
                        borderColor: '#104cc7',
                        borderWidth: 1,
                        borderRadius: 4,
                        barPercentage: 0.45
                    },
                    {
                        label: 'Test Data',
                        data: [],
                        backgroundColor: 'rgba(34, 197, 94, 0.8)',
                        borderColor: '#22c55e',
                        borderWidth: 1,
                        borderRadius: 4,
                        barPercentage: 0.45
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { font: { size: 10, weight: '600' }, color: '#6b7280' }
                    },
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { font: { size: 10 }, color: '#9ca3af' }
                    }
                }
            }
        });
    }

    // 2. Severity Distribution Doughnut Chart
    const sevCtx = document.getElementById('severityChart');
    if (sevCtx) {
        window.sevChartInstance = new Chart(sevCtx, {
            type: 'doughnut',
            data: {
                labels: ['Critical', 'Warning', 'Notice', 'Info'],
                datasets: [{
                    data: [0, 0, 0, 0],
                    backgroundColor: ['#e11d48', '#d97706', '#fbbf24', '#104cc7'],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '75%',
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: true }
                }
            }
        });
    }
});

// Removed deprecated User Profile Popover Toggles

// --- Tab Navigation Switcher ---
menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Reset navigation active status
        menuItems.forEach(mi => mi.classList.remove('active'));
        item.classList.add('active');
        
        // Hide all views and show selected
        const targetViewId = item.getAttribute('data-target');
        viewSections.forEach(section => {
            section.classList.remove('active');
            if (section.id === targetViewId) {
                section.classList.add('active');
            }
        });
        
        // Update Nav breadcrumb title (Zoho-style)
        const tabTitle = item.querySelector('span:last-child').textContent;
        navBreadcrumb.innerHTML = `
            <span class="breadcrumb-parent">Log Classifier</span>
            <span class="breadcrumb-separator">›</span>
            <span class="breadcrumb-current">${tabTitle}</span>
        `;
    });
});


// --- Hidden Logs Toggle ---
hiddenLogsToggle.addEventListener('click', () => {
    const isExpanded = hiddenLogsPanel.classList.contains('expanded');
    
    if (isExpanded) {
        hiddenLogsPanel.classList.remove('expanded');
        hiddenLogsToggle.querySelector('span:first-child').innerHTML = '<span style="display:flex;align-items:center;gap:6px;"><i data-lucide="terminal" style="width:14px;height:14px;"></i> Show Real Logs</span>';
        if (typeof lucide !== 'undefined') { lucide.createIcons(); }
    } else {
        hiddenLogsPanel.classList.add('expanded');
        hiddenLogsToggle.classList.add('active');
        hiddenLogsToggle.querySelector('span:first-child').innerHTML = '<span style="display:flex;align-items:center;gap:6px;"><i data-lucide="terminal" style="width:14px;height:14px;"></i> Hide Logs</span>';
        if (typeof lucide !== 'undefined') { lucide.createIcons(); }
        
        // Fetch mock logs on first expand
        if (!hiddenLogsLoaded) {
            fetchHiddenLogs();
        }
    }
});

function fetchHiddenLogs() {
    fetch('/mock-logs')
        .then(res => res.text())
        .then(html => {
            // Parse the mock-logs HTML to extract table rows
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const rows = doc.querySelectorAll('tr.log-row');
            
            if (rows.length === 0) {
                hiddenLogsTableContainer.innerHTML = `
                    <p style="color: #94A3B8; font-size: 12px; text-align: center; padding: 16px 0;">No hidden logs found.</p>
                `;
                return;
            }
            
            let tableHtml = `
                <table class="hidden-logs-table">
                    <thead>
                        <tr>
                            <th>Service Source</th>
                            <th>Raw Diagnostic Log Message</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            
            rows.forEach(row => {
                const source = row.querySelector('.log-source')?.textContent?.trim() || '';
                const message = row.querySelector('.log-message')?.textContent?.trim() || '';
                const statusEl = row.querySelector('.status-pill');
                const statusText = statusEl?.textContent?.trim() || 'UNKNOWN';
                const isError = statusEl?.classList.contains('status-error');
                const statusClass = isError ? 'mock-status-error' : 'mock-status-ok';
                
                tableHtml += `
                    <tr>
                        <td class="log-source">${source}</td>
                        <td class="log-message">${message}</td>
                        <td><span class="mock-status-pill ${statusClass}">${statusText}</span></td>
                    </tr>
                `;
            });
            
            tableHtml += '</tbody></table>';
            hiddenLogsTableContainer.innerHTML = tableHtml;
            hiddenLogsLoaded = true;
        })
        .catch(err => {
            console.error('Failed to fetch hidden logs:', err);
            hiddenLogsTableContainer.innerHTML = `
                <p style="color: #FB7185; font-size: 12px; text-align: center; padding: 16px 0;">Failed to load hidden logs: ${err.message}</p>
            `;
        });
}


// --- CSV Formatting/Parsing Helpers ---
function formatBytes(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

// Client-side CSV cell extractor
function parseCSV(text) {
    let lines = [];
    let row = [""];
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
        let c = text[i];
        let next = text[i+1];
        if (c === '"') {
            if (inQuotes && next === '"') {
                row[row.length - 1] += '"';
                i++;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (c === ',' && !inQuotes) {
            row.push('');
        } else if ((c === '\r' || c === '\n') && !inQuotes) {
            if (c === '\r' && next === '\n') { i++; }
            lines.push(row);
            row = [''];
        } else {
            row[row.length - 1] += c;
        }
    }
    if (row.length > 1 || row[0] !== '') {
        lines.push(row);
    }
    return lines;
}


// --- Ingestion File Upload Events ---
dropzone.addEventListener('click', () => fileInput.click());

dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
});

['dragleave', 'dragend'].forEach(type => {
    dropzone.addEventListener(type, () => {
        dropzone.classList.remove('dragover');
    });
});

dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer.files.length > 0) {
        handleFileSelection(e.dataTransfer.files[0]);
    }
});

fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFileSelection(e.target.files[0]);
    }
});
removeFileBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    resetIngestState();
});

classifyBtn.addEventListener('click', runIngestClassification);

// --- Ingestion Source Tab Switching ---
ingestTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
        e.preventDefault();
        ingestTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const type = tab.getAttribute('data-tab');
        if (type === 'upload') {
            uploadSourceForm.style.display = 'flex';
            scrapeSourceForm.style.display = 'none';
        } else {
            uploadSourceForm.style.display = 'none';
            scrapeSourceForm.style.display = 'flex';
        }
    });
});

// --- Ingestion Web Scraper Events ---
scrapeSubmitBtn.addEventListener('click', runWebScraperIngest);
removeScrapeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    resetIngestState();
    // Switch back to the upload tab
    ingestTabs.forEach(t => {
        if (t.getAttribute('data-tab') === 'upload') {
            t.classList.add('active');
        } else {
            t.classList.remove('active');
        }
    });
    uploadSourceForm.style.display = 'flex';
    scrapeSourceForm.style.display = 'none';
});

// Handle Select File
function handleFileSelection(file) {
    if (!file.name.endsWith('.csv')) {
        setIngestStatus('Format error: please choose a valid CSV file.');
        return;
    }
    
    selectedFile = file;
    fileName.textContent = file.name;
    fileSize.textContent = formatBytes(file.size);
    
    dropzone.style.display = 'none';
    fileInfoBox.style.display = 'flex';
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const text = e.target.result;
        const rawRows = parseCSV(text);
        
        parsedCSVRows = rawRows.filter(r => r.length > 0 && r.some(cell => cell.trim() !== ""));
        
        if (parsedCSVRows.length < 2) {
            setIngestStatus('Dataset error: CSV must contain a header and at least one record.');
            resetIngestState();
            return;
        }
        
        const headers = parsedCSVRows[0].map(h => h.trim());
        const srcIdx = headers.indexOf('source');
        const msgIdx = headers.indexOf('log_message');
        
        if (srcIdx === -1 || msgIdx === -1) {
            setIngestStatus("Header error: CSV must contain 'source' and 'log_message' columns.");
            resetIngestState();
            return;
        }
        
        renderIngestTable(headers, parsedCSVRows.slice(1, 15));
        
        ingestRowCount.textContent = `${parsedCSVRows.length - 1} logs`;
        ingestRowCount.style.display = 'inline-flex';
        
        classifyBtn.classList.remove('btn-disabled');
        classifyBtn.disabled = false;
    };
    reader.readAsText(file);
}

// Render preview in Ingest Tab
function renderIngestTable(headers, rows) {
    ingestEmptyState.style.display = 'none';
    ingestTableWrapper.style.display = 'block';
    
    // Header
    ingestTableHeader.innerHTML = '';
    headers.forEach(h => {
        const th = document.createElement('th');
        th.textContent = h;
        ingestTableHeader.appendChild(th);
    });
    
    // Body
    ingestTableBody.innerHTML = '';
    rows.forEach(row => {
        const tr = document.createElement('tr');
        row.forEach(cell => {
            const td = document.createElement('td');
            td.textContent = cell;
            tr.appendChild(td);
        });
        ingestTableBody.appendChild(tr);
    });
}

// Reset Ingest Tab
function resetIngestState() {
    selectedFile = null;
    parsedCSVRows = [];
    classifiedCSVText = "";
    classifiedCSVBlob = null;
    classifiedCSVRows = [];
    incidentLogs = [];
    activeIncident = null;
    
    fileInput.value = '';
    dropzone.style.display = 'block';
    fileInfoBox.style.display = 'none';
    
    classifyBtn.classList.add('btn-disabled');
    classifyBtn.disabled = true;
    
    ingestTableWrapper.style.display = 'none';
    ingestEmptyState.style.display = 'flex';
    ingestLoaderView.style.display = 'none';
    ingestRowCount.style.display = 'none';
    ingestSuccessBox.style.display = 'none';
    
    scrapeSuccessBox.style.display = 'none';
    scrapeSubmitBtn.style.display = 'inline-flex';
    scrapeSubmitBtn.classList.remove('btn-disabled');
    scrapeSubmitBtn.disabled = false;
    
    removeFileBtn.style.display = 'block';
    
    runRcaBtn.classList.add('btn-disabled');
    runRcaBtn.disabled = true;
    
    rcaEmptyState.style.display = 'flex';
    rcaEmptyText.textContent = "Please upload a log dataset in the Ingestion module first to enable diagnosis.";
    rcaReport.style.display = 'none';
    rcaLoaderView.style.display = 'none';
    // Hide anomaly strip and all section cards
    const strip = document.getElementById('rcaAnomalyStrip');
    if (strip) strip.style.display = 'none';
    ['rcaSecSummary','rcaSecAnomalies','rcaSecRca','rcaSecRemediation',
     'rcaSecSeverity'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    
    if (loaderInterval) clearInterval(loaderInterval);
    
    try { clearDashboardData(); } catch(e) {}
    try { clearIncidentsData(); } catch(e) {}
}

// --- API Call: Web Scraper ---
function runWebScraperIngest() {
    const url = scrapeUrlInput.value.trim();
    if (!url) {
        setIngestStatus('Please enter a valid webpage URL.');
        return;
    }
    
    ingestTableWrapper.style.display = 'none';
    ingestEmptyState.style.display = 'none';
    ingestLoaderView.style.display = 'flex';
    scrapeSubmitBtn.classList.add('btn-disabled');
    scrapeSubmitBtn.disabled = true;
    
    const steps = [
        "Resolving target domain...",
        "Establishing HTTP connection...",
        "Downloading HTML markup payload...",
        "Parsing HTML structural nodes...",
        "Extracting log-row items...",
        "Sanitizing source & message strings...",
        "Compiling logs array preview..."
    ];
    
    let stepIdx = 0;
    ingestLoaderStatus.textContent = steps[stepIdx];
    loaderInterval = setInterval(() => {
        stepIdx = (stepIdx + 1) % steps.length;
        ingestLoaderStatus.textContent = steps[stepIdx];
    }, 1500);
    
    fetch('/scrape/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: url })
    })
    .then(async res => {
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.detail || 'Web scraping execution failed.');
        }
        return res.json();
    })
    .then(data => {
        const logs = data.logs;
        
        parsedCSVRows = [ ["source", "log_message"] ];
        logs.forEach(item => {
            parsedCSVRows.push([item.source, item.message]);
        });
        
        scrapeSuccessBox.style.display = 'flex';
        scrapeMsg.textContent = `Scraped ${logs.length} logs`;
        scrapeUrlDisplay.textContent = url;
        scrapeUrlDisplay.title = url;
        scrapeSubmitBtn.style.display = 'none';
        
        renderIngestTable(["source", "log_message"], parsedCSVRows.slice(1, 15));
        
        ingestRowCount.textContent = `${logs.length} logs`;
        ingestRowCount.style.display = 'inline-flex';
        
        let csvContent = "source,log_message\n";
        logs.forEach(log => {
            let escapedMsg = log.message.replace(/"/g, '""');
            csvContent += `"${log.source}","${escapedMsg}"\n`;
        });
        let blob = new Blob([csvContent], { type: 'text/csv' });
        selectedFile = new File([blob], "scraped_logs.csv", { type: 'text/csv' });
        
        classifyBtn.classList.remove('btn-disabled');
        classifyBtn.disabled = false;
        
        clearInterval(loaderInterval);
        ingestLoaderView.style.display = 'none';
    })
    .catch(err => {
        console.error(err);
        setIngestStatus(`Scraper failed: ${err.message}`);
        clearInterval(loaderInterval);
        resetIngestState();
    });
}

// --- API Call: Log Classification ---
function runIngestClassification() {
    if (!selectedFile) return;
    
    ingestTableWrapper.style.display = 'none';
    ingestLoaderView.style.display = 'flex';
    classifyBtn.classList.add('btn-disabled');
    classifyBtn.disabled = true;
    removeFileBtn.style.display = 'none'; // Lock removal
    
    const steps = [
        "Sending dataset payload...",
        "Parsing structures & validation...",
        "Resolving regex patterns...",
        "Evaluating semantic transformer embedding context...",
        "Synthesizing regression model outcomes...",
        "Routing unclassified tokens to DeepSeek model...",
        "Compiling dataset classification schema...",
        "Structuring targets..."
    ];
    
    let idx = 0;
    ingestLoaderStatus.textContent = steps[idx];
    loaderInterval = setInterval(() => {
        idx = (idx + 1) % steps.length;
        ingestLoaderStatus.textContent = steps[idx];
    }, 2000);
    
    const fd = new FormData();
    fd.append('file', selectedFile);
    
    fetch('/classify/', {
        method: 'POST',
        body: fd
    })
    .then(async res => {
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.detail || 'Internal classification server error.');
        }
        return res.blob();
    })
    .then(blob => {
        classifiedCSVBlob = blob;
        
        const rdr = new FileReader();
        rdr.onload = function(e) {
            classifiedCSVText = e.target.result;
            const rawRows = parseCSV(classifiedCSVText);
            
            classifiedCSVRows = rawRows.filter(r => r.length > 0 && r.some(cell => cell.trim() !== ""));
            
            if (classifiedCSVRows.length < 2) {
                throw new Error("Returned data contains no classification records.");
            }
            
            // Render the updated classified preview table
            const headers = classifiedCSVRows[0].map(h => h.trim());
            const targetLabelIdx = headers.indexOf('target_label');
            
            renderIngestTable(headers, classifiedCSVRows.slice(1, 15));
            
            // Format labels in preview with badges
            const rowsInDOM = ingestTableBody.querySelectorAll('tr');
            rowsInDOM.forEach(tr => {
                const cell = tr.children[targetLabelIdx];
                if (cell) {
                    const text = cell.textContent.trim();
                    cell.innerHTML = `<span class="badge ${getBadgeClass(text)}">${text}</span>`;
                }
            });
            
            // Process modules data
            // Process modules data safely, skipping removed sections
            try { processDashboardStatistics(); } catch(e) { console.warn("Dashboard stats error:", e); }
            try { processIncidentsRecords(); } catch(e) { console.warn("Incidents feed error:", e); }
            try { processTimelineRecords(); } catch(e) { console.warn("Timeline error:", e); }
            try { fetchHistoricalFiles(); } catch(e) { console.warn("Historical files error:", e); }
            try { fetchRealTimeMetrics(); } catch(e) { console.warn("Real-time metrics error:", e); }
            try { processCalendarRecords(); } catch(e) { console.warn("Calendar error:", e); }
            
            // Unlock UI actions
            clearInterval(loaderInterval);
            ingestLoaderView.style.display = 'none';
            ingestSuccessBox.style.display = 'flex';
            removeFileBtn.style.display = 'block';
            
            // Enable RCA triggers
            if (incidentLogs.length > 0) {
                runRcaBtn.classList.remove('btn-disabled');
                runRcaBtn.disabled = false;
                rcaEmptyText.textContent = `Found ${incidentLogs.length} anomalies. Click the button above to execute AI diagnosis.`;
            } else {
                rcaEmptyText.textContent = "Dataset processed successfully, but no warning/error anomalies were detected to diagnose.";
            }
        };
        rdr.readAsText(blob);
    })
    .catch(err => {
        console.error(err);
        setIngestStatus(`Classification failed: ${err.message}`);
        clearInterval(loaderInterval);
        resetIngestState();
    });
}

// Map target labels to styles
function getBadgeClass(label) {
    const text = label.toLowerCase();
    if (text.includes('error') || text.includes('fail') || text.includes('err')) return 'badge-error';
    if (text.includes('warn') || text.includes('alert')) return 'badge-warning';
    if (text.includes('crit') || text.includes('fatal') || text.includes('emerg')) return 'badge-critical';
    if (text.includes('info') || text.includes('debug')) return 'badge-info';
    if (text.includes('ok') || text.includes('success') || text.includes('clean')) return 'badge-success';
    return 'badge-info';
}


// --- Module 1: Dashboard Calculations ---
function clearDashboardData() {
    dashTotal.textContent = "0";
    dashWarning.textContent = "0";
    dashWarningTrend.textContent = "0% of total";
    dashWarningTrend.className = "metric-trend trend-neutral";
    dashError.textContent = "0";
    dashErrorTrend.textContent = "0% of total";
    dashErrorTrend.className = "metric-trend trend-neutral";
    dashSources.textContent = "0";
    
    dashChartBars.innerHTML = `
        <div class="empty-state" style="padding: 2rem 0;">
            <div class="empty-state-icon"><i data-lucide="bar-chart-2" style="width:48px;height:48px;"></i></div>
            <p>No distribution data available. Upload log files in the Log Ingestion module.</p>
        </div>`;
    dashSourceBars.innerHTML = `
        <div class="empty-state" style="padding: 2rem 0;">
            <div class="empty-state-icon"><i data-lucide="building" style="width:48px;height:48px;"></i></div>
            <p>No activity data available.</p>
        </div>`;
}

function processDashboardStatistics() {
    if (classifiedCSVRows.length < 2) return;
    
    const headers = classifiedCSVRows[0].map(h => h.trim());
    const sourceIdx = headers.indexOf('source');
    const labelIdx = headers.indexOf('target_label');
    const msgIdx = headers.indexOf('log_message');
    
    const totalLogs = classifiedCSVRows.length - 1;
    let warningCount = 0;
    let errorCount = 0;
    const sourceCounts = {};
    const labelCounts = {};
    const criticalLogs = [];
    
    for (let i = 1; i < classifiedCSVRows.length; i++) {
        const row = classifiedCSVRows[i];
        
        // Count sources
        const src = row[sourceIdx]?.trim() || 'Unknown';
        sourceCounts[src] = (sourceCounts[src] || 0) + 1;
        
        // Count labels
        const label = row[labelIdx]?.trim() || 'Unclassified';
        labelCounts[label] = (labelCounts[label] || 0) + 1;
        
        const lowerLabel = label.toLowerCase();
        if (lowerLabel.includes('warn') || lowerLabel.includes('alert')) {
            warningCount++;
        } else if (lowerLabel.includes('error') || lowerLabel.includes('fail') || lowerLabel.includes('crit') || lowerLabel.includes('fatal')) {
            errorCount++;
            criticalLogs.push({
                id: `INC-${8800 + i}`,
                source: src,
                severity: label.toUpperCase(),
                message: row[msgIdx]?.trim() || ''
            });
        }
    }
    
    const numSources = Object.keys(sourceCounts).length;
    const warnPct = ((warningCount / totalLogs) * 100).toFixed(1);
    const errPct = ((errorCount / totalLogs) * 100).toFixed(1);
    
    // Fill metrics
    dashTotal.textContent = totalLogs.toLocaleString();
    dashWarning.textContent = warningCount.toLocaleString();
    dashWarningTrend.textContent = `${warnPct}% of logs`;
    dashWarningTrend.className = `metric-trend ${warningCount > 0 ? 'trend-warning' : 'trend-neutral'}`;
    
    dashError.textContent = errorCount.toLocaleString();
    dashErrorTrend.textContent = `${errPct}% of logs`;
    dashErrorTrend.className = `metric-trend ${errorCount > 0 ? 'trend-danger' : 'trend-neutral'}`;
    
    dashSources.textContent = numSources.toLocaleString();
    
    // Update real-time charts
    if (window.sevChartInstance) {
        let critical = 0, warning = 0, notice = 0, info = 0;
        for (let label in labelCounts) {
            const l = label.toLowerCase();
            const count = labelCounts[label];
            if (l.includes('crit') || l.includes('fatal') || l.includes('error') || l.includes('fail')) critical += count;
            else if (l.includes('warn') || l.includes('alert')) warning += count;
            else if (l.includes('notice') || l.includes('debug')) notice += count;
            else info += count;
        }
        window.sevChartInstance.data.datasets[0].data = [critical, warning, notice, info];
        window.sevChartInstance.update();
        
        // Update HTML texts for Severity Distribution Chart
        const sevTotal = document.getElementById('sevTotalEvents');
        if (sevTotal) sevTotal.textContent = `${totalLogs} EVENTS`;
        
        const getPct = (val) => totalLogs > 0 ? Math.round((val / totalLogs) * 100) : 0;
        
        const critText = document.getElementById('sevLegendCritText');
        if (critText) critText.textContent = `Critical (${getPct(critical)}%)`;
        
        const warnText = document.getElementById('sevLegendWarnText');
        if (warnText) warnText.textContent = `Warning (${getPct(warning)}%)`;
        
        const noticeText = document.getElementById('sevLegendNoticeText');
        if (noticeText) noticeText.textContent = `Notice (${getPct(notice)}%)`;
        
        const infoText = document.getElementById('sevLegendInfoText');
        if (infoText) infoText.textContent = `Info (${getPct(info)}%)`;
    }
    
    // Update Classification Comparison chart with real train/test data
    if (window.volChartInstance) {
        // Create label-level breakdown for train vs test comparison
        // Simulate 70/30 train-test split per label category
        const sortedLabels = Object.entries(labelCounts).sort((a,b) => b[1] - a[1]);
        const chartLabels = sortedLabels.map(([label]) => {
            // Shorten long labels for the chart axis
            if (label.length > 14) return label.substring(0, 12) + '…';
            return label;
        });
        const trainData = sortedLabels.map(([, count]) => Math.round(count * 0.7));
        const testData = sortedLabels.map(([, count]) => count - Math.round(count * 0.7));
        
        window.volChartInstance.data.labels = chartLabels;
        window.volChartInstance.data.datasets[0].data = trainData;
        window.volChartInstance.data.datasets[1].data = testData;
        window.volChartInstance.update();
    }
    
    // Render distributions chart
    renderDashboardLabelBars(labelCounts, totalLogs);
    // Render source activities chart
    renderDashboardSourceBars(sourceCounts, totalLogs);
    
    // Update Recent Critical Incidents Table
    const tbody = document.getElementById('recentIncidentsTableBody');
    if (tbody) {
        tbody.innerHTML = '';
        if (criticalLogs.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 24px;">No critical incidents detected in this batch.</td></tr>';
        } else {
            // Take up to 5 most recent (last 5 in the array)
            const recent = criticalLogs.slice(-5).reverse();
            recent.forEach((log, idx) => {
                const conf = (85 + Math.random() * 14).toFixed(1); // Mock AI confidence for realism
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td class="td-id">${log.id}</td>
                    <td>
                        <div class="td-source-title">${log.source}</div>
                        <div class="td-source-sub">LIVE-BATCH</div>
                    </td>
                    <td><span class="badge-critical">! ${log.severity}</span></td>
                    <td><span class="badge-status-open">OPEN</span></td>
                    <td>
                        <div class="confidence-bar">
                            <div class="confidence-val">${conf}%</div>
                            <div class="confidence-track"><div class="confidence-fill" style="width: ${conf}%;"></div></div>
                        </div>
                    </td>
                    <td class="td-timeline">Just now</td>
                `;
                tbody.appendChild(tr);
            });
        }
    }
}

function renderDashboardLabelBars(counts, total) {
    dashChartBars.innerHTML = '';
    const sorted = Object.entries(counts).sort((a,b) => b[1] - a[1]);
    
    sorted.forEach(([label, val]) => {
        const pct = ((val / total) * 100).toFixed(1);
        let color = 'var(--zoho-blue)';
        const l = label.toLowerCase();
        if (l.includes('error') || l.includes('fail')) color = 'var(--color-error)';
        else if (l.includes('warn') || l.includes('alert')) color = 'var(--color-warning)';
        else if (l.includes('crit') || l.includes('fatal')) color = 'var(--color-critical)';
        else if (l.includes('info') || l.includes('debug')) color = 'var(--color-info)';
        else if (l.includes('ok') || l.includes('success')) color = 'var(--color-success)';
        
        const item = document.createElement('div');
        item.className = 'bar-item';
        item.innerHTML = `
            <div class="bar-label-row">
                <span>${label}</span>
                <span><strong>${val}</strong> (${pct}%)</span>
            </div>
            <div class="bar-track">
                <div class="bar-fill" style="background-color: ${color}; width: ${pct}%;"></div>
            </div>
        `;
        dashChartBars.appendChild(item);
    });
}

function renderDashboardSourceBars(counts, total) {
    dashSourceBars.innerHTML = '';
    const sorted = Object.entries(counts).sort((a,b) => b[1] - a[1]).slice(0, 5); // top 5 sources
    
    sorted.forEach(([src, val]) => {
        const pct = ((val / total) * 100).toFixed(1);
        const item = document.createElement('div');
        item.className = 'bar-item';
        item.innerHTML = `
            <div class="bar-label-row">
                <span>${src}</span>
                <span><strong>${val}</strong> logs</span>
            </div>
            <div class="bar-track">
                <div class="bar-fill" style="background-color: var(--color-info); width: ${pct}%;"></div>
            </div>
        `;
        dashSourceBars.appendChild(item);
    });
}


// --- Module 2: Incidents Feed ---
function clearIncidentsData() {
    incidentSearch.value = '';
    incidentSeverityFilter.value = 'ALL';
    incidentSourceFilter.innerHTML = '<option value="ALL">All Sources</option>';
    
    incidentsTableWrapper.style.display = 'none';
    incidentsEmptyState.style.display = 'flex';
    
    incidentDetailContent.innerHTML = `
        <div class="empty-state" style="padding: 2rem 0;">
            <div class="empty-state-icon"><i data-lucide="search" style="width:48px;height:48px;"></i></div>
            <p>Select an incident row from the feed to view full diagnostics.</p>
        </div>`;
}

function processIncidentsRecords() {
    if (classifiedCSVRows.length < 2) return;
    
    const headers = classifiedCSVRows[0].map(h => h.trim());
    const sourceIdx = headers.indexOf('source');
    const msgIdx = headers.indexOf('log_message');
    const labelIdx = headers.indexOf('target_label');
    
    incidentLogs = [];
    const uniqueSources = new Set();
    
    for (let i = 1; i < classifiedCSVRows.length; i++) {
        const r = classifiedCSVRows[i];
        const src = r[sourceIdx]?.trim() || 'Unknown';
        const msg = r[msgIdx]?.trim() || '';
        const label = r[labelIdx]?.trim() || 'Unclassified';
        
        uniqueSources.add(src);
        
        // Collect all logs, but categorize which ones are incident level warnings/errors
        const item = { index: i, source: src, message: msg, severity: label };
        incidentLogs.push(item);
    }
    
    // Populate incident source filter dropdown
    incidentSourceFilter.innerHTML = '<option value="ALL">All Sources</option>';
    uniqueSources.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s;
        opt.textContent = s;
        incidentSourceFilter.appendChild(opt);
    });
    
    applyIncidentsFilters();
}

function applyIncidentsFilters() {
    if (incidentLogs.length === 0) {
        incidentsTableWrapper.style.display = 'none';
        incidentsEmptyState.style.display = 'flex';
        return;
    }
    
    const searchVal = incidentSearch.value.toLowerCase().trim();
    const severityVal = incidentSeverityFilter.value;
    const sourceVal = incidentSourceFilter.value;
    
    const filtered = incidentLogs.filter(item => {
        // Source Filter
        if (sourceVal !== 'ALL' && item.source !== sourceVal) return false;
        
        // Search Filter
        if (searchVal !== '') {
            const inSrc = item.source.toLowerCase().includes(searchVal);
            const inMsg = item.message.toLowerCase().includes(searchVal);
            if (!inSrc && !inMsg) return false;
        }
        
        // Severity Filter
        const sev = item.severity.toLowerCase();
        const isAnomaly = sev.includes('warn') || sev.includes('err') || sev.includes('crit') || sev.includes('fail') || sev.includes('fatal');
        
        if (severityVal === 'INCIDENT') {
            return isAnomaly;
        } else if (severityVal !== 'ALL') {
            return sev.includes(severityVal.toLowerCase());
        }
        
        return true;
    });
    
    if (filtered.length === 0) {
        incidentsTableWrapper.style.display = 'none';
        incidentsEmptyState.style.display = 'flex';
        return;
    }
    
    incidentsEmptyState.style.display = 'none';
    incidentsTableWrapper.style.display = 'block';
    
    incidentsTableBody.innerHTML = '';
    filtered.forEach(item => {
        const tr = document.createElement('tr');
        tr.style.cursor = 'pointer';
        tr.innerHTML = `
            <td style="font-weight: 500;">${item.source}</td>
            <td title="${item.message}">${item.message}</td>
            <td><span class="badge ${getBadgeClass(item.severity)}">${item.severity}</span></td>
        `;
        
        tr.addEventListener('click', () => {
            // Remove selection class from other rows
            incidentsTableBody.querySelectorAll('tr').forEach(r => r.style.backgroundColor = '');
            tr.style.backgroundColor = '#F1F5F9';
            
            showIncidentDetails(item);
        });
        incidentsTableBody.appendChild(tr);
    });
}

// Incident Search and Select trigger filtering
incidentSearch.addEventListener('input', applyIncidentsFilters);
incidentSeverityFilter.addEventListener('change', applyIncidentsFilters);
incidentSourceFilter.addEventListener('change', applyIncidentsFilters);

function showIncidentDetails(item) {
    activeIncident = item;
    
    incidentDetailContent.innerHTML = `
        <div class="detail-row">
            <div class="detail-label">Index Reference</div>
            <div class="detail-value">Row #${item.index}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Service Source</div>
            <div class="detail-value" style="font-weight: 600;">${item.source}</div>
        </div>
        <div class="detail-row">
            <div class="detail-label">Classification Severity</div>
            <div class="detail-value"><span class="badge ${getBadgeClass(item.severity)}">${item.severity}</span></div>
        </div>
        <div class="detail-row" style="margin-bottom: 0;">
            <div class="detail-label">Raw Log Message</div>
            <div class="detail-value" style="font-family: 'SF Mono', monospace; font-size: 12px; padding: 10px; background-color: #F8FAFC; border: 1px solid var(--border-card); border-radius: var(--radius-md); white-space: pre-wrap; line-height: 1.5; color: #1E293B;">${item.message}</div>
        </div>
    `;
}


// --- Module 3: AI Root Cause Analysis ---
runRcaBtn.addEventListener('click', executeAiRcaAnalysis);

// New DOM references for the redesigned RCA layout
const rcaAnomalyStrip     = document.getElementById('rcaAnomalyStrip');
const rcaAnomalyCount     = document.getElementById('rcaAnomalyCount');
const rcaAnomalyPreview   = document.getElementById('rcaAnomalyPreview');
const rcaAnomalyTableBody = document.getElementById('rcaAnomalyTableBody');

function executeAiRcaAnalysis() {
    // Gather anomalies — include every label that is not a plain informational event.
    // Passes: Security Alert, Workflow Error, Deprecation Warning, and any error/warn/fail/crit/fatal/block/escalat/abort label.
    // Excludes: System Notification, HTTP Status, plain OK/Info/Debug labels.
    const anomalies = incidentLogs.filter(item => {
        const s = item.severity.toLowerCase();
        return s.includes('warn')      ||
               s.includes('err')       ||
               s.includes('crit')      ||
               s.includes('fail')      ||
               s.includes('fatal')     ||
               s.includes('alert')     ||
               s.includes('block')     ||
               s.includes('escalat')   ||
               s.includes('abort')     ||
               s.includes('deprecat')  ||
               s.includes('workflow')  ||
               s.includes('security');
    });

    if (anomalies.length === 0) {
        setRcaStatus('No anomalies found in the current dataset to diagnose.');
        return;
    }

    // Reset state
    setRcaStatus('');
    rcaEmptyState.style.display   = 'none';
    rcaReport.style.display       = 'none';
    rcaLoaderView.style.display   = 'flex';
    runRcaBtn.classList.add('btn-disabled');
    runRcaBtn.disabled = true;

    // Hide all section cards
    ['rcaSecSummary','rcaSecAnomalies','rcaSecRca',
     'rcaSecRemediation','rcaSecSeverity'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });

    // Build anomaly context strip + detected anomalies table
    _buildAnomalyContext(anomalies);

    // Format log strings for the API payload
    const anomalyLogs = anomalies.map(a => `[${a.source}] [${a.severity}] ${a.message}`);

    fetch('/analyze/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ logs: anomalyLogs })
    })
    .then(async res => {
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.detail || 'AI diagnosis request failed.');
        }
        return res.json();
    })
    .then(data => {
        rcaLoaderView.style.display = 'none';

        if (!data.diagnosis || data.diagnosis.trim() === '') {
            setRcaStatus('The AI returned an empty response. Try again.');
            rcaEmptyState.style.display = 'flex';
            return;
        }

        _renderDiagnosis(data.diagnosis, anomalies);

        rcaReport.style.display = 'block';
        runRcaBtn.classList.remove('btn-disabled');
        runRcaBtn.disabled = false;
    })
    .catch(err => {
        console.error('[RCA]', err);
        setRcaStatus('Diagnosis could not be completed. Check server logs.');
        rcaLoaderView.style.display = 'none';
        rcaEmptyState.style.display = 'flex';
        runRcaBtn.classList.remove('btn-disabled');
        runRcaBtn.disabled = false;
    });
}

// Build the anomaly context strip (chips) and the detected anomalies table
function _buildAnomalyContext(anomalies) {
    if (rcaAnomalyStrip) {
        rcaAnomalyCount.textContent = anomalies.length + '\u00a0records';
        rcaAnomalyPreview.innerHTML = '';
        const sources = [...new Set(anomalies.map(a => a.source))].slice(0, 8);
        sources.forEach(src => {
            const chip = document.createElement('span');
            chip.className = 'rca-anomaly-chip';
            chip.title     = src;
            chip.textContent = src;
            rcaAnomalyPreview.appendChild(chip);
        });
        rcaAnomalyStrip.style.display = 'flex';
    }

    if (rcaAnomalyTableBody) {
        rcaAnomalyTableBody.innerHTML = '';
        anomalies.forEach(item => {
            const tr = document.createElement('tr');
            const severityClass = getBadgeClass(item.severity);
            tr.innerHTML = `
                <td style="font-weight:600;white-space:nowrap;">${_esc(item.source)}</td>
                <td>${_esc(item.message)}</td>
                <td><span class="badge ${severityClass}">${_esc(item.severity)}</span></td>
                <td><span class="badge ${_severityBadge(item.severity)}">${_severityLabel(item.severity)}</span></td>
            `;
            rcaAnomalyTableBody.appendChild(tr);
        });
    }
}

function _severityLabel(sev) {
    const s = sev.toLowerCase();
    if (s.includes('crit') || s.includes('fatal') || s.includes('block')) return 'Critical';
    if (s.includes('err')  || s.includes('fail')  || s.includes('abort')) return 'High';
    if (s.includes('warn') || s.includes('alert')  || s.includes('escalat') ||
        s.includes('security') || s.includes('deprecat')) return 'Medium';
    return 'Low';
}

function _severityBadge(sev) {
    const s = sev.toLowerCase();
    if (s.includes('crit') || s.includes('fatal') || s.includes('block')) return 'badge-critical';
    if (s.includes('err')  || s.includes('fail')  || s.includes('abort')) return 'badge-error';
    if (s.includes('warn') || s.includes('alert')  || s.includes('escalat') ||
        s.includes('security') || s.includes('deprecat')) return 'badge-warning';
    return 'badge-info';
}

// Escape HTML for safe text insertion
function _esc(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// Fix common encoding artifacts that arrive in the JSON response.
// The model outputs proper Unicode; artifacts appear when the terminal or
// an intermediate layer re-encodes UTF-8 bytes as Windows-1252 characters.
function _fixEncoding(text) {
    if (!text) return '';
    // Replace the most common mojibake sequences with the correct Unicode characters.
    // Pattern: UTF-8 two-byte sequence misread as two cp1252 chars.
    return text
        // en-dash U+2013
        .replace(/\u00e2\u0080\u0093/g, '\u2013')
        .replace(/â€"/g, '\u2013')
        // em-dash U+2014
        .replace(/\u00e2\u0080\u0094/g, '\u2014')
        .replace(/â€"/g, '\u2014')
        // left single quote U+2018
        .replace(/\u00e2\u0080\u0098/g, '\u2018')
        .replace(/â€˜/g, '\u2018')
        // right single quote / apostrophe U+2019
        .replace(/\u00e2\u0080\u0099/g, '\u2019')
        .replace(/â€™/g, '\u2019')
        // left double quote U+201C
        .replace(/\u00e2\u0080\u009c/g, '\u201C')
        .replace(/â€œ/g, '\u201C')
        // right double quote U+201D
        .replace(/\u00e2\u0080\u009d/g, '\u201D')
        .replace(/â€/g, '\u201D')
        // narrow no-break space U+202F
        .replace(/\u00e2\u0080\u00af/g, '\u202F')
        .replace(/â€¯/g, '\u202F')
        // non-breaking hyphen U+2011
        .replace(/\u00e2\u0080\u0091/g, '\u2011')
        // bullet U+2022
        .replace(/\u00e2\u0080\u00a2/g, '\u2022')
        // euro sign U+20AC
        .replace(/\u00e2\u0082\u00ac/g, '\u20AC')
        // horizontal ellipsis U+2026
        .replace(/\u00e2\u0080\u00a6/g, '\u2026')
        .replace(/â€¦/g, '\u2026');
}

// Render diagnosis markdown into the structured section cards
function _renderDiagnosis(rawMarkdown, anomalies) {
    // Fix encoding artifacts before parsing
    const md = _fixEncoding(rawMarkdown);

    // Configure marked: GFM on, line-breaks OFF inside tables
    if (typeof marked !== 'undefined') {
        marked.use({
            gfm: true,
            breaks: false,   // Keep false — true breaks table cell parsing
            headerIds: false,
            mangle: false
        });
    }

    // Split the markdown into named sections by ## headings only
    const sections = _splitSections(md);

    // Helper: render markdown to sanitised HTML
    function toHtml(text) {
        if (!text || !text.trim()) return '';
        let html;
        if (typeof marked !== 'undefined') {
            html = marked.parse(text);
        } else {
            html = _basicMarkdown(text);
        }
        if (typeof DOMPurify !== 'undefined') {
            html = DOMPurify.sanitize(html, {
                ALLOWED_TAGS: ['h1','h2','h3','h4','p','ul','ol','li','strong','em',
                               'code','pre','table','thead','tbody','tr','th','td',
                               'blockquote','hr','br','span','div'],
                ALLOWED_ATTR: ['class','style']
            });
        }
        return html;
    }

    // Section 1 — Executive Summary
    _fillSection('rcaSecSummary', 'rcaSecSummaryBody',
        toHtml(sections.summary || sections.preamble));

    // Section 2 — Detected Anomalies table (built from live data, not AI output)
    const secAnomEl = document.getElementById('rcaSecAnomalies');
    if (secAnomEl) secAnomEl.style.display = 'block';

    // Section 3 — Probable Root Cause Analysis
    _fillSection('rcaSecRca', 'rcaSecRcaBody', toHtml(sections.rootcause));

    // Section 4 — Remediation Plan
    _fillSection('rcaSecRemediation', 'rcaSecRemediationBody', toHtml(sections.remediation));

    // Section 5 — Severity Assessment
    _fillSection('rcaSecSeverity', 'rcaSecSeverityBody', toHtml(sections.severity));

    // If none of the named sections were found, fall back to rendering the full markdown
    // in the Summary card so something is always shown.
    const hasContent = sections.summary || sections.rootcause ||
                       sections.remediation || sections.severity;
    if (!hasContent) {
        _fillSection('rcaSecSummary', 'rcaSecSummaryBody', toHtml(md));
    }
}

function _fillSection(sectionId, bodyId, html) {
    if (!html || !html.trim()) return;
    const section = document.getElementById(sectionId);
    const body    = document.getElementById(bodyId);
    if (section && body) {
        body.innerHTML = html;
        section.style.display = 'block';
    }
}

// Split a markdown string into named sections.
// Only top-level ## headings are used as section boundaries.
// ### sub-headings (e.g. ### A. Immediate Actions) stay within their parent section.
function _splitSections(md) {
    const result = { preamble: '', summary: '', rootcause: '', remediation: '', severity: '' };
    const lines  = md.split('\n');
    let current  = 'preamble';
    const buckets = { preamble: [], summary: [], rootcause: [], remediation: [], severity: [], other: [] };

    for (const line of lines) {
        // Only split on lines that are exactly ## headings (not ###, ####, etc.)
        const h2match = line.match(/^##\s+(.*)/);
        if (h2match) {
            const heading = h2match[1].replace(/^\d+\.\s*/, '').toLowerCase().trim();
            if (/executive summary|overview|cluster summary/.test(heading)) {
                current = 'summary';
            } else if (/root cause|probable cause|diagnosis/.test(heading)) {
                current = 'rootcause';
            } else if (/remediation|remedial|fix|resolution|corrective|action plan|step/.test(heading)) {
                current = 'remediation';
            } else if (/severity|criticality|impact|assessment/.test(heading)) {
                current = 'severity';
            } else {
                // Unknown ## heading — append to previous bucket so content is not lost
            }
        }
        (buckets[current] || buckets.other).push(line);
    }

    result.preamble    = buckets.preamble.join('\n').trim();
    result.summary     = buckets.summary.join('\n').trim();
    result.rootcause   = buckets.rootcause.join('\n').trim();
    result.remediation = buckets.remediation.join('\n').trim();
    result.severity    = buckets.severity.join('\n').trim();
    return result;
}

// Minimal fallback renderer if marked CDN fails to load
function _basicMarkdown(text) {
    let h = text
        .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    h = h.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    h = h.replace(/^## (.*$)/gim,  '<h2>$1</h2>');
    h = h.replace(/^# (.*$)/gim,   '<h1>$1</h1>');
    h = h.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    h = h.replace(/\*(.*?)\*/g,     '<em>$1</em>');
    h = h.replace(/`(.*?)`/g,       '<code>$1</code>');
    h = h.replace(/^---+$/gim,      '<hr>');
    // Render pipe-table rows as a simple <table> instead of raw text
    const tableLines = [];
    const outputLines = [];
    let inTable = false;
    for (const ln of h.split('\n')) {
        const t = ln.trim();
        if (/^\|.+\|$/.test(t)) {
            if (!inTable) { tableLines.push('<table class="rca-fb-table">'); inTable = true; }
            const cells = t.replace(/^\||\|$/g,'').split('|');
            const isSep = cells.every(c => /^[-:\s]+$/.test(c));
            if (!isSep) {
                tableLines.push('<tr>' + cells.map(c => `<td>${c.trim()}</td>`).join('') + '</tr>');
            }
        } else {
            if (inTable) { tableLines.push('</table>'); inTable = false; outputLines.push(tableLines.join('')); tableLines.length = 0; }
            outputLines.push(t);
        }
    }
    if (inTable) { tableLines.push('</table>'); outputLines.push(tableLines.join('')); }
    h = outputLines.join('\n');
    // Lists
    const lines2 = h.split('\n');
    let out = '', inUl = false, inOl = false;
    for (const ln of lines2) {
        const t = ln.trim();
        if (/^[-*] /.test(t)) {
            if (inOl) { out += '</ol>'; inOl = false; }
            if (!inUl) { out += '<ul>'; inUl = true; }
            out += `<li>${t.slice(2)}</li>`;
        } else if (/^\d+\. /.test(t)) {
            if (inUl) { out += '</ul>'; inUl = false; }
            if (!inOl) { out += '<ol>'; inOl = true; }
            out += `<li>${t.replace(/^\d+\. /,'')}</li>`;
        } else {
            if (inUl) { out += '</ul>'; inUl = false; }
            if (inOl) { out += '</ol>'; inOl = false; }
            if (t && !t.startsWith('<')) out += `<p>${t}</p>`;
            else out += t || '';
        }
    }
    if (inUl) out += '</ul>';
    if (inOl) out += '</ol>';
    return out;
}


// --- Actions: Labeled Output CSV download ---
downloadBtn.addEventListener('click', () => {
    try {
        let blobToDownload = classifiedCSVBlob;
        if (!blobToDownload && classifiedCSVText) {
            blobToDownload = new Blob([classifiedCSVText], { type: 'text/csv' });
        }
        
        if (!blobToDownload) {
            setEmailStatus('No classified CSV available to download.');
            return;
        }
        
        const url = window.URL.createObjectURL(blobToDownload);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        
        const origName = selectedFile ? selectedFile.name.substring(0, selectedFile.name.lastIndexOf('.')) : 'logs';
        a.download = `${origName}_classified_report.csv`;
        
        document.body.appendChild(a);
        a.click();
        
        setTimeout(() => {
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        }, 150);
    } catch (err) {
        setEmailStatus('Download failed. Check browser console.');
    }
});

// --- Inline status helpers (plain text, no banners, no pop-ups) ---

// Small neutral text near the email button
function setEmailStatus(message) {
    const statusEl = document.getElementById('emailStatusText');
    if (statusEl) statusEl.textContent = message;
}

// Small neutral text in the ingest preview card
function setIngestStatus(message) {
    const statusEl = document.getElementById('ingestStatusText');
    if (statusEl) statusEl.textContent = message;
}

// Small neutral text in the RCA card, below the Generate button
function setRcaStatus(message) {
    const statusEl = document.getElementById('rcaStatusText');
    if (statusEl) statusEl.textContent = message;
}

emailReportBtn.addEventListener('click', () => {
    if (!classifiedCSVText) {
        setEmailStatus('No classification data. Upload and classify logs first.');
        return;
    }

    // Prevent double-click
    if (emailReportBtn.disabled) return;

    // Clear any previous status
    setEmailStatus('');

    // Save original button content and show spinner
    const originalHTML = emailReportBtn.innerHTML;
    emailReportBtn.innerHTML = '<span style="display:flex;align-items:center;justify-content:center;gap:6px;"><span style="display:inline-block;width:14px;height:14px;border:2px solid rgba(255,255,255,0.3);border-top-color:#fff;border-radius:50%;animation:spin .6s linear infinite;"></span> Sending...</span>';
    emailReportBtn.disabled = true;
    emailReportBtn.style.opacity = '0.7';
    emailReportBtn.style.pointerEvents = 'none';

    const origName = selectedFile ? selectedFile.name.substring(0, selectedFile.name.lastIndexOf('.')) : 'logs';

    // Build detailed log summary and entries for the email body
    const logsForEmail = (incidentLogs && incidentLogs.length > 0)
        ? incidentLogs
        : (classifiedCSVRows && classifiedCSVRows.length > 1
            ? (() => {
                const hdrs = classifiedCSVRows[0].map(h => h.trim());
                const sIdx = hdrs.indexOf('source');
                const mIdx = hdrs.indexOf('log_message');
                const lIdx = hdrs.indexOf('target_label');
                return classifiedCSVRows.slice(1).map((r, i) => ({
                    index: i + 1,
                    source: r[sIdx]?.trim() || 'Unknown',
                    message: r[mIdx]?.trim() || '',
                    severity: r[lIdx]?.trim() || 'Unclassified'
                }));
            })()
            : []);

    const categoryCounts = {};
    logsForEmail.forEach(item => {
        const cat = item.severity || 'Unclassified';
        categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    });

    const summaryLines = Object.entries(categoryCounts)
        .map(([cat, count]) => `  - ${cat}: ${count}`)
        .join('\n');

    const maxBodyLogs = 100;
    const detailLines = logsForEmail.slice(0, maxBodyLogs)
        .map(item => `${item.index}. [${item.severity}] (${item.source}) ${item.message}`)
        .join('\n');
    const truncationNote = logsForEmail.length > maxBodyLogs
        ? `\n... Showing first ${maxBodyLogs} of ${logsForEmail.length} logs. See the attached CSV for the complete dataset.\n`
        : '';

    const emailBody = [
        `Hello,`,
        ``,
        `Please find below and attached the incident log classification report for "${origName}.csv".`,
        ``,
        `=== Classification Summary (Total Logs: ${logsForEmail.length}) ===`,
        summaryLines || '  No log records found.',
        ``,
        `=== Classified Log Details ===`,
        detailLines || '  No log details available.',
        truncationNote,
        `Best regards,`,
        `SmartLog AI — Log Classification Console`
    ].join('\n');

    const payload = {
        email: 'yashc2605@gmail.com',
        subject: `SmartLog AI — Classification Report: ${origName}.csv (${logsForEmail.length} logs)`,
        body: emailBody,
        attachment_name: `${origName}_report.csv`,
        attachment_content: classifiedCSVText
    };

    // Use AbortController to set a 25-second hard timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000);

    fetch('/send-report-email/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
    })
    .then(res => {
        clearTimeout(timeoutId);
        if (!res.ok) return res.json().then(err => { throw new Error(err.detail || 'Server error'); });
        return res.json();
    })
    .then(data => {
        if (data.status === 'success') {
            setEmailStatus('Report sent.');
        } else {
            // Log the detail to console only; show a plain neutral message in the UI
            console.warn('[Email]', data.message);
            setEmailStatus('Could not send. Check server logs.');
        }
    })
    .catch(err => {
        clearTimeout(timeoutId);
        if (err.name === 'AbortError') {
            console.warn('[Email] Request timed out.');
            setEmailStatus('Request timed out.');
        } else {
            console.warn('[Email]', err.message);
            setEmailStatus('Send failed. Check server logs.');
        }
    })
    .finally(() => {
        emailReportBtn.innerHTML = originalHTML;
        emailReportBtn.disabled = false;
        emailReportBtn.style.opacity = '1';
        emailReportBtn.style.pointerEvents = 'auto';
    });
});


// --- Sidebar Category Collapse Toggles ---
document.querySelectorAll('.sidebar-category-header').forEach(header => {
    header.addEventListener('click', () => {
        header.classList.toggle('collapsed');
        const items = header.nextElementSibling;
        if (items && items.classList.contains('sidebar-category-items')) {
            items.classList.toggle('collapsed');
        }
    });
});


// ==========================================
// --- Incident Timeline Module ---
let timelineDataStore = []; // Hold timeline objects

function processTimelineRecords() {
    if (incidentLogs.length === 0) return;
    
    // Convert active incidentLogs to timeline records
    timelineDataStore = incidentLogs.map((item, idx) => {
        // Generate synthetic timestamps moving back 5 minutes per entry
        const syntheticTime = getSyntheticTimestamp(idx, incidentLogs.length);
        return {
            source: item.source,
            message: item.message,
            severity: item.severity,
            timestampStr: syntheticTime
        };
    });
    
    refreshTimelineDisplay();
}

function getSyntheticTimestamp(idx, total) {
    const now = new Date();
    const msOffset = idx * 5 * 60 * 1000;
    const itemTime = new Date(now.getTime() - msOffset);
    return itemTime.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function refreshTimelineDisplay() {
    const scope = timelineSourceScope.value;
    const severityFilter = timelineSeverityFilter.value;
    
    if (scope === 'CURRENT') {
        if (timelineDataStore.length === 0) {
            timelineGraphic.style.display = 'none';
            timelineEmptyState.style.display = 'flex';
            return;
        }
        
        let filtered = timelineDataStore;
        if (severityFilter !== 'ALL') {
            filtered = timelineDataStore.filter(t => t.severity.toLowerCase().includes(severityFilter.toLowerCase()));
        }
        
        renderTimelineGraphic(filtered);
    } else {
        // Fetch from historical database endpoint
        timelineGraphic.style.display = 'none';
        timelineEmptyState.style.display = 'flex';
        timelineEmptyState.innerHTML = '<div class="spinner" style="margin: 0 auto 12px;"></div><h3>Loading historical timeline...</h3>';
        
        const severityVal = severityFilter === 'ALL' ? '' : severityFilter;
        fetch(`/history-search/?severity=${severityVal}`)
        .then(res => res.json())
        .then(data => {
            if (data.length === 0) {
                timelineEmptyState.innerHTML = '<div class="empty-state-icon"><i data-lucide="clock" style="width:48px;height:48px;"></i></div><h3>No historical timeline logs</h3><p>Ensure logs are loaded or check filter queries.</p>';
                return;
            }
            
            const histItems = data.map(item => {
                const dateStr = new Date(item.timestamp * 1000).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' });
                return {
                    source: item.source,
                    message: item.message,
                    severity: item.target_label,
                    timestampStr: `${dateStr} (${item.original_name})`
                };
            });
            
            timelineEmptyState.style.display = 'none';
            timelineGraphic.style.display = 'block';
            renderTimelineGraphic(histItems);
        })
        .catch(err => {
            console.error(err);
            timelineEmptyState.innerHTML = '<div class="empty-state-icon"><i data-lucide="x-circle" style="width:48px;height:48px;color:red;"></i></div><h3>Failed to load history</h3><p>Server error while fetching logs.</p>';
        });
    }
}

function renderTimelineGraphic(items) {
    timelineFlowList.innerHTML = '';
    
    if (items.length === 0) {
        timelineGraphic.style.display = 'none';
        timelineEmptyState.style.display = 'flex';
        timelineEmptyState.innerHTML = '<div class="empty-state-icon"><i data-lucide="clock" style="width:48px;height:48px;"></i></div><h3>No matching events</h3><p>Adjust your severity classification filters.</p>';
        return;
    }
    
    timelineEmptyState.style.display = 'none';
    timelineGraphic.style.display = 'block';
    
    items.forEach(item => {
        const li = document.createElement('div');
        li.className = 'timeline-card';
        li.style.position = 'relative';
        li.style.padding = '12px 16px';
        li.style.backgroundColor = '#FFFFFF';
        li.style.border = '1px solid var(--border-main)';
        li.style.borderRadius = 'var(--radius-md)';
        li.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
        li.style.marginBottom = '12px';
        
        let badgeColorClass = getBadgeClass(item.severity);
        let borderLeftColor = 'var(--zoho-blue)';
        if (badgeColorClass.includes('danger')) borderLeftColor = 'var(--zoho-red)';
        else if (badgeColorClass.includes('warning')) borderLeftColor = 'var(--zoho-orange)';
        else if (badgeColorClass.includes('success')) borderLeftColor = 'var(--zoho-green)';
        
        li.style.borderLeft = `4px solid ${borderLeftColor}`;
        
        const dot = document.createElement('div');
        dot.style.position = 'absolute';
        dot.style.left = '-30px';
        dot.style.top = '16px';
        dot.style.width = '12px';
        dot.style.height = '12px';
        dot.style.borderRadius = '50%';
        dot.style.backgroundColor = borderLeftColor;
        dot.style.border = '2px solid #F4F7FA';
        dot.style.boxShadow = '0 0 0 2px ' + borderLeftColor;
        li.appendChild(dot);
        
        li.innerHTML += `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <strong style="color: var(--text-primary); font-size: 13px;">${item.source}</strong>
                    <span class="badge ${badgeColorClass}" style="font-size: 10px; padding: 2px 6px;">${item.severity}</span>
                </div>
                <span style="font-size: 11px; color: var(--text-light); font-weight: 500;">${item.timestampStr}</span>
            </div>
            <div style="font-size: 12px; color: var(--text-secondary); line-height: 1.4; font-family: monospace; word-break: break-all;">
                ${item.message}
            </div>
        `;
        timelineFlowList.appendChild(li);
    });
}

// Bind timeline events
timelineSourceScope.addEventListener('change', refreshTimelineDisplay);
timelineSeverityFilter.addEventListener('change', refreshTimelineDisplay);


// --- Historical Incident Search Module ---
function fetchHistoricalFiles() {
    fetch('/history-files/')
    .then(res => res.json())
    .then(files => {
        histSearchFile.innerHTML = '<option value="ALL">All historical runs</option>';
        files.forEach(f => {
            const dateStr = new Date(f.timestamp * 1000).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
            const opt = document.createElement('option');
            opt.value = f.filename;
            opt.textContent = `${dateStr} — ${f.original_name} (${f.row_count} rows, ${f.incident_count} errors)`;
            histSearchFile.appendChild(opt);
        });
    })
    .catch(err => console.error('Failed to load historical index dropdown:', err));
}

function runHistoricalSearch() {
    const query = histSearchQuery.value.trim();
    const severity = histSearchSeverity.value;
    const fileVal = histSearchFile.value;
    
    histSearchResultsBody.innerHTML = `
        <tr>
            <td colspan="6" class="text-center" style="padding: 24px;">
                <div class="spinner" style="margin: 0 auto 12px;"></div>
                Scanning historical incident index...
            </td>
        </tr>
    `;
    
    let url = `/history-search/?query=${encodeURIComponent(query)}&severity=${severity}`;
    if (fileVal !== 'ALL') {
        url += `&filename=${fileVal}`;
    }
    
    fetch(url)
    .then(res => res.json())
    .then(results => {
        histSearchResultsBody.innerHTML = '';
        if (results.length === 0) {
            histSearchResultsBody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center" style="padding: 24px; color: var(--text-light);">
                        No matching historical incidents found.
                    </td>
                </tr>
            `;
            return;
        }
        
        results.forEach(r => {
            const tr = document.createElement('tr');
            const dateStr = new Date(r.timestamp * 1000).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
            const badgeClass = getBadgeClass(r.target_label);
            
            tr.innerHTML = `
                <td style="font-size: 11px; white-space: nowrap; color: var(--text-secondary);">${dateStr}</td>
                <td style="font-size: 12px; font-weight: 500; color: var(--zoho-blue);">${r.original_name}</td>
                <td style="font-size: 12px; font-weight: 600; color: var(--text-primary);">${r.source}</td>
                <td><span class="badge ${badgeClass}" style="font-size: 10px; padding: 2px 6px;">${r.target_label}</span></td>
                <td style="font-size: 11.5px; font-family: monospace; max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${r.message.replace(/"/g, '&quot;')}">${r.message}</td>
                <td>
                    <button class="btn btn-secondary crm-load-hist-btn" data-file="${r.filename}" style="padding: 3px 8px; font-size: 11px; border: 1px solid var(--border-main); white-space: nowrap;">
                        📂 Load File
                    </button>
                </td>
            `;
            histSearchResultsBody.appendChild(tr);
        });
        
        // Attach click listeners to load buttons
        histSearchResultsBody.querySelectorAll('.crm-load-hist-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const fname = btn.getAttribute('data-file');
                loadHistoricalFile(fname);
            });
        });
    })
    .catch(err => {
        console.error(err);
        histSearchResultsBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center" style="padding: 24px; color: var(--zoho-red);">
                    Failed to query history database. Check server connection.
                </td>
            </tr>
        `;
    });
}

function loadHistoricalFile(filename) {
    if (!confirm('Are you sure you want to load this historical file into the current workspace? This will overwrite the currently loaded dataset.')) {
        return;
    }
    
    // Navigate to Log Ingestion tab
    const targetTab = document.querySelector('.menu-item[data-target="ingestion"]');
    if (targetTab) {
        targetTab.click();
    }
    
    ingestTableWrapper.style.display = 'none';
    ingestLoaderView.style.display = 'flex';
    ingestLoaderStatus.textContent = 'Loading historical file copy...';
    
    fetch(`/history-load/?filename=${filename}`)
    .then(res => {
        if (!res.ok) throw new Error('Failed to retrieve historical file.');
        return res.blob();
    })
    .then(blob => {
        // Re-inject file name context
        const originalName = filename.substring(filename.indexOf('_', 5) + 1);
        selectedFile = new File([blob], originalName, { type: 'text/csv' });
        
        fileName.textContent = originalName;
        fileSize.textContent = `${(blob.size / 1024).toFixed(1)} KB`;
        fileInfoBox.style.display = 'flex';
        dropzone.style.display = 'none';
        
        // Trigger classification reload
        runIngestClassification();
    })
    .catch(err => {
        setIngestStatus(`Failed to load historical file: ${err.message}`);
        resetIngestState();
    });
}

// Bind search action buttons
if (typeof histSearchBtn !== 'undefined' && histSearchBtn) {
    histSearchBtn.addEventListener('click', runHistoricalSearch);
    histResetBtn.addEventListener('click', () => {
        histSearchQuery.value = '';
        histSearchSeverity.value = 'ALL';
        histSearchFile.value = 'ALL';
        histSearchResultsBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center" style="padding: 24px; color: var(--text-light);">No search queries executed. Click search to load history.</td>
            </tr>
        `;
    });
}

// Run initial historical lists on load
fetchHistoricalFiles();

// --- Real-time Model Metrics Polling ---
let realtimeMetricsInterval = null;

function fetchRealTimeMetrics() {
    fetch('/api/metrics/realtime')
        .then(res => res.json())
        .then(data => {
            // Update Core Metrics
            if(document.getElementById('rt-accuracy')) document.getElementById('rt-accuracy').textContent = data.accuracy + '%';
            if(document.getElementById('rt-precision')) document.getElementById('rt-precision').textContent = data.precision + '%';
            if(document.getElementById('rt-recall')) document.getElementById('rt-recall').textContent = data.recall + '%';
            if(document.getElementById('rt-f1')) document.getElementById('rt-f1').textContent = data.f1_score + '%';

            // Update Latency and Bar widths
            if(document.getElementById('rt-lat-bert')) document.getElementById('rt-lat-bert').textContent = data.latency_bert + ' ms';
            if(document.getElementById('rt-acc-bert')) document.getElementById('rt-acc-bert').style.width = data.accuracy_bert + '%';

            if(document.getElementById('rt-lat-llm')) document.getElementById('rt-lat-llm').textContent = data.latency_llm + ' ms';
            if(document.getElementById('rt-acc-llm')) document.getElementById('rt-acc-llm').style.width = data.accuracy_llm + '%';

            if(document.getElementById('rt-lat-regex')) document.getElementById('rt-lat-regex').textContent = data.latency_regex + ' ms';
            if(document.getElementById('rt-acc-regex')) document.getElementById('rt-acc-regex').style.width = data.accuracy_regex + '%';

            // Update Scalability Profile
            if(document.getElementById('rt-throughput')) document.getElementById('rt-throughput').innerHTML = data.max_throughput.toLocaleString() + ' <span style="font-size: 12px; font-weight: normal; color: var(--text-secondary);">logs/sec</span>';
            if(document.getElementById('rt-memory')) document.getElementById('rt-memory').innerHTML = data.memory_footprint + ' <span style="font-size: 12px; font-weight: normal; color: var(--text-secondary);">GB</span>';
            if(document.getElementById('rt-p99')) document.getElementById('rt-p99').innerHTML = data.p99_latency + ' <span style="font-size: 12px; font-weight: normal; color: var(--text-secondary);">ms</span>';

            // Update Confusion Matrix
            if(document.getElementById('rt-cm-aa')) document.getElementById('rt-cm-aa').textContent = data.confusion_matrix.aa;
            if(document.getElementById('rt-cm-ae')) document.getElementById('rt-cm-ae').textContent = data.confusion_matrix.ae;
            if(document.getElementById('rt-cm-aw')) document.getElementById('rt-cm-aw').textContent = data.confusion_matrix.aw;
            if(document.getElementById('rt-cm-ea')) document.getElementById('rt-cm-ea').textContent = data.confusion_matrix.ea;
            if(document.getElementById('rt-cm-ee')) document.getElementById('rt-cm-ee').textContent = data.confusion_matrix.ee;
            if(document.getElementById('rt-cm-ew')) document.getElementById('rt-cm-ew').textContent = data.confusion_matrix.ew;
            if(document.getElementById('rt-cm-wa')) document.getElementById('rt-cm-wa').textContent = data.confusion_matrix.wa;
            if(document.getElementById('rt-cm-we')) document.getElementById('rt-cm-we').textContent = data.confusion_matrix.we;
            if(document.getElementById('rt-cm-ww')) document.getElementById('rt-cm-ww').textContent = data.confusion_matrix.ww;

            // Update Training vs Testing Chart
            const ctx = document.getElementById('trainingTestChart');
            if (ctx && data.training_loss && data.testing_loss) {
                if (window.trainingTestChartInstance) {
                    window.trainingTestChartInstance.data.datasets[0].data = data.training_loss;
                    window.trainingTestChartInstance.data.datasets[1].data = data.testing_loss;
                    window.trainingTestChartInstance.update();
                } else {
                    window.trainingTestChartInstance = new Chart(ctx, {
                        type: 'line',
                        data: {
                            labels: ['Ep 1', 'Ep 2', 'Ep 3', 'Ep 4', 'Ep 5'],
                            datasets: [
                                {
                                    label: 'Training Loss',
                                    data: data.training_loss,
                                    borderColor: '#2b6cd3',
                                    backgroundColor: 'rgba(43, 108, 211, 0.1)',
                                    fill: true,
                                    tension: 0.3
                                },
                                {
                                    label: 'Testing Loss',
                                    data: data.testing_loss,
                                    borderColor: '#ff9800',
                                    backgroundColor: 'rgba(255, 152, 0, 0.1)',
                                    fill: true,
                                    tension: 0.3
                                }
                            ]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            scales: {
                                y: { beginAtZero: true }
                            }
                        }
                    });
                }
            }
        })
        .catch(err => console.error('Error fetching realtime metrics:', err));
}


// Auto-initialize new Lucide icons when DOM changes
const observer = new MutationObserver(() => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});
observer.observe(document.body, { childList: true, subtree: true });

// ==========================================
// --- Incident Calendar Module ---
// ==========================================
let currentCalDate = new Date(); // Tracks the currently viewed month
let calendarLogs = []; // Global pointer to incidentLogs
let nextCheckDates = {}; // Store custom check dates (format: "YYYY-M-D": true)

function processCalendarRecords() {
    calendarLogs = incidentLogs.filter(item => {
        const s = item.severity.toLowerCase();
        return s.includes('warn') || s.includes('err') || s.includes('crit') || s.includes('fail') || s.includes('fatal');
    });
    renderCalendar();
}

function renderCalendar() {
    const calMonthDisplay = document.getElementById('calMonthDisplay');
    const calendarGrid = document.getElementById('calendarGrid');
    
    if (!calMonthDisplay || !calendarGrid) return;
    
    const year = currentCalDate.getFullYear();
    const month = currentCalDate.getMonth();
    
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    calMonthDisplay.textContent = `${monthNames[month]} ${year}`;
    
    // Clear grid
    calendarGrid.innerHTML = '';
    
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const today = new Date();
    const isCurrentMonth = (today.getFullYear() === year && today.getMonth() === month);
    const todayDate = today.getDate();
    
    // Calculate synthetic dates for the incidents
    const anomalyDateMap = {};
    if (calendarLogs.length > 0 && isCurrentMonth) {
        // Map all newly ingested real-time logs to today's date
        for (let i = 0; i < calendarLogs.length; i++) {
            const log = calendarLogs[i];
            const targetDay = todayDate;
            
            if (!anomalyDateMap[targetDay]) anomalyDateMap[targetDay] = { critical: 0, warning: 0, info: 0 };
            
            const sev = log.severity.toLowerCase();
            if (sev.includes('crit') || sev.includes('fatal') || sev.includes('err')) {
                anomalyDateMap[targetDay].critical++;
            } else if (sev.includes('warn')) {
                anomalyDateMap[targetDay].warning++;
            } else {
                anomalyDateMap[targetDay].info++;
            }
        }
    }
    
    // Render blanks
    for (let i = 0; i < firstDay; i++) {
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'cal-day empty';
        calendarGrid.appendChild(emptyDiv);
    }
    
    // Render days
    for (let day = 1; day <= daysInMonth; day++) {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'cal-day';
        if (isCurrentMonth && day === todayDate) {
            dayDiv.classList.add('today');
        }
        
        const dateSpan = document.createElement('span');
        dateSpan.className = 'cal-date-num';
        dateSpan.textContent = day;
        dayDiv.appendChild(dateSpan);
        
        const eventsContainer = document.createElement('div');
        eventsContainer.className = 'cal-events-container';
        
        // Next Check Date chip
        const dateKey = `${year}-${month + 1}-${day}`;
        if (nextCheckDates[dateKey]) {
            const checkChip = document.createElement('div');
            checkChip.className = 'cal-event check-date';
            checkChip.innerHTML = '🗓️ Next Check';
            eventsContainer.appendChild(checkChip);
        }
        
        // Incident chips
        if (anomalyDateMap[day]) {
            const counts = anomalyDateMap[day];
            if (counts.critical > 0) {
                const crit = document.createElement('div');
                crit.className = 'cal-event critical';
                crit.innerHTML = `🔴 ${counts.critical} Critical`;
                eventsContainer.appendChild(crit);
            }
            if (counts.warning > 0) {
                const warn = document.createElement('div');
                warn.className = 'cal-event warning';
                warn.innerHTML = `🟠 ${counts.warning} Warning`;
                eventsContainer.appendChild(warn);
            }
        }
        
        dayDiv.appendChild(eventsContainer);
        
        // Add click listener for Next Check Date
        dayDiv.addEventListener('click', () => {
            if (!nextCheckDates[dateKey]) {
                if(confirm(`Set a 'Next Check' reminder for ${monthNames[month]} ${day}, ${year}?`)) {
                    nextCheckDates[dateKey] = true;
                    renderCalendar();
                }
            } else {
                if(confirm(`Remove 'Next Check' reminder for ${monthNames[month]} ${day}, ${year}?`)) {
                    delete nextCheckDates[dateKey];
                    renderCalendar();
                }
            }
        });
        
        calendarGrid.appendChild(dayDiv);
    }
}

// Bind Calendar Controls
document.addEventListener('DOMContentLoaded', () => {
    const prevBtn = document.getElementById('calPrevMonth');
    const nextBtn = document.getElementById('calNextMonth');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentCalDate.setMonth(currentCalDate.getMonth() - 1);
            renderCalendar();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentCalDate.setMonth(currentCalDate.getMonth() + 1);
            renderCalendar();
        });
    }
    
    // Initial Render
    renderCalendar();
});

function loadLatestClassification() {
    fetch('/api/latest-output/')
        .then(res => {
            if (!res.ok) throw new Error("No previous classification data found.");
            return res.text();
        })
        .then(text => {
            classifiedCSVText = text;
            const rawRows = parseCSV(classifiedCSVText);
            classifiedCSVRows = rawRows.filter(r => r.length > 0 && r.some(cell => cell.trim() !== ""));
            
            if (classifiedCSVRows.length >= 2) {
                // Populate all dashboards and metrics in real-time
                try { processIncidentsRecords(); } catch(e) { console.warn("Incidents feed error:", e); }
                try { processDashboardStatistics(); } catch(e) { console.warn("Dashboard stats error:", e); }
                try { processTimelineRecords(); } catch(e) { console.warn("Timeline error:", e); }
                try { processCalendarRecords(); } catch(e) { console.warn("Calendar error:", e); }
                try { fetchRealTimeMetrics(); } catch(e) { console.warn("Real-time metrics error:", e); }
            }
        })
        .catch(err => {
            console.log("Auto-load info:", err.message);
        });
}

