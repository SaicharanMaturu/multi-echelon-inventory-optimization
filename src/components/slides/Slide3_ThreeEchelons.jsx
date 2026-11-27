import React, { useState } from 'react';
import { 
  Factory, Warehouse, Store, Users, ArrowRight, ArrowLeft, 
  Info, Clock, PackageCheck, Layers, GitBranch, RefreshCw, Zap, ShieldCheck
} from 'lucide-react';

export default function Slide3_ThreeEchelons() {
  const [selectedEchelon, setSelectedEchelon] = useState('echelon2');
  const [animationActive, setAnimationActive] = useState(true);

  const echelons = [
    {
      id: 'supplier',
      tier: 'Upstream Origin',
      name: 'Tier-1 Supplier',
      icon: Factory,
      leadTime: '2 Weeks Production & Freight',
      role: 'Manufacturing & Raw Inflow',
      inventoryType: 'Production Capacity / Raw Materials',
      description: 'Manufactures finished sneakers in large production batches. Faces 2-week production lead time. Receives purchase orders from the central warehouse and schedules factory runs.',
      responsibilities: [
        'Batch production runs & quality assurance',
        'Bulk containerized freight to regional hub',
        'Absorbing long lead-time supply contracts'
      ],
      flowDown: 'Dispatches 300+ pairs via container freight',
      flowUp: 'Receives aggregated replenishment POs'
    },
    {
      id: 'echelon2',
      tier: 'Echelon 2 (Upstream Buffer)',
      name: 'Central Warehouse (Regional Hub)',
      icon: Warehouse,
      leadTime: '1 Week Dispatch to Stores',
      role: 'Risk-Pooling Buffer & Distribution',
      inventoryType: 'Pooled Cycle & Safety Stock (400 pairs)',
      description: 'Acts as the central balancing reservoir. Because individual store demands fluctuate independently, pooling demand here reduces required network-wide safety stock (Portfolio Effect). Dispatches weekly to stores in 1 week.',
      responsibilities: [
        'Holds risk-pooled buffer stock for both stores',
        'Consolidates incoming shipments from supplier',
        'Fulfills retail replenishment requests rapidly'
      ],
      flowDown: 'Dispatches exact store reorder shipments',
      flowUp: 'Calculates combined network reorder point'
    },
    {
      id: 'echelon1',
      tier: 'Echelon 1 (Downstream Point-of-Sale)',
      name: 'Retail Stores (A & B)',
      icon: Store,
      leadTime: 'Immediate Shelf Availability',
      role: 'Customer Delivery & Service Fulfillment',
      inventoryType: 'Store Shelf Stock (150 & 70 pairs)',
      description: 'The physical interface with paying consumers. Retailer A serves metro foot traffic while Retailer B serves suburban shoppers. When shelf inventory drops below ROP, stores trigger orders to the central warehouse.',
      responsibilities: [
        'Direct customer shelf merchandising',
        'Capturing local point-of-sale demand trends',
        'Maintaining high on-shelf product availability'
      ],
      flowDown: 'Hands sneakers directly to end customers',
      flowUp: 'Places replenishment orders to Central Warehouse'
    },
    {
      id: 'customers',
      tier: 'Demand Sink',
      name: 'End Consumers',
      icon: Users,
      leadTime: 'Instant Gratification',
      role: 'Actual Demand Generation',
      inventoryType: 'Purchased Consumption (160 pairs/wk avg)',
      description: 'Independent shoppers generating variable weekly demand (100 pairs/wk at Retailer A, 60 pairs/wk at Retailer B). Their purchasing behavior drives the entire upstream pull mechanism.',
      responsibilities: [
        'Purchasing Velocity Runner sneakers',
        'Creating stochastic (random) demand spikes',
        'Expecting 95%+ immediate product availability'
      ],
      flowDown: 'Product consumption complete',
      flowUp: 'Generates retail demand pull signals'
    }
  ];

  const current = echelons.find(e => e.id === selectedEchelon) || echelons[1];
  const CurrentIcon = current.icon;

  return (
    <div className="h-full flex flex-col justify-between p-8 sm:p-12 overflow-y-auto">
      {/* Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <GitBranch className="w-4 h-4 text-teal-600" />
          <span>Network Topology & Decoupling Points</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              Understanding the Three Echelons
            </h2>
            <p className="text-slate-500 text-sm mt-0.5">
              How physical inventory flows downstream while demand signals flow upstream.
            </p>
          </div>
          <button
            onClick={() => setAnimationActive(!animationActive)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 shadow-sm cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-teal-600 ${animationActive ? 'animate-spin' : ''}`} />
            <span>{animationActive ? 'Animation Active' : 'Animation Paused'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Visual Network Diagram */}
      <div className="my-auto py-4 space-y-6">
        {/* Main Flow Canvas */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 relative overflow-hidden">
          {/* Signal flow legend */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 text-xs">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 font-semibold text-teal-700">
                <span className="w-2.5 h-1 bg-teal-500 rounded-full inline-block"></span>
                Physical Material Flow (Downstream →)
              </span>
              <span className="flex items-center gap-1.5 font-semibold text-indigo-700">
                <span className="w-2.5 h-1 bg-indigo-500 rounded-full inline-block border-b border-dashed"></span>
                Information / Order Flow (Upstream ←)
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">Click node to inspect echelon parameters</span>
          </div>

          {/* Connected Network Nodes in Horizontal Layout */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6 items-stretch relative">
            {echelons.map((ech, idx) => {
              const Icon = ech.icon;
              const isSelected = selectedEchelon === ech.id;

              return (
                <div
                  key={ech.id}
                  onClick={() => setSelectedEchelon(ech.id)}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex flex-col justify-between relative ${
                    isSelected 
                      ? 'border-teal-600 bg-teal-50/40 shadow-md ring-2 ring-teal-500/20' 
                      : 'border-slate-200 hover:border-slate-300 bg-slate-50/60'
                  }`}
                >
                  {/* Lead Time Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      Tier {idx === 0 ? '0' : idx === 1 ? '2' : idx === 2 ? '1' : 'End'}
                    </span>
                    <span className="text-[10px] font-mono bg-white border border-slate-200 text-slate-600 px-1.5 py-0.5 rounded shadow-2xs">
                      {ech.leadTime.split(' ')[0]} {ech.leadTime.split(' ')[1]}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="space-y-1.5">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      isSelected ? 'bg-teal-600 text-white' : 'bg-white text-slate-700 border border-slate-200'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-navy-900 text-sm">{ech.name}</h3>
                    <p className="text-[11px] text-slate-500 line-clamp-1">{ech.role}</p>
                  </div>

                  {/* Inventory state preview */}
                  <div className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] font-medium text-slate-600">
                    <div className="text-[10px] uppercase font-bold text-slate-400">Buffered State</div>
                    <div className="text-teal-800 font-mono text-xs font-semibold truncate">{ech.inventoryType}</div>
                  </div>

                  {/* Flow Arrow indicator */}
                  {idx < 3 && (
                    <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-white border border-slate-300 shadow-sm items-center justify-center text-teal-600">
                      <ArrowRight className={`w-3.5 h-3.5 ${animationActive ? 'animate-pulse' : ''}`} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Flow Animation Track (Simulated moving packets) */}
          {animationActive && (
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span className="flex items-center gap-1.5 text-teal-600">
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-ping"></span>
                In-Transit Stream: Supplier (2w) ──→ Central Hub (1w) ──→ Retailers A/B ──→ Customers
              </span>
              <span>Replenishment Policy: Periodic (R, s, S) Continuous</span>
            </div>
          )}
        </div>

        {/* Selected Echelon Deep Dive Inspector */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 space-y-3 border-r-0 lg:border-r border-slate-200 pr-0 lg:pr-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-700">
                <CurrentIcon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-teal-700 uppercase tracking-wider">{current.tier}</span>
                <h3 className="text-lg font-extrabold text-navy-900">{current.name}</h3>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {current.description}
            </p>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Core Operational Mandates</span>
            <div className="space-y-1.5">
              {current.responsibilities.map((resp, i) => (
                <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-700">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{resp}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-2.5 bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-xs">
            <div>
              <span className="font-bold text-teal-800 flex items-center gap-1">
                <ArrowRight className="w-3.5 h-3.5 text-teal-600" /> Downstream Output:
              </span>
              <p className="text-slate-600 text-[11px] mt-0.5">{current.flowDown}</p>
            </div>
            <div className="pt-2 border-t border-slate-200">
              <span className="font-bold text-indigo-800 flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5 text-indigo-600" /> Upstream Feedback:
              </span>
              <p className="text-slate-600 text-[11px] mt-0.5">{current.flowUp}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <span>The central warehouse decouples long supplier lead times (2 weeks) from short retail replenishment (1 week).</span>
        <span className="font-semibold text-navy-900">Next: Real-World Case Study (Stride Footwear) →</span>
      </div>
    </div>
  );
}
