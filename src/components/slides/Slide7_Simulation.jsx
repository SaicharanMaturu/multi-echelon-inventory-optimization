import React, { useState, useEffect } from 'react';
import { 
  Play, RotateCcw, AlertTriangle, ArrowRight, Truck, CheckCircle2, 
  Clock, Package, Warehouse, Store, Factory, ArrowDown, ChevronRight,
  TrendingDown, RefreshCw, Info, HelpCircle, ShieldAlert, Sparkles, Layers
} from 'lucide-react';
import { CASE_STUDY } from '../../constants/caseStudyData';

export default function Slide7_Simulation() {
  // Input demand states (default 120 and 50)
  const [demandA, setDemandA] = useState(CASE_STUDY.demoPreset.retailerADemand);
  const [demandB, setDemandB] = useState(CASE_STUDY.demoPreset.retailerBDemand);

  // Simulation execution state
  // 0: Initial state
  // 1: Demand consumed
  // 2: Retailer ROP checked & Orders Placed
  // 3: Warehouse Dispatched
  // 4: Warehouse ROP checked & Supplier PO Placed (In-Transit Active)
  // 5: Week +1 (Warehouse to Retailer shipment arrives)
  // 6: Week +2 (Supplier to Warehouse shipment arrives)
  const [simStep, setSimStep] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(false);

  // Calculate dynamic values based on inputs
  const parsedDemandA = Math.max(0, parseInt(demandA) || 0);
  const parsedDemandB = Math.max(0, parseInt(demandB) || 0);

  // 1. Post-demand inventory
  const postStockA = Math.max(0, CASE_STUDY.retailerA.initialInventory - parsedDemandA);
  const postStockB = Math.max(0, CASE_STUDY.retailerB.initialInventory - parsedDemandB);

  // 2. ROP checks
  const ropTriggerA = postStockA < CASE_STUDY.retailerA.rop;
  const ropTriggerB = postStockB < CASE_STUDY.retailerB.rop;

  // 3. Retailer Order-up-to amounts (Target = 2 * Mean + SS)
  // Target A = 233, Target B = 145
  const orderA = ropTriggerA ? Math.max(0, CASE_STUDY.retailerA.targetStock - postStockA) : 0;
  const orderB = ropTriggerB ? Math.max(0, CASE_STUDY.retailerB.targetStock - postStockB) : 0;
  const totalWhDispatch = orderA + orderB;

  // 4. Warehouse stock
  const postStockWH = Math.max(0, CASE_STUDY.warehouse.initialInventory - totalWhDispatch);
  const ropTriggerWH = postStockWH < CASE_STUDY.warehouse.rop;

  // 5. Supplier order (Target WH = 378)
  const orderSupplier = ropTriggerWH ? Math.max(0, CASE_STUDY.warehouse.targetStock - postStockWH) : 0;

  // Week 1 & Week 2 progression state for on-hand and in-transit
  let currentStockA = CASE_STUDY.retailerA.initialInventory;
  let currentStockB = CASE_STUDY.retailerB.initialInventory;
  let currentStockWH = CASE_STUDY.warehouse.initialInventory;

  let inTransitToA = 0;
  let inTransitToB = 0;
  let inTransitToWH = 0;

  if (simStep === 1) {
    currentStockA = postStockA;
    currentStockB = postStockB;
    currentStockWH = CASE_STUDY.warehouse.initialInventory;
  } else if (simStep >= 2 && simStep < 4) {
    currentStockA = postStockA;
    currentStockB = postStockB;
    currentStockWH = simStep >= 3 ? postStockWH : CASE_STUDY.warehouse.initialInventory;
    inTransitToA = orderA;
    inTransitToB = orderB;
  } else if (simStep === 4) {
    // Orders dispatched & in transit
    currentStockA = postStockA;
    currentStockB = postStockB;
    currentStockWH = postStockWH;
    inTransitToA = orderA;
    inTransitToB = orderB;
    inTransitToWH = orderSupplier;
  } else if (simStep === 5) {
    // Week +1: 1-week lead time arrives at retailers!
    currentStockA = postStockA + orderA;
    currentStockB = postStockB + orderB;
    currentStockWH = postStockWH;
    inTransitToA = 0;
    inTransitToB = 0;
    inTransitToWH = orderSupplier; // Still 1 week left in transit
  } else if (simStep === 6) {
    // Week +2: 2-week supplier order arrives at warehouse!
    currentStockA = postStockA + orderA;
    currentStockB = postStockB + orderB;
    currentStockWH = postStockWH + orderSupplier;
    inTransitToA = 0;
    inTransitToB = 0;
    inTransitToWH = 0;
  }

  // Auto-play timer
  useEffect(() => {
    let timer;
    if (autoPlaying && simStep < 4) {
      timer = setTimeout(() => {
        setSimStep(prev => prev + 1);
      }, 1400);
    } else if (simStep >= 4) {
      setAutoPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [autoPlaying, simStep]);

  const handleReset = () => {
    setAutoPlaying(false);
    setSimStep(0);
    setDemandA(CASE_STUDY.demoPreset.retailerADemand);
    setDemandB(CASE_STUDY.demoPreset.retailerBDemand);
  };

  const handleRunFull = () => {
    setAutoPlaying(false);
    setSimStep(4);
  };

  const handleStepForward = () => {
    if (simStep < 6) setSimStep(simStep + 1);
  };

  return (
    <div className="h-full flex flex-col justify-between p-6 sm:p-10 overflow-y-auto">
      {/* Slide Header */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-teal-600" />
            <span>Interactive Multi-Echelon Simulation Engine</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
              Status: {simStep === 0 ? 'Ready / Baseline' : simStep <= 4 ? `Simulating Week 1 (Step ${simStep}/4)` : simStep === 5 ? 'Week 2 Arrival' : 'Week 3 Equilibrium'}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight">
              Complete Interactive Demonstration
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Watch real-time demand deduction, ROP triggers, warehouse dispatches, and in-transit pipelines.
            </p>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                if (simStep === 0) setAutoPlaying(true);
                else handleStepForward();
              }}
              disabled={simStep >= 6}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm cursor-pointer transition-all ${
                simStep === 0 
                  ? 'bg-teal-600 hover:bg-teal-700 text-white' 
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              <span>{simStep === 0 ? 'Run Simulation' : simStep < 4 ? 'Next Step →' : simStep === 4 ? 'Advance to Week 2 (+1w Arrival)' : 'Advance to Week 3 (Supplier Arrival)'}</span>
            </button>

            {simStep < 4 && (
              <button
                onClick={handleRunFull}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer shadow-2xs"
              >
                Instant Run (Week 1)
              </button>
            )}

            <button
              onClick={handleReset}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-semibold flex items-center gap-1 cursor-pointer shadow-2xs"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Interactive Work Area */}
      <div className="my-auto py-3 space-y-4">
        {/* Controls & Presets Bar */}
        <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="font-bold text-navy-900 flex items-center gap-1.5">
              <Store className="w-4 h-4 text-teal-600" /> Enter Weekly Customer Demand:
            </span>

            <div className="flex items-center gap-2 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
              <label htmlFor="demand-retailer-a" className="font-semibold text-slate-700">Retailer A:</label>
              <input
                id="demand-retailer-a"
                aria-label="Retailer A Weekly Demand"
                type="number"
                min="0"
                max="250"
                value={demandA}
                disabled={simStep > 0}
                onChange={(e) => setDemandA(e.target.value)}
                className="w-16 px-2 py-0.5 font-mono text-center font-bold text-navy-900 bg-white border border-slate-300 rounded text-xs focus:ring-1 focus:ring-teal-500"
              />
              <span className="text-slate-400 text-[11px]">pairs (mean: 100)</span>
            </div>

            <div className="flex items-center gap-2 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
              <label htmlFor="demand-retailer-b" className="font-semibold text-slate-700">Retailer B:</label>
              <input
                id="demand-retailer-b"
                aria-label="Retailer B Weekly Demand"
                type="number"
                min="0"
                max="200"
                value={demandB}
                disabled={simStep > 0}
                onChange={(e) => setDemandB(e.target.value)}
                className="w-16 px-2 py-0.5 font-mono text-center font-bold text-navy-900 bg-white border border-slate-300 rounded text-xs focus:ring-1 focus:ring-teal-500"
              />
              <span className="text-slate-400 text-[11px]">pairs (mean: 60)</span>
            </div>
          </div>

          {/* Quick preset buttons */}
          {simStep === 0 && (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-400">Presets:</span>
              <button
                onClick={() => { setDemandA(120); setDemandB(50); }}
                className="px-2 py-1 rounded bg-teal-50 border border-teal-200 text-teal-800 text-[11px] font-semibold hover:bg-teal-100 cursor-pointer"
              >
                Default (120 & 50)
              </button>
              <button
                onClick={() => { setDemandA(140); setDemandB(85); }}
                className="px-2 py-1 rounded bg-rose-50 border border-rose-200 text-rose-800 text-[11px] font-semibold hover:bg-rose-100 cursor-pointer"
              >
                High Surge (140 & 85)
              </button>
            </div>
          )}
        </div>

        {/* Dynamic Multi-Node Simulation Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Node 1: Tier-1 Supplier (Echelon 0) */}
          <div className="lg:col-span-3 bg-white p-4 rounded-xl border border-slate-200 shadow-card flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs">
                <span className="font-mono font-bold text-blue-700">Tier-1 Supplier</span>
                <span className="text-[10px] bg-blue-50 text-blue-800 px-1.5 py-0.5 rounded font-mono">2-wk Lead</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Factory className="w-5 h-5 text-blue-600" />
                <h4 className="font-bold text-navy-900 text-xs">Apex Sole Manufacturing</h4>
              </div>

              {/* Purchase Order Status */}
              <div className="mt-3 p-3 rounded-lg bg-slate-50 border border-slate-200/80 text-xs space-y-2">
                <div className="text-slate-500 text-[11px]">Supplier Order Status:</div>
                {simStep >= 4 ? (
                  <div className="p-2 rounded bg-indigo-50 border border-indigo-200 text-indigo-900">
                    <div className="font-bold text-xs flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> Purchase Order Confirmed
                    </div>
                    <div className="font-mono text-sm font-bold text-indigo-700 mt-1">
                      PO Quantity: {orderSupplier} pairs
                    </div>
                    <div className="text-[10px] text-indigo-600 mt-0.5">
                      Formula: Target (378) - Remaining WH (72) = 306
                    </div>
                  </div>
                ) : (
                  <div className="text-slate-400 italic text-[11px]">
                    Waiting for Central Warehouse ROP evaluation...
                  </div>
                )}
              </div>
            </div>

            {/* In Transit Pipeline Output */}
            <div className="pt-2 border-t border-slate-100 text-[11px]">
              <div className="flex justify-between items-center text-slate-500">
                <span>In-Transit Pipeline:</span>
                <span className="font-mono font-bold text-indigo-700">{inTransitToWH} pairs</span>
              </div>
              {inTransitToWH > 0 && (
                <div className="mt-1 flex items-center gap-1 text-[10px] text-amber-700 bg-amber-50 p-1.5 rounded">
                  <Truck className="w-3.5 h-3.5 text-amber-600 animate-bounce" />
                  <span>{simStep === 4 ? 'En route (2 weeks remaining)' : simStep === 5 ? 'En route (1 week remaining)' : 'Arrived at Warehouse!'}</span>
                </div>
              )}
            </div>
          </div>

          {/* Node 2: Central Warehouse (Echelon 2 Hub) */}
          <div className="lg:col-span-5 bg-white p-4 rounded-xl border-2 border-teal-500/80 shadow-card flex flex-col justify-between space-y-3 relative">
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs">
                <div className="flex items-center gap-1.5 font-mono font-bold text-teal-800">
                  <Warehouse className="w-4 h-4 text-teal-600" />
                  <span>Central Distribution Hub</span>
                </div>
                <span className="text-[10px] bg-teal-50 text-teal-800 px-2 py-0.5 rounded font-mono font-semibold">ROP: 378 pairs</span>
              </div>

              {/* Inventory Comparison Bar */}
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Initial On-Hand</div>
                  <div className="text-base font-bold font-mono text-slate-700">{CASE_STUDY.warehouse.initialInventory} pairs</div>
                </div>
                <div className={`p-2.5 rounded-lg border ${
                  simStep >= 3 ? (currentStockWH < CASE_STUDY.warehouse.rop ? 'bg-amber-50 border-amber-300' : 'bg-emerald-50 border-emerald-300') : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="text-[10px] uppercase font-mono text-slate-500">Current On-Hand</div>
                  <div className="text-base font-bold font-mono text-navy-900">{currentStockWH} pairs</div>
                </div>
              </div>

              {/* ROP Alert & Order-up-to Trigger */}
              {simStep >= 3 && (
                <div className="mt-3 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-amber-900">
                    <span className="flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      Warehouse Reorder Triggered!
                    </span>
                    <span className="font-mono text-amber-700">{currentStockWH} &lt; 378 (ROP)</span>
                  </div>
                  <div className="text-[11px] text-slate-600">
                    Dispatched to Stores: <strong className="font-mono">{totalWhDispatch} pairs</strong> ({orderA} to Store A, {orderB} to Store B).
                  </div>
                  <div className="text-[11px] text-slate-600">
                    Remaining on-hand: <strong className="font-mono">400 - {totalWhDispatch} = {postStockWH} pairs</strong>.
                  </div>
                </div>
              )}
            </div>

            {/* In-Transit to Stores */}
            <div className="pt-2 border-t border-slate-100 text-[11px] space-y-1">
              <div className="flex justify-between items-center text-slate-500">
                <span>Dispatched to Retailers:</span>
                <span className="font-mono font-bold text-teal-700">{simStep >= 3 ? totalWhDispatch : 0} pairs</span>
              </div>
              {(inTransitToA > 0 || inTransitToB > 0) && (
                <div className="flex items-center gap-1 text-[10px] text-teal-800 bg-teal-50 p-1.5 rounded">
                  <Truck className="w-3.5 h-3.5 text-teal-600 animate-pulse" />
                  <span>Freight trucks traveling to Store A ({inTransitToA}) & Store B ({inTransitToB}) (1-wk lead)</span>
                </div>
              )}
            </div>
          </div>

          {/* Node 3: Retail Stores (Echelon 1 Endpoints) */}
          <div className="lg:col-span-4 bg-white p-4 rounded-xl border border-slate-200 shadow-card flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs">
                <span className="font-mono font-bold text-emerald-800">Echelon 1 (Retail Stores)</span>
                <span className="text-[10px] bg-emerald-50 text-emerald-800 px-1.5 py-0.5 rounded font-mono">1-wk Lead</span>
              </div>

              {/* Retailer A Sub-card */}
              <div className="mt-2 p-2.5 rounded-lg border border-slate-200 bg-slate-50/60 text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-navy-900">Retailer A (Downtown)</span>
                  <span className="text-[10px] font-mono text-slate-500">ROP: 133</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">On-hand Stock:</span>
                  <span className="font-mono font-bold text-navy-900">{currentStockA} pairs</span>
                </div>
                {simStep >= 1 && (
                  <div className="flex items-center justify-between text-[11px] text-slate-600">
                    <span>Demand Deducted:</span>
                    <span className="font-mono text-rose-600 font-bold">-{parsedDemandA} pairs</span>
                  </div>
                )}
                {simStep >= 2 && ropTriggerA && (
                  <div className="pt-1 border-t border-slate-200 flex items-center justify-between text-[11px]">
                    <span className="text-indigo-700 font-bold">Replenishment Order:</span>
                    <span className="font-mono font-bold text-indigo-700">{orderA} pairs</span>
                  </div>
                )}
              </div>

              {/* Retailer B Sub-card */}
              <div className="mt-2 p-2.5 rounded-lg border border-slate-200 bg-slate-50/60 text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-navy-900">Retailer B (Westside)</span>
                  <span className="text-[10px] font-mono text-slate-500">ROP: 85</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">On-hand Stock:</span>
                  <span className="font-mono font-bold text-navy-900">{currentStockB} pairs</span>
                </div>
                {simStep >= 1 && (
                  <div className="flex items-center justify-between text-[11px] text-slate-600">
                    <span>Demand Deducted:</span>
                    <span className="font-mono text-rose-600 font-bold">-{parsedDemandB} pairs</span>
                  </div>
                )}
                {simStep >= 2 && ropTriggerB && (
                  <div className="pt-1 border-t border-slate-200 flex items-center justify-between text-[11px]">
                    <span className="text-indigo-700 font-bold">Replenishment Order:</span>
                    <span className="font-mono font-bold text-indigo-700">{orderB} pairs</span>
                  </div>
                )}
              </div>
            </div>

            {/* Note on Available vs In-Transit */}
            <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-500">
              <span className="font-semibold text-slate-700">Crucial MEIO Principle: </span>
              In-transit stock is NOT available for customer sales until physical arrival!
            </div>
          </div>
        </div>

        {/* Live Step Explanation Walkthrough Card */}
        <div className="bg-slate-900 text-white p-4 rounded-xl shadow-elevated flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-teal-500 text-slate-950 font-mono font-bold text-[10px]">
                STEP {simStep} LOG
              </span>
              <span className="font-bold text-teal-300">
                {simStep === 0 && 'System in Ready State. Set demand and click Run Simulation.'}
                {simStep === 1 && 'Deducting Weekly Customer Demand from Store Shelves.'}
                {simStep === 2 && 'Comparing Shelf Stock to Reorder Points & Triggering Store Orders.'}
                {simStep === 3 && 'Central Warehouse Fulfills & Dispatches Orders to Retailers.'}
                {simStep === 4 && 'Warehouse Stock Dips Below ROP (72 < 378) → Triggering Supplier PO.'}
                {simStep === 5 && 'Week 2 (+1 Week): Retailer orders arrive on store shelves!'}
                {simStep === 6 && 'Week 3 (+2 Weeks): Supplier PO arrives at Central Warehouse! Equilibrium Restored.'}
              </span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              {simStep === 0 && 'Retailer A has 150 pairs; Retailer B has 70 pairs; Central Warehouse has 400 pairs.'}
              {simStep === 1 && `Customer purchases: Store A -${parsedDemandA} pairs (Remaining: ${postStockA}), Store B -${parsedDemandB} pairs (Remaining: ${postStockB}).`}
              {simStep === 2 && `Store A: ${postStockA} < 133 (ROP) → Order 233 - ${postStockA} = ${orderA} pairs. Store B: ${postStockB} < 85 (ROP) → Order 145 - ${postStockB} = ${orderB} pairs.`}
              {simStep === 3 && `Total warehouse dispatch: ${orderA} + ${orderB} = ${totalWhDispatch} pairs. Warehouse remaining on-hand: 400 - ${totalWhDispatch} = ${postStockWH} pairs.`}
              {simStep === 4 && `Warehouse remaining (${postStockWH}) < 378 (Warehouse ROP). Supplier order triggered: 378 - ${postStockWH} = ${orderSupplier} pairs (In-transit for 2 weeks).`}
              {simStep === 5 && `Retailer A restocked to ${postStockA + orderA} pairs. Retailer B restocked to ${postStockB + orderB} pairs. Warehouse still waiting for supplier shipment (1 week remaining).`}
              {simStep === 6 && `Supplier shipment of ${orderSupplier} pairs lands at the warehouse. Warehouse stock restored to ${postStockWH + orderSupplier} pairs. Complete multi-echelon loop executed.`}
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <span className="text-[11px] font-mono text-slate-400">Step {simStep} of 6</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <span>Observe how inventory does not magically appear: lead times keep replenishment in transit before physical docking.</span>
        <span className="font-semibold text-navy-900">Next: Total Cost Optimization Model →</span>
      </div>
    </div>
  );
}
