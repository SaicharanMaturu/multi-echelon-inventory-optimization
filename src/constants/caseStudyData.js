// Case study initial values and mathematical parameters for Stride Footwear (illustrative)

export const CASE_STUDY = {
  company: "Stride Footwear Inc.",
  product: "Velocity Runner Sneaker (SKU-V7)",
  currency: "$",
  disclaimer: "All figures represent illustrative pedagogical assumptions designed for education.",
  
  // Echelon 1: Retailers
  retailerA: {
    id: 'retailer-a',
    name: 'Retailer A (Downtown Metro Flagship)',
    shortName: 'Retailer A',
    location: 'Metropolis Mall',
    initialInventory: 150,
    meanDemand: 100,
    stdDev: 20,
    leadTimeWeeks: 1,
    zScore: 1.65,
    serviceLevel: 0.95,
    safetyStock: 33, // 1.65 * 20 * sqrt(1) = 33
    rop: 133,        // 100 * 1 + 33 = 133
    targetStock: 233, // 2 * 100 + 33 = 233
  },

  retailerB: {
    id: 'retailer-b',
    name: 'Retailer B (Westside Suburban Outlet)',
    shortName: 'Retailer B',
    location: 'Westside Promenade',
    initialInventory: 70,
    meanDemand: 60,
    stdDev: 15,
    leadTimeWeeks: 1,
    zScore: 1.65,
    serviceLevel: 0.95,
    safetyStock: 25, // 1.65 * 15 * sqrt(1) = 24.75 -> 25
    rop: 85,         // 60 * 1 + 25 = 85
    targetStock: 145, // 2 * 60 + 25 = 145
  },

  // Echelon 2: Central Warehouse
  warehouse: {
    id: 'warehouse',
    name: 'Regional Central Distribution Hub',
    shortName: 'Central Warehouse',
    location: 'Central Logistics Park',
    initialInventory: 400,
    aggregatedMeanDemand: 160, // 100 + 60
    aggregatedStdDev: 25,      // sqrt(20^2 + 15^2) = sqrt(625) = 25
    leadTimeWeeks: 2,          // Supplier to warehouse
    zScore: 1.65,
    serviceLevel: 0.95,
    safetyStock: 58,           // 1.65 * 25 * sqrt(2) = 58.33 -> 58
    rop: 378,                  // 160 * 2 + 58 = 378
    targetStock: 378,          // 2 * 160 + 58 = 378
  },

  // Tier 1: Supplier
  supplier: {
    id: 'supplier',
    name: 'Apex Sole Manufacturing',
    shortName: 'Tier-1 Supplier',
    location: 'Industrial District Port',
    capacity: 'Batch production, 2-week fulfillment cycle',
  },

  // Demonstration preset demand
  demoPreset: {
    retailerADemand: 120,
    retailerBDemand: 50,
  },

  // Cost model defaults
  costModel: {
    unitHoldingCostPerWeek: 2.50, // $ per pair per week in inventory
    orderCostFixed: 120.00,        // $ per replenishment order (processing + freight)
    stockoutPenaltyPerUnit: 25.00, // $ penalty per unfulfilled customer pair
  }
};

export const SLIDES_META = [
  { id: 1, title: 'Project Introduction', subtitle: 'Overview & Smart Supply Chain Vision', icon: 'Network' },
  { id: 2, title: 'What is the Problem?', subtitle: 'Overstocking, Stockouts & Bullwhip Effect', icon: 'AlertTriangle' },
  { id: 3, title: 'Three Echelons Architecture', subtitle: 'Supplier → Warehouse → Retailers → Customers', icon: 'GitMerge' },
  { id: 4, title: 'Real-World Case Study', subtitle: 'Stride Footwear Parameters & Network Baseline', icon: 'ShoppingBag' },
  { id: 5, title: 'Key Inventory Concepts', subtitle: 'Variability, Lead Time, Safety Stock & ROP', icon: 'BookOpen' },
  { id: 6, title: 'Mathematical Calculations', subtitle: 'Step-by-step Formulas & Risk Pooling', icon: 'Calculator' },
  { id: 7, title: 'Interactive Simulator', subtitle: 'Live Multi-Echelon Order & Pipeline Flow', icon: 'PlayCircle' },
  { id: 8, title: 'Cost Optimization', subtitle: 'Holding vs. Ordering vs. Stockout Trade-offs', icon: 'DollarSign' },
  { id: 9, title: 'Performance Evaluation', subtitle: 'Siloed vs. Multi-Echelon Comparative Results', icon: 'TrendingUp' },
  { id: 10, title: 'Conclusion & Takeaways', subtitle: 'Strategic Insights & Final Verdict', icon: 'CheckCircle2' },
];
