import React, { useState } from 'react';
import { 
  Calculator, CheckCircle2, ChevronRight, Sparkles, Layers, 
  HelpCircle, ArrowDown, TrendingDown, RefreshCw, BarChart2
} from 'lucide-react';
import { CASE_STUDY } from '../../constants/caseStudyData';

export default function Slide6_MathCalculations() {
  const [selectedCalculation, setSelectedCalculation] = useState('retailerA');

  return (
    <div className="h-full flex flex-col justify-between p-8 sm:p-12 overflow-y-auto">
      {/* Slide Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <Calculator className="w-4 h-4 text-teal-600" />
          <span>Operations Research Derivations</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              Mathematical Calculations Step-by-Step
            </h2>
            <p className="text-slate-500 text-sm mt-0.5">
              Rigorous derivation of Safety Stocks (SS) and Reorder Points (ROP) across both echelons.
            </p>
          </div>
          {/* Quick tab switchers */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200">
            <button
              onClick={() => setSelectedCalculation('retailerA')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                selectedCalculation === 'retailerA' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Retailer A (Metro)
            </button>
            <button
              onClick={() => setSelectedCalculation('retailerB')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                selectedCalculation === 'retailerB' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Retailer B (Suburban)
            </button>
            <button
              onClick={() => setSelectedCalculation('warehouse')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                selectedCalculation === 'warehouse' ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Central Warehouse (Pooled)
            </button>
          </div>
        </div>
      </div>

      {/* Main Calculation Grid */}
      <div className="my-auto py-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Side: Step-by-Step Breakdown */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6 flex flex-col justify-between">
          <div>
            {/* Title & Service Level */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-navy-900 uppercase">
                  {selectedCalculation === 'retailerA' && 'Retailer A (Downtown Metro Store)'}
                  {selectedCalculation === 'retailerB' && 'Retailer B (Westside Suburban Store)'}
                  {selectedCalculation === 'warehouse' && 'Central Warehouse (Aggregated Risk Pool)'}
                </span>
              </div>
              <span className="text-xs font-mono bg-teal-50 text-teal-800 px-2.5 py-1 rounded-full font-bold">
                95% Cycle Service (Z = 1.65)
              </span>
            </div>

            {/* FORMULA 1: SAFETY STOCK */}
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-teal-700">1. Safety Stock Calculation (SS)</h4>
                <span className="text-xs font-mono text-slate-400">Formula: SS = Z × σ × √L</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 font-mono text-xs space-y-2">
                {selectedCalculation === 'retailerA' && (
                  <>
                    <div className="text-slate-500">Parameters: Z = 1.65, σ = 20 pairs/wk, L = 1 week</div>
                    <div className="text-navy-900 font-bold text-sm">
                      SS = 1.65 × 20 × √1 = 33.0 → <span className="text-teal-600">33 pairs</span>
                    </div>
                  </>
                )}
                {selectedCalculation === 'retailerB' && (
                  <>
                    <div className="text-slate-500">Parameters: Z = 1.65, σ = 15 pairs/wk, L = 1 week</div>
                    <div className="text-navy-900 font-bold text-sm">
                      SS = 1.65 × 15 × √1 = 24.75 → <span className="text-teal-600">25 pairs (rounded)</span>
                    </div>
                  </>
                )}
                {selectedCalculation === 'warehouse' && (
                  <>
                    <div className="text-slate-500">Parameters: Z = 1.65, σ_pooled = 25 pairs/wk, L = 2 weeks</div>
                    <div className="text-navy-900 font-bold text-sm">
                      SS = 1.65 × 25 × √2 = 1.65 × 25 × 1.4142 = 58.33 → <span className="text-teal-600">58 pairs (rounded)</span>
                    </div>
                  </>
                )}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                {selectedCalculation === 'warehouse'
                  ? 'Notice √2 because supplier lead time is 2 weeks. The warehouse buffers the entire downstream network!'
                  : 'Because lead time is 1 week (√1 = 1), safety stock depends directly on weekly demand volatility.'}
              </p>
            </div>

            {/* FORMULA 2: REORDER POINT */}
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-700">2. Reorder Point Calculation (ROP)</h4>
                <span className="text-xs font-mono text-slate-400">Formula: ROP = (Average Demand × Lead Time) + SS</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 font-mono text-xs space-y-2">
                {selectedCalculation === 'retailerA' && (
                  <>
                    <div className="text-slate-500">Parameters: Avg Demand = 100 pairs/wk, L = 1 week, SS = 33 pairs</div>
                    <div className="text-navy-900 font-bold text-sm">
                      ROP = 100 × 1 + 33 = <span className="text-indigo-600">133 pairs</span>
                    </div>
                  </>
                )}
                {selectedCalculation === 'retailerB' && (
                  <>
                    <div className="text-slate-500">Parameters: Avg Demand = 60 pairs/wk, L = 1 week, SS = 25 pairs</div>
                    <div className="text-navy-900 font-bold text-sm">
                      ROP = 60 × 1 + 25 = <span className="text-indigo-600">85 pairs</span>
                    </div>
                  </>
                )}
                {selectedCalculation === 'warehouse' && (
                  <>
                    <div className="text-slate-500">Parameters: Aggregated Demand = 160 pairs/wk, L = 2 weeks, SS = 58 pairs</div>
                    <div className="text-navy-900 font-bold text-sm">
                      ROP = 160 × 2 + 58 = 320 + 58 = <span className="text-indigo-600">378 pairs</span>
                    </div>
                  </>
                )}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Whenever on-hand + on-order inventory falls below ROP, an immediate replenishment order is triggered!
              </p>
            </div>
          </div>

          {/* Beginner-friendly explanation badge */}
          <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900 flex items-center justify-between">
            <span className="font-semibold">
              Beginner Rule: Expected demand during lead time is your "working stock"; safety stock is your "emergency cushion".
            </span>
          </div>
        </div>

        {/* Right Side: The Risk Pooling Principle Showcase */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          {/* Risk Pooling Card */}
          <div className="bg-gradient-to-br from-navy-950 to-navy-900 text-white p-6 rounded-2xl shadow-elevated relative overflow-hidden flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono uppercase text-teal-400 font-bold tracking-wider">
                  The Core MEIO Secret: Risk Pooling
                </span>
                <Sparkles className="w-4 h-4 text-teal-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Portfolio Effect of Centralized Demand</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Assuming customer demands at Retailer A and Retailer B are statistically independent:
              </p>

              {/* Math Derivation box */}
              <div className="mt-4 p-4 rounded-xl bg-slate-800/90 border border-slate-700/80 font-mono text-xs space-y-2">
                <div className="text-slate-400">Mean: 100 + 60 = 160 pairs/week</div>
                <div className="text-teal-300 font-bold text-sm">
                  σ_pooled = √(20² + 15²) = √(400 + 225) = √625 = 25 pairs/wk
                </div>
              </div>
            </div>

            {/* Comparison */}
            <div className="mt-5 pt-4 border-t border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-rose-300">Sum of Independent Std. Devs:</span>
                <span className="font-mono font-bold text-rose-300">20 + 15 = 35 pairs</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-teal-300 font-bold">Pooled Multi-Echelon Std. Dev:</span>
                <span className="font-mono font-bold text-emerald-400 text-sm">25 pairs</span>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center justify-between">
                <span>Variance Reduction:</span>
                <span className="font-mono font-bold text-emerald-400">28.6% Lower Volatility!</span>
              </div>
            </div>
          </div>

          {/* Quick Summary Table */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card">
            <h4 className="text-xs font-bold text-navy-900 uppercase mb-3">Formula Summary Matrix</h4>
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-mono text-[11px]">
                  <th className="text-left pb-1">Node</th>
                  <th className="text-center pb-1">Lead Time</th>
                  <th className="text-center pb-1">Safety Stock</th>
                  <th className="text-right pb-1">Reorder Point</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                <tr>
                  <td className="py-2 font-sans font-semibold text-slate-800">Retailer A</td>
                  <td className="py-2 text-center text-slate-600">1 wk</td>
                  <td className="py-2 text-center font-bold text-teal-700">33 pairs</td>
                  <td className="py-2 text-right font-bold text-indigo-700">133 pairs</td>
                </tr>
                <tr>
                  <td className="py-2 font-sans font-semibold text-slate-800">Retailer B</td>
                  <td className="py-2 text-center text-slate-600">1 wk</td>
                  <td className="py-2 text-center font-bold text-teal-700">25 pairs</td>
                  <td className="py-2 text-right font-bold text-indigo-700">85 pairs</td>
                </tr>
                <tr className="bg-teal-50/50">
                  <td className="py-2 font-sans font-bold text-navy-900">Warehouse</td>
                  <td className="py-2 text-center text-slate-600">2 wks</td>
                  <td className="py-2 text-center font-bold text-teal-700">58 pairs</td>
                  <td className="py-2 text-right font-bold text-indigo-700">378 pairs</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <span>Formulas calculate continuous replenishment thresholds with 95% cycle service level protection.</span>
        <span className="font-semibold text-navy-900">Next: Live Interactive Inventory Simulator →</span>
      </div>
    </div>
  );
}
