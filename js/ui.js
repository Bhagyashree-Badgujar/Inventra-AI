import { calculateRisk, calculateTransfers, generateInsights } from './simulation.js';
import { generateHistory } from './data.js';

// Renders the Sidebar Navigation
export const renderSidebarNav = () => {
    const nav = document.getElementById('sidebar-nav');
    const items = [
        { name: 'Global Engine', icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>', active: true },
        { name: 'Network Topology', icon: '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>' },
        { name: 'Transfer Manifest', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><path d="M16 13H8"></path><path d="M16 17H8"></path><path d="M10 9H8"></path>' },
        { name: 'Predictive Models', icon: '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>' },
        { name: 'System Settings', icon: '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>' }
    ];

    nav.innerHTML = items.map(item => `
        <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${item.active ? 'bg-gradient-to-r from-neonIndigo/20 to-transparent text-white border-l-2 border-neonIndigo shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" class="${item.active ? 'text-neonIndigo' : 'currentColor'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${item.icon}</svg>
            <span class="font-medium text-sm tracking-wide">${item.name}</span>
        </a>
    `).join('');
};

// Renders the top KPI cards
export const renderKPIs = (data, daysToPredict = 0) => {
    const container = document.getElementById('kpi-container');
    const totalInventory = data.reduce((sum, item) => sum + item.stock, 0);
    const predictedRiskItems = data.filter(i => {
        const risk = calculateRisk(i, daysToPredict).riskLevel;
        return risk === 'High' || risk === 'Critical';
    }).length;

    const cards = [
        { label: 'Global Network Stock', value: totalInventory.toLocaleString(), icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line>', color: 'text-neonIndigo', glow: 'shadow-neonIndigo/20' },
        { label: 'Network Health', value: predictedRiskItems === 0 ? 'Optimal 99%' : `Impaired (${predictedRiskItems})`, icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>', color: predictedRiskItems > 0 ? 'text-neonAmber' : 'text-neonEmerald', glow: predictedRiskItems > 0 ? 'shadow-neonAmber/20' : 'shadow-neonEmerald/20' },
        { label: 'Auto-Transfers Active', value: calculateTransfers(JSON.parse(JSON.stringify(data)), daysToPredict).length, icon: '<path d="M16 3h5v5"></path><path d="M4 20L21 3"></path><path d="M21 16v5h-5"></path><path d="M15 15l6 6"></path><path d="M4 4l5 5"></path>', color: 'text-white', glow: 'shadow-white/10' }
    ];

    container.innerHTML = cards.map((c, i) => `
        <div class="bg-surface/60 rounded-2xl p-6 border border-slate-800/80 shadow-xl relative overflow-hidden group animate-in" style="animation-delay: ${i * 0.1}s">
            <div class="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-3xl transition-opacity group-hover:opacity-100 opacity-0"></div>
            <div class="flex justify-between items-start">
                <div>
                    <p class="text-sm text-slate-400 font-medium mb-1">${c.label}</p>
                    <h3 class="text-3xl font-display font-bold text-white tracking-tight">${c.value}</h3>
                </div>
                <div class="w-12 h-12 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center shadow-lg ${c.glow} transition-transform group-hover:scale-110 duration-500">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="${c.color}" stroke-linecap="round" stroke-linejoin="round">${c.icon}</svg>
                </div>
            </div>
        </div>
    `).join('');
};

// Renders the Predictive Heatmap list
export const renderHeatmap = (data, daysToPredict = 0) => {
    const container = document.getElementById('heatmap-container');
    const analyzed = data.map(i => calculateRisk(i, daysToPredict)).sort((a,b) => b.riskScore - a.riskScore);

    container.innerHTML = analyzed.map((item, i) => `
        <div class="group flex items-center justify-between p-4 rounded-xl bg-slate-900/40 border border-slate-800/50 hover:bg-slate-800/40 hover:border-slate-700 transition-all duration-300 animate-in" style="animation-delay: ${0.1 + (i * 0.05)}s">
            <div class="flex items-center gap-4">
                <!-- Status Indicator -->
                <div class="w-2.5 h-2.5 rounded-full bg-current ${item.color} ${item.riskLevel === 'Critical' ? 'animate-pulseShadow' : ''}"></div>
                <div>
                    <h4 class="text-sm font-semibold text-white group-hover:text-neonIndigo transition-colors">${item.store_name}</h4>
                    <p class="text-xs text-slate-400 font-medium">${item.product_name}</p>
                </div>
            </div>
            
            <div class="flex items-center gap-8 text-right">
                <div class="hidden sm:block">
                    <p class="text-xs text-slate-500">Projected Stock</p>
                    <p class="text-sm font-bold text-slate-200">${item.predictedStock} u</p>
                </div>
                <div class="w-24">
                    <div class="flex justify-between items-end mb-1">
                        <span class="text-[10px] uppercase font-bold tracking-wider ${item.color}">${item.status}</span>
                    </div>
                    <!-- Mini Progress Bar -->
                    <div class="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div class="h-full rounded-full bg-current ${item.color} transition-all duration-1000 ease-out" style="width: ${Math.min(100, Math.max(5, (item.predictedStock / item.stock) * 100))}%"></div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
};

// Renders the Auto-Transfer Engine Recommendations
export const renderTransfers = (data, daysToPredict = 0) => {
    const container = document.getElementById('transfer-engine-container');
    // We pass a copy to not mutate the global state prematurely
    const transfers = calculateTransfers(JSON.parse(JSON.stringify(data)), daysToPredict);

    if (transfers.length === 0) {
        container.innerHTML = `
            <div class="flex flex-col items-center justify-center py-10 text-center animate-in">
                <div class="w-16 h-16 rounded-full bg-neonEmerald/10 flex items-center justify-center mb-4">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" class="text-neonEmerald" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                </div>
                <h4 class="text-white font-medium mb-1">Network Synchronized</h4>
                <p class="text-sm text-slate-400">No inventory rebalancing required based on current predictions.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = transfers.map((t, i) => `
        <div class="bg-surface/80 rounded-xl p-4 border border-neonIndigo/20 hover:border-neonIndigo/50 transition-colors shadow-lg animate-in" style="animation-delay: ${0.2 + (i * 0.1)}s">
            <div class="flex justify-between items-start mb-4">
                <div class="flex gap-3">
                    <div class="mt-0.5 w-6 h-6 rounded-md bg-neonIndigo/20 flex items-center justify-center">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" class="text-neonIndigo" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
                    </div>
                    <div>
                        <p class="text-sm font-semibold text-white">${t.productName}</p>
                        <p class="text-xs text-neonEmerald font-medium">+${t.revenueSaved} Rev Impact</p>
                    </div>
                </div>
                <button class="px-3 py-1 bg-neonIndigo hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg transition-colors shadow-[0_0_10px_rgba(79,70,229,0.3)] hover:shadow-[0_0_15px_rgba(79,70,229,0.5)]">
                    Execute
                </button>
            </div>
            
            <div class="flex items-center gap-2 mt-2">
                <div class="flex-1 bg-slate-800/80 rounded-lg p-2 text-center border border-slate-700/50">
                    <p class="text-[10px] text-slate-400 font-medium uppercase tracking-wider mb-1">Source</p>
                    <p class="text-xs font-semibold text-slate-300 truncate">${t.from}</p>
                </div>
                <div class="flex flex-col items-center justify-center px-1">
                    <p class="text-xs font-bold text-neonIndigo mb-1">${t.amount}u</p>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" class="text-slate-500 animate-pulse" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </div>
                <div class="flex-1 bg-slate-800/80 rounded-lg p-2 text-center border border-neonIndigo/30 relative overflow-hidden">
                    <div class="absolute inset-0 bg-neonIndigo/5"></div>
                    <p class="text-[10px] text-slate-400 font-medium uppercase tracking-wider mb-1 relative z-10">Destination</p>
                    <p class="text-xs font-semibold text-white truncate relative z-10">${t.to}</p>
                </div>
            </div>
        </div>
    `).join('');
};

// Renders the right-side dynamic Insights feed
export const renderInsights = (data, daysToPredict = 0) => {
    const container = document.getElementById('insights-container');
    const insights = generateInsights(data, daysToPredict);

    container.innerHTML = insights.map((insight, i) => `
        <div class="flex gap-3 p-3 rounded-lg hover:bg-slate-800/40 transition-colors animate-in" style="animation-delay: ${0.3 + (i * 0.1)}s">
            <div class="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 shadow-md">
                ${insight.icon}
            </div>
            <div>
                <h5 class="text-sm font-semibold text-white">${insight.title}</h5>
                <p class="text-xs text-slate-400 mt-0.5 leading-relaxed">${insight.desc}</p>
            </div>
        </div>
    `).join('');
};

// Renders a pure SVG + CSS custom line chart
export const renderChart = () => {
    const container = document.getElementById('chart-container');
    const history = generateHistory();
    
    const maxVal = Math.max(...history.map(d => Math.max(d.demand, d.inventory))) + 20;
    
    // Create points for SVG path
    // Scale X to 100%, Y to 100%
    const createPoints = (key) => history.map((d, i) => {
        const x = (i / (history.length - 1)) * 100;
        const y = 100 - (d[key] / maxVal) * 100;
        return `${x},${y}`;
    }).join(' ');

    const demandPoints = createPoints('demand');
    const inventoryPoints = createPoints('inventory');

    container.innerHTML = `
        <div class="absolute inset-0 z-0 flex flex-col justify-between pt-2 pb-6">
            ${[0, 1, 2, 3].map(i => `<div class="w-full h-px bg-slate-800/50"></div>`).join('')}
        </div>
        
        <svg class="absolute inset-0 w-full h-full pb-6 z-10 overflow-visible" preserveAspectRatio="none">
            <!-- Glow Filters -->
            <defs>
                <filter id="glow-indigo" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="glow-emerald" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
            </defs>

            <!-- Grid Lines Y generated above via DOM -->
            
            <!-- Lines -->
            <polyline 
                points="${inventoryPoints}" 
                class="fill-none stroke-neonEmerald animate-drawLine" 
                stroke-width="3" 
                stroke-linecap="round" 
                stroke-linejoin="round"
                filter="url(#glow-emerald)"
                style="stroke-dasharray: 1000; stroke-dashoffset: 1000; vector-effect: non-scaling-stroke;"
            />
            <polyline 
                points="${demandPoints}" 
                class="fill-none stroke-neonIndigo animate-drawLine" 
                stroke-width="3" 
                stroke-linecap="round" 
                stroke-linejoin="round"
                filter="url(#glow-indigo)"
                style="stroke-dasharray: 1000; stroke-dashoffset: 1000; vector-effect: non-scaling-stroke; animation-delay: 0.2s;"
            />
        </svg>

        <!-- X Axis Labels -->
        <div class="absolute bottom-0 left-0 right-0 flex justify-between px-1 z-20">
            ${history.filter((_, i) => i % 3 === 0).map(d => `<span class="text-[10px] text-slate-500 font-medium">${d.day}</span>`).join('')}
        </div>

        <!-- Legend -->
        <div class="absolute top-0 right-0 flex gap-4 bg-surface/80 backdrop-blur rounded-lg border border-slate-800 p-2 z-20 text-xs">
            <div class="flex items-center gap-2"><div class="w-3 h-1 bg-neonEmerald rounded-full shadow-[0_0_5px_#10B981]"></div><span class="text-slate-300">Inventory Level</span></div>
            <div class="flex items-center gap-2"><div class="w-3 h-1 bg-neonIndigo rounded-full shadow-[0_0_5px_#4F46E5]"></div><span class="text-slate-300">Predicted Demand</span></div>
        </div>
    `;
};
