// ============================================================
// INVENTRA AI – Theme + Shared Component Engine
// Works from file:// — no modules, no imports
// ============================================================

// ---------- THEME ----------
(function () {
  const saved = localStorage.getItem('inventra-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = saved ? saved === 'dark' : prefersDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
})();

window.InventraTheme = {
  toggle() {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('inventra-theme', next);
    // Update all toggle icons on the page
    document.querySelectorAll('.theme-icon-sun').forEach(el => el.style.display = next === 'dark' ? 'none' : 'block');
    document.querySelectorAll('.theme-icon-moon').forEach(el => el.style.display = next === 'dark' ? 'block' : 'none');
  },
  init() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('.theme-icon-sun').forEach(el => el.style.display = isDark ? 'none' : 'block');
    document.querySelectorAll('.theme-icon-moon').forEach(el => el.style.display = isDark ? 'block' : 'none');
  }
};

// ---------- SVG ICONS ----------
window.Icons = {
  box: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`,
  chart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`,
  alert: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
  brain: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 1 4 4"/><path d="M8 6a4 4 0 0 0-4 4 4 4 0 0 0 4 4"/><path d="M16 6a4 4 0 0 1 4 4 4 4 0 0 1-4 4"/><path d="M8 14a4 4 0 0 0 4 4 4 4 0 0 0 4-4"/><path d="M12 22v-4"/></svg>`,
  home: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`,
  info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`,
  arrow: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`,
  transfer: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>`,
  trending: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>`,
  sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
  moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
  play: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
  warning: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
  users: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
  dollar: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
  search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
};

// ---------- LOGO HTML ----------
window.logoHTML = `
  <div class="navbar-logo">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
      <line x1="12" y1="22.08" x2="12" y2="12"></line>
    </svg>
  </div>
  <span class="navbar-title">Inventra<span>AI</span></span>
`;

// ---------- THEME TOGGLE BUTTON HTML ----------
window.themeToggleBtn = `
  <button class="btn-icon" onclick="InventraTheme.toggle()" title="Toggle Light/Dark Mode">
    <span class="theme-icon-sun">${Icons.sun}</span>
    <span class="theme-icon-moon" style="display:none">${Icons.moon}</span>
  </button>
`;

// ---------- BUILD SIDEBAR ----------
window.buildSidebar = function(activePage) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Icons.home, href: 'dashboard.html' },
    { id: 'inventory', label: 'Inventory', icon: Icons.box, href: 'inventory.html' },
    { id: 'insights', label: 'AI Insights', icon: Icons.brain, href: 'insights.html' },
    { id: 'alerts', label: 'Alerts', icon: Icons.alert, href: 'alerts.html' },
    { id: 'about', label: 'About', icon: Icons.info, href: 'about.html' },
  ];

  return `
    <aside class="sidebar">
      <div class="sidebar-logo-area">
        <a href="index.html" style="display:flex;align-items:center;gap:12px;text-decoration:none">
          ${window.logoHTML}
        </a>
      </div>
      <nav class="sidebar-nav">
        <div class="sidebar-label">Navigation</div>
        ${navItems.map(item => `
          <a href="${item.href}" class="nav-item ${activePage === item.id ? 'active' : ''}" style="text-decoration:none">
            ${item.icon}
            <span>${item.label}</span>
          </a>
        `).join('')}
      </nav>
      <div class="sidebar-footer">
        <div class="sim-status">
          <span style="width:8px;height:8px;border-radius:50%;background:var(--accent-emerald);display:inline-block;animation:pulse 2s infinite"></span>
          AI Engine Live
        </div>
      </div>
    </aside>
  `;
};

// ---------- BUILD APP NAVBAR ----------
window.buildNavbar = function(pageTitle, pageSubtitle) {
  return `
    <nav class="navbar">
      <div style="display:flex;align-items:center;gap:8px">
        <div>
          <div style="font-family:'Outfit',sans-serif;font-weight:700;font-size:1rem;">${pageTitle}</div>
          <div style="font-size:0.75rem;color:var(--text-muted)">${pageSubtitle}</div>
        </div>
      </div>
      <div class="navbar-actions">
        ${window.themeToggleBtn}
        <a href="index.html" class="btn btn-secondary" style="font-size:0.8rem;padding:8px 16px">← Home</a>
      </div>
    </nav>
  `;
};

// ---------- SIMULATION OVERLAY ----------
window.simOverlayHTML = `
  <div id="sim-overlay">
    <div class="sim-spinner"></div>
    <div style="color:white;font-family:'Outfit',sans-serif;font-size:1.25rem;font-weight:700;margin-bottom:8px">Running AI Simulation...</div>
    <div style="color:rgba(255,255,255,0.5);font-size:0.875rem;margin-bottom:20px">Analysing 12 warehouses · Calculating optimal transfers</div>
    <div class="sim-progress-bar"><div class="sim-progress-fill" id="sim-progress"></div></div>
    <div style="color:rgba(255,255,255,0.4);font-size:0.75rem;margin-top:12px" id="sim-step-label">Initialising engine...</div>
  </div>
`;

window.runSimulationAnimation = function(onComplete) {
  const overlay = document.getElementById('sim-overlay');
  const fill = document.getElementById('sim-progress');
  const label = document.getElementById('sim-step-label');
  const steps = [
    'Scanning inventory levels...',
    'Calculating demand forecast...',
    'Identifying critical nodes...',
    'Computing optimal transfers...',
    'Estimating revenue impact...',
    'Finalising recommendations...',
  ];
  overlay.classList.add('active');
  let pct = 0;
  let stepIdx = 0;

  const interval = setInterval(() => {
    pct += 2;
    fill.style.width = pct + '%';
    const newStep = Math.floor((pct / 100) * steps.length);
    if (newStep !== stepIdx && newStep < steps.length) {
      stepIdx = newStep;
      label.textContent = steps[stepIdx];
    }
    if (pct >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        overlay.classList.remove('active');
        onComplete && onComplete();
      }, 500);
    }
  }, 25);
};

// ---------- INLINE BAR CHART RENDERER ----------
window.renderBarChart = function(containerId, data, colorFn) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const max = Math.max(...data.map(d => d.value));
  container.innerHTML = `
    <div class="bar-chart-wrap">
      ${data.map(d => {
        const h = Math.max(4, (d.value / max) * 100);
        return `
          <div class="bar-item">
            <div style="flex:1;display:flex;align-items:flex-end;width:100%">
              <div class="bar-fill" style="height:${h}%;background:${colorFn ? colorFn(d) : 'linear-gradient(180deg,var(--accent-pink),var(--accent-blue))'}" title="${d.label}: ${d.value}">
                <span class="bar-val" style="color:var(--text-primary)">${d.value}</span>
              </div>
            </div>
            <div class="bar-label" style="width:100%">${d.label}</div>
          </div>
        `;
      }).join('')}
    </div>
  `;
};

// ---------- INLINE SVG LINE CHART RENDERER ----------
window.renderLineChart = function(containerId, datasets) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const W = container.clientWidth || 500;
  const H = 180;
  const PAD = { top: 20, right: 16, bottom: 32, left: 40 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;

  const allVals = datasets.flatMap(ds => ds.data);
  const minV = Math.min(...allVals) * 0.95;
  const maxV = Math.max(...allVals) * 1.05;
  const xLabels = datasets[0].labels;

  const toX = i => PAD.left + (i / (xLabels.length - 1)) * chartW;
  const toY = v => PAD.top + chartH - ((v - minV) / (maxV - minV)) * chartH;

  const gridLines = 4;
  let gridSVG = '';
  for (let i = 0; i <= gridLines; i++) {
    const y = PAD.top + (i / gridLines) * chartH;
    const val = Math.round(maxV - (i / gridLines) * (maxV - minV));
    gridSVG += `<line x1="${PAD.left}" y1="${y}" x2="${PAD.left + chartW}" y2="${y}" stroke="var(--border)" stroke-dasharray="4,4"/>`;
    gridSVG += `<text x="${PAD.left - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--text-muted)">${val}</text>`;
  }

  xLabels.filter((_, i) => i % 3 === 0 || i === xLabels.length - 1).forEach((label, idx) => {
    const realIdx = idx * 3 >= xLabels.length ? xLabels.length - 1 : idx * 3;
    gridSVG += `<text x="${toX(realIdx)}" y="${H - 4}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${label}</text>`;
  });

  const lineSVG = datasets.map(ds => {
    const pts = ds.data.map((v, i) => `${toX(i)},${toY(v)}`).join(' ');
    const fillPts = [
      `${toX(0)},${PAD.top + chartH}`,
      ...ds.data.map((v, i) => `${toX(i)},${toY(v)}`),
      `${toX(ds.data.length - 1)},${PAD.top + chartH}`
    ].join(' ');
    return `
      <polygon points="${fillPts}" fill="${ds.color}" opacity="0.08"/>
      <polyline points="${pts}" fill="none" stroke="${ds.color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${toX(ds.data.length - 1)}" cy="${toY(ds.data[ds.data.length - 1])}" r="4" fill="${ds.color}"/>
    `;
  }).join('');

  const legend = datasets.map(ds => `
    <div style="display:flex;align-items:center;gap:6px;font-size:0.75rem;color:var(--text-secondary)">
      <div style="width:24px;height:3px;border-radius:99px;background:${ds.color}"></div>${ds.name}
    </div>
  `).join('');

  container.innerHTML = `
    <div style="display:flex;justify-content:flex-end;gap:16px;margin-bottom:8px">${legend}</div>
    <svg width="${W}" height="${H}" class="line-chart-svg" style="overflow:visible">
      ${gridSVG}${lineSVG}
    </svg>
  `;
};

// ---------- SCROLL REVEAL ----------
window.initScrollReveal = function() {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
};
