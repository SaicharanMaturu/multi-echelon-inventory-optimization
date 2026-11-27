import React, { useState, useMemo } from 'react';
import { 
  DollarSign, Sliders, TrendingDown, HelpCircle, CheckCircle2, 
  ArrowRight, Info, Sparkles, Scale, RefreshCw
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  Legend, ResponsiveContainer, ReferenceLine, ReferenceDot 
} from 'recharts';
import { CASE_STUDY } from '../../constants/caseStudyData';

export default function Slide8_CostOptimization() {
  // User adjustable cost assumptions
  const [holdingRate, setHoldingRate] = useState(2.50); // $ per pair per week
  const [orderCost, setOrderCost] = useState(120.00);    // $ per order
  const [stockoutCost, setStockoutCost] = useState(25.00); // $ per unit stockout
  const [batchSize, setBatchSize] = useState(125);      // Selected Order Quantity Q

  const weeklyDemand = CASE_STUDY.warehouse.aggregatedMeanDemand; // 160 pairs/week

  // Calculate cost curves across a range of Q values (50 to 500)
  const chartData = useMemo(() => {
    const data = [];
    for (let q = 40; q <= 450; q += 20) {
      // Annualized or weekly costs
      const holding = (q / 2) * holdingRate;
      const ordering = (weeklyDemand / q) * orderCost;
      // Stockout risk decreases exponentially as order cycle / average inventory increases
      const expectedStockoutUnits = Math.max(0, 15 * Math.exp(-q / 90));
      const stockouts = expectedStockoutUnits * stockoutCost;
      const total = holding + ordering + stockouts;

      data.push({
        q,
        holding: parseFloat(holding.toFixed(1)),
        ordering: parseFloat(ordering.toFixed(1)),
        stockout: parseFloat(stockouts.toFixed(1)),
        total: parseFloat(total.toFixed(1)),
      });
    }
    return data;
  }, [holdingRate, orderCost, stockoutCost, weeklyDemand]);

  // Current selected costs
  const currentHolding = (batchSize / 2) * holdingRate;
  const currentOrdering = (weeklyDemand / batchSize) * orderCost;
  const currentStockouts = Math.max(0, 15 * Math.exp(-batchSize / 90)) * stockoutCost;
  const currentTotal = currentHolding + currentOrdering + currentStockouts;

  // Approximate mathematical minimum point (EOQ approx: sqrt(2*D*S/H))
  const theoreticalEOQ = Math.round(Math.sqrt((2 * weeklyDemand * orderCost) / holdingRate));

  return (
    <div className="h-full flex flex-col justify-between p-8 sm:p-12 overflow-y-auto">
      {/* Slide Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <Scale className="w-4 h-4 text-teal-600" />
          <span>Economic Trade-Off Modeling</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              Cost Optimization Model
            </h2>
            <p className="text-slate-500 text-sm mt-0.5">
              Total Cost = Holding Cost + Ordering Cost + Stockout Cost. Adjust parameters to observe the convex curve.
            </p>
          </div>
          <div className="text-xs font-mono bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg border border-slate-200">
            Demand: {weeklyDemand} pairs/week
          </div>
        </div>
      </div>

      {/* Main Interactive Work Area */}
      <div className="my-auto py-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Side: Adjustable Parameter Controls */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-card flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-bold text-navy-900 uppercase">Cost Parameter Inputs</span>
              <button
                onClick={() => {
                  setHoldingRate(2.50);
                  setOrderCost(120.00);
                  setStockoutCost(25.00);
                  setBatchSize(125);
                }}
                className="text-[11px] text-teal-700 hover:text-teal-800 font-semibold cursor-pointer"
              >
                Reset Defaults
              </button>
            </div>

            {/* Slider 1: Holding Cost */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-700">Unit Holding Cost (H):</span>
                <span className="font-mono font-bold text-amber-700">${holdingRate.toFixed(2)} / pair / wk</span>
              </div>
              <input
                type="range"
                min="0.50"
                max="6.00"
                step="0.25"
                value={holdingRate}
                onChange={(e) => setHoldingRate(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
              />
              <span className="text-[10px] text-slate-400">Warehouse storage, capital interest, risk of obsolescence</span>
            </div>

            {/* Slider 2: Ordering Cost */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-700">Fixed Ordering Cost (S):</span>
                <span className="font-mono font-bold text-indigo-700">${orderCost.toFixed(2)} / order</span>
              </div>
              <input
                type="range"
                min="30"
                max="300"
                step="10"
                value={orderCost}
                onChange={(e) => setOrderCost(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <span className="text-[10px] text-slate-400">Freight dispatch, carton handling, purchase order paperwork</span>
            </div>

            {/* Slider 3: Stockout Penalty */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-700">Stockout Penalty (Cs):</span>
                <span className="font-mono font-bold text-rose-700">${stockoutCost.toFixed(2)} / lost unit</span>
              </div>
              <input
                type="range"
                min="5"
                max="60"
                step="5"
                value={stockoutCost}
                onChange={(e) => setStockoutCost(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-600"
              />
              <span className="text-[10px] text-slate-400">Lost gross profit margin & customer goodwill impact</span>
            </div>

            {/* Slider 4: Batch Size Q */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-navy-900">Current Order Quantity (Q):</span>
                <span className="font-mono font-extrabold text-teal-700 text-sm">{batchSize} pairs</span>
              </div>
              <input
                type="range"
                min="50"
                max="400"
                step="5"
                value={batchSize}
                onChange={(e) => setBatchSize(parseInt(e.target.value))}
                className="w-full h-2 bg-teal-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Lean (50 pairs)</span>
                <span className="font-semibold text-teal-700">Theoretical EOQ ≈ {theoreticalEOQ} pairs</span>
                <span>Bulk (400 pairs)</span>
              </div>
            </div>
          </div>

          {/* Current Cost Breakdown Box */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
            <div className="flex justify-between items-center font-bold text-navy-900">
              <span>Simulated Weekly Total Cost:</span>
              <span className="font-mono text-base text-teal-800">${currentTotal.toFixed(2)}/wk</span>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-[11px]">
              <div className="p-1.5 rounded bg-white border border-slate-200 text-center">
                <div className="text-[9px] text-slate-400 font-sans">HOLDING</div>
                <div className="font-bold text-amber-700">${currentHolding.toFixed(1)}</div>
              </div>
              <div className="p-1.5 rounded bg-white border border-slate-200 text-center">
                <div className="text-[9px] text-slate-400 font-sans">ORDERING</div>
                <div className="font-bold text-indigo-700">${currentOrdering.toFixed(1)}</div>
              </div>
              <div className="p-1.5 rounded bg-white border border-slate-200 text-center">
                <div className="text-[9px] text-slate-400 font-sans">STOCKOUT</div>
                <div className="font-bold text-rose-700">${currentStockouts.toFixed(1)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Recharts Dynamic Convex Trade-off Curve */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="font-bold text-navy-900 text-sm">Interactive Total Cost Trade-Off Curve</h3>
              <p className="text-xs text-slate-500">Notice how holding cost rises linearly while ordering cost drops inversely.</p>
            </div>
            <span className="text-[10px] font-mono bg-teal-50 text-teal-800 px-2 py-0.5 rounded font-semibold">
              Live Recharts Engine
            </span>
          </div>

          {/* Chart Container */}
          <div className="h-64 sm:h-72 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis 
                  dataKey="q" 
                  unit=" pairs" 
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  label={{ value: 'Order Batch Size (Q)', position: 'insideBottom', offset: -5, fontSize: 11, fill: '#94a3b8' }}
                />
                <YAxis 
                  unit="$" 
                  tick={{ fontSize: 11, fill: '#64748b' }} 
                  label={{ value: 'Weekly Cost ($)', angle: -90, position: 'insideLeft', fontSize: 11, fill: '#94a3b8' }}
                />
                <Tooltip 
                  formatter={(val) => [`$${val}`, '']}
                  labelFormatter={(q) => `Order Size Q = ${q} pairs`}
                  contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '8px', fontSize: '11px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                
                <Line type="monotone" dataKey="holding" name="Holding Cost (H · Q/2)" stroke="#d97706" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="ordering" name="Ordering Cost (S · D/Q)" stroke="#4f46e5" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="stockout" name="Stockout Risk Cost" stroke="#e11d48" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
                <Line type="monotone" dataKey="total" name="Total Cost Curve" stroke="#0d9488" strokeWidth={3} dot={false} />

                <ReferenceLine x={batchSize} stroke="#0f172a" strokeDasharray="3 3" label={{ value: `Selected Q=${batchSize}`, position: 'top', fill: '#0f172a', fontSize: 10 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Convex Minimum Point occurs where holding and ordering costs balance.</span>
            <span className="font-mono text-teal-700 font-semibold">EOQ Target: ~{theoreticalEOQ} pairs</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <span>Changing cost parameters immediately updates the cost curves; no hardcoded static figures.</span>
        <span className="font-semibold text-navy-900">Next: Performance Evaluation (Siloed vs. Optimized) →</span>
      </div>
    </div>
  );
}
