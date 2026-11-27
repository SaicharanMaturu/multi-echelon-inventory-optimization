import React, { useState } from 'react';
import { 
  Network, ArrowRight, ShieldCheck, Layers, TrendingDown, 
  Sparkles, CheckCircle2, ChevronRight, Activity, Cpu, Box, Store, Factory, Warehouse
} from 'lucide-react';

export default function Slide1_Intro({ onStartTour }) {
  const [activeNode, setActiveNode] = useState(null);

  const nodes = [
    {
      id: 'supplier',
      name: 'Tier-1 Supplier',
      role: 'Raw Materials & Batch Assembly',
      icon: Factory,
      leadTime: '2 Weeks Lead Time',
      highlight: 'Batch Production & Global Logistics',
      color: 'border-blue-400 bg-blue-50/70 text-blue-700'
    },
    {
      id: 'warehouse',
      name: 'Central Warehouse',
      role: 'Risk-Pooled Buffer & Hub',
      icon: Warehouse,
      leadTime: '1 Week Distribution',
      highlight: 'Aggregated Demand & Safety Stock',
      color: 'border-teal-500 bg-teal-50/80 text-teal-800'
    },
    {
      id: 'retailers',
      name: 'Retail Stores (A & B)',
      role: 'Frontline Customer Fulfillment',
      icon: Store,
      leadTime: 'Immediate Shelf Delivery',
      highlight: 'Local Demand Variance & Quick Stock',
      color: 'border-emerald-500 bg-emerald-50/80 text-emerald-800'
    }
  ];

  return (
    <div className="h-full flex flex-col justify-between p-8 sm:p-12 overflow-y-auto">
      {/* Top Header Badge */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold tracking-wide uppercase shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-teal-600 animate-pulse" />
          <span>Operations Research & Supply Chain Engineering</span>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span>Interactive Mathematical Demo & Enterprise Architecture</span>
        </div>
      </div>

      {/* Main Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-6">
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy-900 tracking-tight leading-[1.15]">
              Multi-Echelon <br />
              <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                Inventory Optimization
              </span>
            </h1>
            <p className="text-xl sm:text-2xl font-medium text-slate-600">
              Smart Inventory Planning Across the Supply Chain.
            </p>
          </div>

          <p className="text-slate-600 leading-relaxed text-base max-w-xl">
            In modern supply chains, managing inventory at individual stores in isolation causes massive waste, 
            capital tie-up, and sudden stockouts. 
            <strong className="text-navy-900 font-semibold"> Multi-Echelon Inventory Optimization (MEIO) </strong> 
            mathematically orchestrates stock levels simultaneously across suppliers, central warehouses, and retail stores to maximize customer satisfaction while minimizing capital costs.
          </p>

          {/* Value Pillars */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-card hover:border-teal-400 transition-all">
              <div className="flex items-center gap-2 text-teal-700 font-bold text-sm mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span>95%+ Service</span>
              </div>
              <p className="text-xs text-slate-500">Protect customer fill rates without hoarding safety stock.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-card hover:border-emerald-400 transition-all">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm mb-1">
                <TrendingDown className="w-4 h-4" />
                <span>Risk Pooling</span>
              </div>
              <p className="text-xs text-slate-500">Centralizing variance reduces required network buffer stock.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-card hover:border-blue-400 transition-all">
              <div className="flex items-center gap-2 text-blue-700 font-bold text-sm mb-1">
                <Layers className="w-4 h-4" />
                <span>Zero Bullwhip</span>
              </div>
              <p className="text-xs text-slate-500">Synchronized replenishment prevents demand distortion.</p>
            </div>
          </div>
        </div>

        {/* Interactive Animated Supply Chain Visual */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center">
          <div className="w-full max-w-md p-6 rounded-2xl bg-gradient-to-b from-white to-slate-50/80 border border-slate-200 shadow-elevated relative overflow-hidden">
            <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 w-32 h-32 bg-teal-100/40 rounded-full blur-2xl pointer-events-none"></div>

            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-teal-600" />
                <span className="text-xs font-bold text-navy-900 uppercase tracking-wider">Synchronized Network Preview</span>
              </div>
              <span className="text-[11px] font-mono text-slate-400">Echelon Tiers 1 → 2 → 3</span>
            </div>

            {/* Network Nodes */}
            <div className="space-y-4 relative">
              {/* Connecting line */}
              <div className="absolute left-7 top-6 bottom-6 w-0.5 bg-gradient-to-b from-blue-300 via-teal-400 to-emerald-400 -z-0"></div>

              {nodes.map((node, idx) => {
                const Icon = node.icon;
                const isSelected = activeNode === node.id;
                return (
                  <div
                    key={node.id}
                    onMouseEnter={() => setActiveNode(node.id)}
                    onMouseLeave={() => setActiveNode(null)}
                    className={`relative z-10 flex items-start gap-4 p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                      isSelected ? `${node.color} shadow-md scale-[1.02]` : 'bg-white border-slate-200/80 hover:border-slate-300'
                    }`}
                  >
                    <div className={`p-2.5 rounded-lg ${isSelected ? 'bg-white shadow-sm' : 'bg-slate-100 text-slate-700'}`}>
                      <Icon className="w-5 h-5 text-teal-700" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-navy-900">{node.name}</h4>
                        <span className="text-[11px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                          {node.leadTime}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{node.role}</p>
                      {isSelected && (
                        <div className="mt-2 text-xs font-medium text-teal-800 bg-teal-50/80 p-2 rounded border border-teal-200">
                          🎯 Key Function: {node.highlight}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Flow Banner */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1.5 font-medium text-slate-600">
                <Box className="w-3.5 h-3.5 text-teal-600" /> Coordinated Material Flow
              </span>
              <span className="font-mono text-emerald-600 font-semibold">Active Equilibrium</span>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Footer with call to action */}
      <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-3">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-700">Presentation Guide:</span>
          <span>Use keyboard arrows <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded font-mono text-[10px]">←</kbd> <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded font-mono text-[10px]">→</kbd> or navigation bar to explore the 10 modules.</span>
        </div>
        <button
          onClick={onStartTour}
          className="inline-flex items-center gap-1.5 font-bold text-teal-700 hover:text-teal-800 transition-colors group cursor-pointer"
        >
          <span>Begin Step-by-Step Walkthrough</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
