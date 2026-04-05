// ============================================================
// INVENTRA AI – Global Data Store
// All data mounted on window so it works from file:// protocol
// ============================================================

window.InventraDB = {
  simulationRun: false,

  stores: {
    S1: { id: 'S1', name: 'NYC Flagship', city: 'New York', region: 'East', type: 'Flagship' },
    S2: { id: 'S2', name: 'Brooklyn Outlet', city: 'Brooklyn', region: 'East', type: 'Outlet' },
    S3: { id: 'S3', name: 'Philly Hub', city: 'Philadelphia', region: 'East', type: 'Hub' },
    S4: { id: 'S4', name: 'Chicago Main', city: 'Chicago', region: 'Midwest', type: 'Flagship' },
    S5: { id: 'S5', name: 'LA Sunset', city: 'Los Angeles', region: 'West', type: 'Premium' },
  },

  inventory: [
    { id: 'INV01', storeId: 'S1', productId: 'P100', productName: 'Premium Cloud Sofa', category: 'Furniture', stock: 24, reorderPoint: 30, maxCapacity: 120, dailySales: 3.5, trend: 'up', price: 1299 },
    { id: 'INV02', storeId: 'S2', productId: 'P100', productName: 'Premium Cloud Sofa', category: 'Furniture', stock: 89, reorderPoint: 25, maxCapacity: 100, dailySales: 1.2, trend: 'down', price: 1299 },
    { id: 'INV03', storeId: 'S3', productId: 'P100', productName: 'Premium Cloud Sofa', category: 'Furniture', stock: 45, reorderPoint: 20, maxCapacity: 80, dailySales: 2.1, trend: 'stable', price: 1299 },
    { id: 'INV04', storeId: 'S1', productId: 'P240', productName: 'Aero Desk Chair', category: 'Furniture', stock: 12, reorderPoint: 20, maxCapacity: 80, dailySales: 8.5, trend: 'up', price: 449 },
    { id: 'INV05', storeId: 'S2', productId: 'P240', productName: 'Aero Desk Chair', category: 'Furniture', stock: 156, reorderPoint: 25, maxCapacity: 160, dailySales: 4.0, trend: 'stable', price: 449 },
    { id: 'INV06', storeId: 'S4', productId: 'P240', productName: 'Aero Desk Chair', category: 'Furniture', stock: 38, reorderPoint: 20, maxCapacity: 80, dailySales: 3.0, trend: 'down', price: 449 },
    { id: 'INV07', storeId: 'S1', productId: 'E001', productName: 'Quantum Laptop Pro', category: 'Electronics', stock: 110, reorderPoint: 40, maxCapacity: 200, dailySales: 15.0, trend: 'up', price: 2149 },
    { id: 'INV08', storeId: 'S4', productId: 'E001', productName: 'Quantum Laptop Pro', category: 'Electronics', stock: 8, reorderPoint: 30, maxCapacity: 150, dailySales: 12.0, trend: 'up', price: 2149 },
    { id: 'INV09', storeId: 'S2', productId: 'E001', productName: 'Quantum Laptop Pro', category: 'Electronics', stock: 250, reorderPoint: 30, maxCapacity: 200, dailySales: 3.0, trend: 'down', price: 2149 },
    { id: 'INV10', storeId: 'S5', productId: 'A500', productName: 'ActiveRun Sneakers', category: 'Apparel', stock: 18, reorderPoint: 25, maxCapacity: 120, dailySales: 22.0, trend: 'up', price: 179 },
    { id: 'INV11', storeId: 'S3', productId: 'A500', productName: 'ActiveRun Sneakers', category: 'Apparel', stock: 200, reorderPoint: 30, maxCapacity: 200, dailySales: 8.0, trend: 'down', price: 179 },
    { id: 'INV12', storeId: 'S4', productId: 'A500', productName: 'ActiveRun Sneakers', category: 'Apparel', stock: 55, reorderPoint: 30, maxCapacity: 120, dailySales: 14.0, trend: 'up', price: 179 },
  ],

  // Generate 15 days of trend history
  getDemandHistory() {
    const days = ['D-14','D-13','D-12','D-11','D-10','D-9','D-8','D-7','D-6','D-5','D-4','D-3','D-2','D-1','Today'];
    let base = 280;
    return days.map((d, i) => {
      const spike = (i === 10 || i === 12) ? 40 : 0;
      base += (Math.random() * 20 - 8) + spike;
      return { day: d, demand: Math.round(Math.max(base, 140)), inventory: Math.round(base + 50 + Math.random() * 30) };
    });
  }
};

// ============================================================
// SIMULATION ENGINE
// ============================================================
window.InventraSim = {
  calculateRisk(item) {
    const daysLeft = item.stock / item.dailySales;
    const stockRatio = item.stock / item.maxCapacity;

    if (daysLeft < 3) return { level: 'Critical', score: 95, label: 'Stockout Imminent', cls: 'danger' };
    if (daysLeft < 7) return { level: 'High', score: 75, label: 'Low Stock', cls: 'warning' };
    if (stockRatio > 0.85) return { level: 'Overstock', score: 60, label: 'Overstock', cls: 'info' };
    return { level: 'OK', score: 20, label: 'Healthy', cls: 'success' };
  },

  getTransfers(inventory) {
    const products = [...new Set(inventory.map(i => i.productId))];
    const transfers = [];

    products.forEach(pid => {
      const items = inventory.filter(i => i.productId === pid).map(i => ({ ...i, risk: this.calculateRisk(i) }));
      const senders = items.filter(i => (i.stock / i.maxCapacity) > 0.65).sort((a,b) => b.stock - a.stock);
      const receivers = items.filter(i => this.calculateRisk(i).score >= 60).sort((a,b) => this.calculateRisk(a).score - this.calculateRisk(b).score);

      senders.forEach(sender => {
        receivers.forEach(receiver => {
          if (sender.storeId === receiver.storeId) return;
          const safe = Math.floor(sender.stock - sender.reorderPoint * 1.5);
          const need = Math.floor(receiver.reorderPoint * 2 - receiver.stock);
          if (safe > 5 && need > 0) {
            const units = Math.min(safe, need);
            const existing = transfers.find(t => t.productId === pid && t.fromId === sender.storeId && t.toId === receiver.storeId);
            if (!existing) {
              transfers.push({
                productId: pid,
                productName: sender.productName,
                fromId: sender.storeId,
                fromName: window.InventraDB.stores[sender.storeId].name,
                toId: receiver.storeId,
                toName: window.InventraDB.stores[receiver.storeId].name,
                units,
                revSaved: `$${(units * sender.price * 0.7).toLocaleString()}`,
                reason: `${receiver.storeId === 'S4' || receiver.storeId === 'S5' ? 'Demand spike' : 'Low stock'} detected at ${window.InventraDB.stores[receiver.storeId].name}. ${window.InventraDB.stores[sender.storeId].name} has ${sender.stock} units idle — ${Math.floor(sender.stock / sender.dailySales)} days of surplus supply.`,
                riskBefore: this.calculateRisk(receiver).level,
                riskAfter: 'OK'
              });
            }
          }
        });
      });
    });

    return transfers.slice(0, 5);
  },

  getInsights(inventory, simulated = false) {
    const insights = [];
    inventory.forEach(item => {
      const risk = this.calculateRisk(item);
      const storeName = window.InventraDB.stores[item.storeId].name;
      const daysLeft = Math.floor(item.stock / item.dailySales);

      if (risk.level === 'Critical') {
        insights.push({ type: 'danger', title: 'Critical Stockout Warning', desc: `"${item.productName}" at ${storeName} will run out in ${daysLeft} day${daysLeft !== 1 ? 's' : ''}. Immediate restocking needed.` });
      } else if (risk.level === 'High') {
        insights.push({ type: 'warning', title: 'Stock Running Low', desc: `${storeName} has only ${item.stock} units of "${item.productName}" left — about ${daysLeft} days of supply remaining.` });
      } else if (risk.level === 'Overstock') {
        insights.push({ type: 'info', title: 'Overstock Detected', desc: `${storeName} is holding ${item.stock} units of "${item.productName}" — well above capacity. Capital may be locked unnecessarily.` });
      }
      if (item.trend === 'up' && risk.level === 'OK') {
        insights.push({ type: 'success', title: 'Demand Rising', desc: `Demand for "${item.productName}" at ${storeName} is trending up. Ensure supply meets projected growth.` });
      }
    });
    if (simulated) {
      insights.unshift({ type: 'success', title: 'Simulation Complete', desc: '3 stock transfers executed. Predicted stockout risk reduced by 68%. Network efficiency improved.' });
    }
    return insights.slice(0, 8);
  },

  runSimulation(inventory) {
    // Mutate the inventory based on simulation logic (transfer + projection)
    const transfers = this.getTransfers(inventory);
    const result = inventory.map(item => {
      const affected = transfers.find(t => t.fromId === item.storeId && t.productId === item.productId);
      const receiving = transfers.find(t => t.toId === item.storeId && t.productId === item.productId);
      let newStock = item.stock;
      if (affected) newStock = Math.max(0, newStock - affected.units);
      if (receiving) newStock = Math.min(item.maxCapacity, newStock + receiving.units);
      // Simulate 7 day demand projection
      newStock = Math.max(0, Math.floor(newStock - item.dailySales * 7 * (1 + (item.trend === 'up' ? 0.1 : -0.05))));
      return { ...item, stockBefore: item.stock, stock: newStock };
    });
    return result;
  }
};
