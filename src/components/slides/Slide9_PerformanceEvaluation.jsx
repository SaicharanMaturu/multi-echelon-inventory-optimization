import React, { useState } from 'react';
import { 
  TrendingUp, BarChart3, ShieldCheck, CheckCircle2, AlertCircle, 
  Layers, ArrowDownRight, ArrowUpRight, Sparkles, Filter
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  Legend, ResponsiveContainer, Cell 
} from 'recharts';

export default function Slide9_PerformanceEvaluation() {
  const [selectedScenario, setSelectedScenario] = useState('balanced');

  // Illustrative simulated results comparing Siloed Traditional vs Multi-Echelon
  const scenarios = {
    balanced: {
      name: 'Balanced MEIO Policy (Recommended 95% Service)',
      baseline: {
        totalCost: 1420,
        serviceLevel: 88.5,
        stockoutFreq: 14.2,
        avgInventory: 710,
      },
      optimized: {
        totalCost: 1050,
        serviceLevel: 96.2,
        stockoutFreq: 2.1,
        avgInventory: 516,
      },
      summary: 'Achieves a 26.1% reduction in total inventory costs while simultaneously boosting customer cycle service from 88.5% to 96.2% through central risk-pooling.'
    },
    serviceMax: {
      name: 'High-Service Priority MEIO (98% Service Level)',
      baseline: {
        totalCost: 1650,
        serviceLevel: 91.0,
        stockoutFreq: 9.8,
        avgInventory: 820,
      },
      optimized: {
        totalCost: 1190,
        serviceLevel: 98.4,
        stockoutFreq: 0.8,
        avgInventory: 590,
      },
      summary: 'Designed for brand-sensitive premium retail where stockouts are catastrophic; achieves near-zero stockouts with 28% less inventory than uncoordinated stores.'
    },
    ultraLean: {
      name: 'Ultra-Lean Capital Velocity MEIO',
      baseline: {
        totalCost: 1380,
        serviceLevel: 85.0,
        stockoutFreq: 18.5,
        avgInventory: 640,
      },
      optimized: {
        totalCost: 940,
        serviceLevel: 93.5,
        stockoutFreq: 4.5,
        avgInventory: 430,
      },
      summary: 'Focuses on minimizing cash tie-up and warehouse footprint, delivering rapid inventory turns while maintaining acceptable 93.5% fulfillment.'
    }
  };

  const current = scenarios[selectedScenario];

  // Data format for Recharts grouped comparison
  const comparisonData = [
    {
      metric: 'Total Cost ($/wk)',
      Siloed: current.baseline.totalCost,
      MEIO: current.optimized.totalCost,
      unit: '$',
    },
    {
      metric: 'Avg Inventory (pairs)',
      Siloed: current.baseline.avgInventory,
      MEIO: current.optimized.avgInventory,
      unit: ' pairs',
    },
    {
      metric: 'Stockout Rate (%)',
      Siloed: current.baseline.stockoutFreq,
      MEIO: current.optimized.stockoutFreq,
      unit: '%',
    },
    {
      metric: 'Service Level (%)',
      Siloed: current.baseline.serviceLevel,
      MEIO: current.optimized.serviceLevel,
      unit: '%',
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between p-8 sm:p-12 overflow-y-auto">
      {/* Slide Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <BarChart3 className="w-4 h-4 text-teal-600" />
          <span>Operational Benchmark & Synthesis</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              Performance Evaluation: Siloed vs. MEIO
            </h2>
            <p className="text-slate-500 text-sm mt-0.5">
              Simulated comparative outcomes highlighting service level, inventory reduction, and total logistics cost.
            </p>
          </div>
          {/* Simulated Disclaimer */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-medium">
            <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Simulated results; not actual company financials</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Comparison Grid */}
      <div className="my-auto py-4 space-y-5">
        {/* Scenario selector bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-teal-600" /> Select Strategic Scenario:
          </span>
          <div className="flex flex-wrap gap-2">
            {Object.keys(scenarios).map((key) => (
              <button
                key={key}
                onClick={() => setSelectedScenario(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  selectedScenario === key 
                    ? 'bg-teal-600 text-white shadow-sm' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {scenarios[key].name.split(' (')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Key Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Metric 1: Total Cost */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-card flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono text-slate-400 uppercase font-bold">Total Weekly Cost</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-black text-navy-900 font-mono">${current.optimized.totalCost}</span>
                <span className="text-xs text-slate-400 line-through font-mono">${current.baseline.totalCost}</span>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-emerald-600">
              <ArrowDownRight className="w-4 h-4" />
              <span>-{(100 - (current.optimized.totalCost / current.baseline.totalCost) * 100).toFixed(1)}% Cost Reduction</span>
            </div>
          </div>

          {/* Metric 2: Service Level */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-card flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono text-slate-400 uppercase font-bold">Cycle Service Level</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-black text-teal-700 font-mono">{current.optimized.serviceLevel}%</span>
                <span className="text-xs text-slate-400 line-through font-mono">{current.baseline.serviceLevel}%</span>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-teal-600">
              <ArrowUpRight className="w-4 h-4" />
              <span>+{(current.optimized.serviceLevel - current.baseline.serviceLevel).toFixed(1)}% Fill Rate Boost</span>
            </div>
          </div>

          {/* Metric 3: Stockout Frequency */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-card flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono text-slate-400 uppercase font-bold">Stockout Frequency</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-black text-emerald-700 font-mono">{current.optimized.stockoutFreq}%</span>
                <span className="text-xs text-slate-400 line-through font-mono">{current.baseline.stockoutFreq}%</span>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-emerald-600">
              <ArrowDownRight className="w-4 h-4" />
              <span>-{(100 - (current.optimized.stockoutFreq / current.baseline.stockoutFreq) * 100).toFixed(1)}% Fewer Stockouts</span>
            </div>
          </div>

          {/* Metric 4: Average Network Inventory */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-card flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono text-slate-400 uppercase font-bold">Network Inventory</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-black text-navy-900 font-mono">{current.optimized.avgInventory}</span>
                <span className="text-xs text-slate-400 line-through font-mono">{current.baseline.avgInventory} pairs</span>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-1 text-xs font-semibold text-emerald-600">
              <ArrowDownRight className="w-4 h-4" />
              <span>-{(100 - (current.optimized.avgInventory / current.baseline.avgInventory) * 100).toFixed(1)}% Working Capital</span>
            </div>
          </div>
        </div>

        {/* Recharts Comparison Visualization */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-sm font-bold text-navy-900">Side-by-Side Simulation Metrics Comparison</h3>
              <p className="text-xs text-slate-500">{current.summary}</p>
            </div>
            <span className="text-[11px] font-mono text-slate-400">Baseline (Siloed) vs. MEIO Coordinated</span>
          </div>

          <div className="h-56 w-full mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f8fafc" />
                <XAxis dataKey="metric" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip 
                  formatter={(value, name, item) => [`${value} ${item.payload.unit}`, name]}
                  contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '8px', fontSize: '11px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="Siloed" name="Traditional Siloed Policy" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="MEIO" name="Multi-Echelon MEIO Policy" fill="#0d9488" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <span>MEIO breaks the false trade-off between higher customer service and leaner inventory investment.</span>
        <span className="font-semibold text-navy-900">Next: Conclusion & Executive Takeaways →</span>
      </div>
    </div>
  );
}
