import React, { useState } from 'react';
import { 
  AlertTriangle, PackageX, TrendingUp, DollarSign, Clock, 
  HelpCircle, ChevronRight, XCircle, Zap, ShieldAlert, Sparkles, RefreshCw
} from 'lucide-react';

export default function Slide2_Problem() {
  const [activeTab, setActiveTab] = useState('overstock');

  const problems = [
    {
      id: 'overstock',
      title: 'Problem 1: Overstocking (The Capital Trap)',
      shortTitle: 'Overstocking',
      icon: PackageX,
      badge: 'High Holding Cost',
      color: 'amber',
      accent: 'border-amber-500 text-amber-800 bg-amber-50',
      heroStat: '25% - 35%',
      statLabel: 'Annual carrying cost of excess retail inventory',
      scenario: 'Store orders 300 extra pairs "just in case"',
      realWorldImpact: 'Cash is trapped in boxes sitting on shelves. Footwear goes out of fashion or seasonal demand ends, forcing steep 50% discount clearances and consuming valuable warehouse real estate.',
      symptoms: [
        'Massive working capital tied up in slow-moving SKUs',
        'Expensive warehouse overflow rentals & storage fees',
        'Markdown margins and inventory obsolescence write-downs',
        'Physical product degradation and carton handling damage'
      ]
    },
    {
      id: 'stockout',
      title: 'Problem 2: Stockouts (The Revenue & Loyalty Killer)',
      shortTitle: 'Stockouts',
      icon: AlertTriangle,
      badge: 'Lost Customer Demand',
      color: 'rose',
      accent: 'border-rose-500 text-rose-800 bg-rose-50',
      heroStat: '8.2%',
      statLabel: 'Average global retail sales lost due to out-of-stock items',
      scenario: 'Store runs out of size 10 sneakers during weekend rush',
      realWorldImpact: 'When a customer arrives ready to purchase and finds empty shelves, 37% walk across the street to a competitor. In footwear, stockouts permanently damage brand equity and cause immediate lost gross margin.',
      symptoms: [
        'Immediate lost sales and unrecoverable gross profits',
        'Customer defection to competing retail brands',
        'Emergency rush air-freight fees to quickly replenish',
        'Distorted demand forecasting (unrecorded lost sales)'
      ]
    },
    {
      id: 'bullwhip',
      title: 'Problem 3: Inefficient Replenishment & The Bullwhip Effect',
      shortTitle: 'Bullwhip Effect',
      icon: TrendingUp,
      badge: 'Amplified Supply Distortion',
      color: 'indigo',
      accent: 'border-indigo-500 text-indigo-800 bg-indigo-50',
      heroStat: '3x - 5x',
      statLabel: 'Order volatility amplification experienced upstream by supplier',
      scenario: 'A 10% customer demand bump creates a 60% panic order at the factory',
      realWorldImpact: 'When retail stores order independently without sharing downstream point-of-sale visibility with the warehouse, each tier adds its own safety cushion. The central warehouse panics, and the supplier experiences wild boom-and-bust order swings.',
      symptoms: [
        'Huge swings in purchase orders despite steady customer demand',
        'Severe supplier lead-time delays and factory overtime surges',
        'Alternating cycles of acute shortages followed by massive gluts',
        'Complete lack of end-to-end network inventory synchronization'
      ]
    }
  ];

  const current = problems.find(p => p.id === activeTab) || problems[0];
  const IconComponent = current.icon;

  return (
    <div className="h-full flex flex-col justify-between p-8 sm:p-12 overflow-y-auto">
      {/* Top Breadcrumb & Heading */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <ShieldAlert className="w-4 h-4 text-teal-600" />
          <span>Supply Chain Breakdown Analysis</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              What is the Problem?
            </h2>
            <p className="text-slate-500 text-base mt-1">
              Why traditional, single-location inventory planning fails in interconnected supply chains.
            </p>
          </div>
          {/* Quick tab switchers */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100/90 rounded-xl border border-slate-200">
            {problems.map((prob) => (
              <button
                key={prob.id}
                onClick={() => setActiveTab(prob.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === prob.id 
                    ? 'bg-white text-navy-900 shadow-sm' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {prob.shortTitle}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Interactive Comparison Display */}
      <div className="my-auto py-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Side: Detail Card */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl border ${current.accent}`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Core Pathology</span>
                  <h3 className="text-xl font-bold text-navy-900">{current.title}</h3>
                </div>
              </div>
              <span className={`text-xs font-bold px-3 py-1 rounded-full border ${current.accent}`}>
                {current.badge}
              </span>
            </div>

            {/* Scenario Quote */}
            <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 flex items-start gap-2.5">
              <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900">Concrete Scenario: </span>
                <span>{current.scenario}</span>
              </div>
            </div>

            <p className="text-sm text-slate-600 mt-4 leading-relaxed">
              {current.realWorldImpact}
            </p>

            {/* Symptoms Checklist */}
            <div className="mt-5 space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Observable Consequences</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {current.symptoms.map((symptom, idx) => (
                  <div key={idx} className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-700">
                    <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                    <span>{symptom}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Solution Connection note */}
          <div className="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 text-xs text-teal-900 flex items-center justify-between">
            <span className="font-medium">How MEIO fixes this: Coordinated math balances safety stock across tiers simultaneously.</span>
            <span className="font-bold text-teal-700 shrink-0 ml-2">Root Cause Solved</span>
          </div>
        </div>

        {/* Right Side: Key Statistic & The Bullwhip Anatomy Visual */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div className="bg-gradient-to-br from-navy-900 to-navy-800 text-white p-6 sm:p-7 rounded-2xl shadow-elevated relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-teal-400 font-semibold">
                Quantified Industry Impact
              </span>
              <div className="text-4xl sm:text-5xl font-black tracking-tight text-white font-mono">
                {current.heroStat}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pt-1">
                {current.statLabel}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
              <span>Benchmark Source: Supply Chain Digest</span>
              <span className="text-teal-400 font-mono">Operations Audit</span>
            </div>
          </div>

          {/* Quick interactive mini-diagram for the Bullwhip / Isolated Silo */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-navy-900 uppercase">Single-Location vs. Multi-Echelon</span>
              <span className="text-[11px] font-mono text-slate-400">Architectural Comparison</span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-lg border border-rose-200 bg-rose-50/60">
                <div className="font-bold text-rose-900 flex items-center gap-1.5 mb-1">
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  Traditional Silo Approach (Sub-Optimal)
                </div>
                <p className="text-slate-600">
                  Each store buffers against supplier uncertainty independently. Results in <strong>40% higher inventory</strong> and frequent warehouse starvation.
                </p>
              </div>

              <div className="p-3 rounded-lg border border-teal-200 bg-teal-50/60">
                <div className="font-bold text-teal-900 flex items-center gap-1.5 mb-1">
                  <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                  Multi-Echelon MEIO Approach (Optimal)
                </div>
                <p className="text-slate-600">
                  Calculates network-wide safety stock. Uses the central warehouse as a risk-pooling reservoir, shifting buffers where variability is pooled.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Footer */}
      <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <span>Click on the tabs above to examine the 3 primary failure modes of uncoordinated supply networks.</span>
        <span className="font-semibold text-navy-900">Next: Understanding the 3 Echelons Network Architecture →</span>
      </div>
    </div>
  );
}
