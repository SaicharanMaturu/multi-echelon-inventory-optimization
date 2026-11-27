import React from 'react';
import { 
  CheckCircle2, Sparkles, Layers, ShieldCheck, TrendingDown, 
  ArrowRight, RotateCcw, Target, Award, PlayCircle
} from 'lucide-react';

export default function Slide10_Conclusion({ onRestart, onJumpToSim }) {
  const takeaways = [
    {
      title: 'Synchronized Network Visibility',
      icon: Layers,
      description: 'Replacing isolated store ordering with multi-echelon coordination eliminates the bullwhip effect and dampens demand oscillations upstream.',
      badge: 'Zero Distortion'
    },
    {
      title: 'The Risk Pooling Dividend',
      icon: TrendingDown,
      description: 'By aggregating store variance at the central hub (σ = 25 vs 35), the supply chain requires substantially less overall buffer capital.',
      badge: '28% Less Volatility'
    },
    {
      title: 'Lead Time Decoupling',
      icon: ShieldCheck,
      description: 'The central warehouse absorbs 2-week supplier manufacturing delays, enabling stores to operate on rapid 1-week replenishment horizons.',
      badge: 'Agile Response'
    },
    {
      title: 'Capital Velocity & Resilience',
      icon: Target,
      description: 'Enterprises achieve the holy grail of modern supply chain management: higher customer fill rates (96%+) paired with lower holding cost.',
      badge: 'Dual Optimization'
    }
  ];

  return (
    <div className="h-full flex flex-col justify-between p-8 sm:p-12 overflow-y-auto">
      {/* Slide Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <Award className="w-4 h-4 text-teal-600" />
          <span>Executive Summary & Strategic Verdict</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
          Conclusion & Strategic Takeaways
        </h2>
        <p className="text-slate-500 text-sm mt-0.5">
          How mathematically coordinated inventory transforms fragmented silos into unified, resilient supply networks.
        </p>
      </div>

      {/* Main Content Area */}
      <div className="my-auto py-4 space-y-6">
        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {takeaways.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-card hover:border-teal-400 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 rounded-xl bg-teal-50 text-teal-700">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-bold bg-teal-50 text-teal-800 px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-navy-900">{item.title}</h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* The Concluding Motto Banner */}
        <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-slate-900 text-white rounded-2xl p-8 shadow-elevated relative overflow-hidden text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Multi-Echelon Golden Rule</span>
          </div>

          <div className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-teal-200 via-teal-400 to-emerald-300 bg-clip-text text-transparent">
            "Right Inventory. Right Location. Right Time."
          </div>

          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto pt-1 font-medium">
            Inventory optimization is not about eliminating inventory—it is about positioning safety buffers with mathematical precision where they create maximum resilience at minimum capital cost.
          </p>
        </div>
      </div>

      {/* Slide Footer with Action Buttons */}
      <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-navy-900">Project Master Presentation Complete.</span>
          <span>Designed with React, Tailwind CSS, Lucide & Recharts.</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onJumpToSim}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-300 text-teal-800 font-bold hover:bg-teal-100 transition-colors cursor-pointer"
          >
            <PlayCircle className="w-4 h-4 text-teal-700" />
            <span>Open Simulator Again (Slide 7)</span>
          </button>

          <button
            onClick={onRestart}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
            <span>Restart Presentation</span>
          </button>
        </div>
      </div>
    </div>
  );
}
