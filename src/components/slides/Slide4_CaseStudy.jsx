import React, { useState } from 'react';
import { 
  Building2, Warehouse, Store, ShoppingBag, Clock, TrendingUp, 
  BarChart3, AlertCircle, CheckCircle2, ChevronRight, Info, Eye
} from 'lucide-react';
import { CASE_STUDY } from '../../constants/caseStudyData';

export default function Slide4_CaseStudy() {
  const [activeCard, setActiveCard] = useState('summary');

  return (
    <div className="h-full flex flex-col justify-between p-8 sm:p-12 overflow-y-auto">
      {/* Slide Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <ShoppingBag className="w-4 h-4 text-teal-600" />
          <span>Fictional Footwear Enterprise Model</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              Real-World Case Study: Stride Footwear
            </h2>
            <p className="text-slate-500 text-sm mt-0.5">
              Network baseline parameters, initial stock levels, and demand profiles for the "Velocity Runner" SKU.
            </p>
          </div>
          {/* Illustrative Disclaimer Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium">
            <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>{CASE_STUDY.disclaimer}</span>
          </div>
        </div>
      </div>

      {/* Main Content: Interactive Parameter Matrix */}
      <div className="my-auto py-4 space-y-6">
        {/* Network Nodes Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Central Warehouse */}
          <div 
            onClick={() => setActiveCard('warehouse')}
            className={`p-6 rounded-2xl bg-white border-2 transition-all cursor-pointer shadow-card relative flex flex-col justify-between ${
              activeCard === 'warehouse' ? 'border-teal-500 ring-2 ring-teal-500/20 shadow-elevated' : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-mono font-bold text-teal-700 uppercase tracking-wider">Echelon 2 Buffer</span>
                <span className="text-xs font-mono bg-teal-50 text-teal-800 px-2 py-0.5 rounded-full font-semibold">Hub Node</span>
              </div>
              <div className="flex items-center gap-3 mt-4 mb-3">
                <div className="p-3 rounded-xl bg-teal-50 text-teal-700">
                  <Warehouse className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-navy-900 text-base">{CASE_STUDY.warehouse.shortName}</h3>
                  <p className="text-xs text-slate-500">{CASE_STUDY.warehouse.location}</p>
                </div>
              </div>

              {/* Param List */}
              <div className="space-y-2.5 mt-5 text-xs">
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <span className="text-slate-500">Initial Inventory:</span>
                  <span className="font-mono font-bold text-navy-900 text-sm">{CASE_STUDY.warehouse.initialInventory} pairs</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <span className="text-slate-500">Replenishment Lead Time:</span>
                  <span className="font-mono font-bold text-navy-900">{CASE_STUDY.warehouse.leadTimeWeeks} weeks <span className="text-slate-400 font-normal">(from supplier)</span></span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <span className="text-slate-500">Aggregated Mean Demand:</span>
                  <span className="font-mono font-bold text-teal-700">{CASE_STUDY.warehouse.aggregatedMeanDemand} pairs/wk</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-slate-500">Pooled Std. Deviation:</span>
                  <span className="font-mono font-bold text-indigo-700">{CASE_STUDY.warehouse.aggregatedStdDev} pairs/wk</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
              <span>Risk Pooling Factor:</span>
              <span className="font-mono font-semibold text-emerald-600">σ = 25 (vs 35 siloed)</span>
            </div>
          </div>

          {/* Retailer A */}
          <div 
            onClick={() => setActiveCard('retailerA')}
            className={`p-6 rounded-2xl bg-white border-2 transition-all cursor-pointer shadow-card relative flex flex-col justify-between ${
              activeCard === 'retailerA' ? 'border-teal-500 ring-2 ring-teal-500/20 shadow-elevated' : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-mono font-bold text-emerald-700 uppercase tracking-wider">Echelon 1 (Metro Store)</span>
                <span className="text-xs font-mono bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">High Volume</span>
              </div>
              <div className="flex items-center gap-3 mt-4 mb-3">
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700">
                  <Store className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-navy-900 text-base">{CASE_STUDY.retailerA.shortName}</h3>
                  <p className="text-xs text-slate-500">{CASE_STUDY.retailerA.location}</p>
                </div>
              </div>

              {/* Param List */}
              <div className="space-y-2.5 mt-5 text-xs">
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <span className="text-slate-500">Initial Inventory:</span>
                  <span className="font-mono font-bold text-navy-900 text-sm">{CASE_STUDY.retailerA.initialInventory} pairs</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <span className="text-slate-500">Replenishment Lead Time:</span>
                  <span className="font-mono font-bold text-navy-900">{CASE_STUDY.retailerA.leadTimeWeeks} week <span className="text-slate-400 font-normal">(from hub)</span></span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <span className="text-slate-500">Average Weekly Demand:</span>
                  <span className="font-mono font-bold text-emerald-700">{CASE_STUDY.retailerA.meanDemand} pairs/wk</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-slate-500">Demand Std. Deviation (σA):</span>
                  <span className="font-mono font-bold text-navy-900">{CASE_STUDY.retailerA.stdDev} pairs/wk</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
              <span>Target Cycle Service:</span>
              <span className="font-mono font-semibold text-emerald-600">95% (Z = 1.65)</span>
            </div>
          </div>

          {/* Retailer B */}
          <div 
            onClick={() => setActiveCard('retailerB')}
            className={`p-6 rounded-2xl bg-white border-2 transition-all cursor-pointer shadow-card relative flex flex-col justify-between ${
              activeCard === 'retailerB' ? 'border-teal-500 ring-2 ring-teal-500/20 shadow-elevated' : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">Echelon 1 (Suburban Store)</span>
                <span className="text-xs font-mono bg-blue-50 text-blue-800 px-2 py-0.5 rounded-full font-semibold">Moderate Volume</span>
              </div>
              <div className="flex items-center gap-3 mt-4 mb-3">
                <div className="p-3 rounded-xl bg-blue-50 text-blue-700">
                  <Store className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-navy-900 text-base">{CASE_STUDY.retailerB.shortName}</h3>
                  <p className="text-xs text-slate-500">{CASE_STUDY.retailerB.location}</p>
                </div>
              </div>

              {/* Param List */}
              <div className="space-y-2.5 mt-5 text-xs">
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <span className="text-slate-500">Initial Inventory:</span>
                  <span className="font-mono font-bold text-navy-900 text-sm">{CASE_STUDY.retailerB.initialInventory} pairs</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <span className="text-slate-500">Replenishment Lead Time:</span>
                  <span className="font-mono font-bold text-navy-900">{CASE_STUDY.retailerB.leadTimeWeeks} week <span className="text-slate-400 font-normal">(from hub)</span></span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <span className="text-slate-500">Average Weekly Demand:</span>
                  <span className="font-mono font-bold text-blue-700">{CASE_STUDY.retailerB.meanDemand} pairs/wk</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-slate-500">Demand Std. Deviation (σB):</span>
                  <span className="font-mono font-bold text-navy-900">{CASE_STUDY.retailerB.stdDev} pairs/wk</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
              <span>Target Cycle Service:</span>
              <span className="font-mono font-semibold text-emerald-600">95% (Z = 1.65)</span>
            </div>
          </div>
        </div>

        {/* Lead Time & Topology Synthesis Banner */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-elevated flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-mono uppercase text-teal-400 tracking-wider font-semibold">Replenishment Horizon Timeline</span>
            <h4 className="text-base font-bold text-white">Consistent Mathematical Ground Truth Across the Demo</h4>
            <p className="text-xs text-slate-300 max-w-xl">
              Orders placed to Tier-1 Supplier take <strong>2 weeks</strong> to land in the Central Warehouse. 
              Orders placed from Retailers to Central Warehouse take <strong>1 week</strong> to arrive on store shelves.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono bg-slate-800/80 p-3 rounded-xl border border-slate-700 shrink-0">
            <div className="text-center px-2">
              <div className="text-slate-400 text-[10px]">SUPPLIER → WH</div>
              <div className="text-teal-400 font-bold text-sm">2 WEEKS</div>
            </div>
            <div className="h-6 w-px bg-slate-700"></div>
            <div className="text-center px-2">
              <div className="text-slate-400 text-[10px]">WH → RETAILERS</div>
              <div className="text-emerald-400 font-bold text-sm">1 WEEK</div>
            </div>
            <div className="h-6 w-px bg-slate-700"></div>
            <div className="text-center px-2">
              <div className="text-slate-400 text-[10px]">TOTAL PIPELINE</div>
              <div className="text-white font-bold text-sm">3 WEEKS</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <span>Total initial network stock: 400 + 150 + 70 = 620 pairs. Total weekly mean demand: 160 pairs/week.</span>
        <span className="font-semibold text-navy-900">Next: 7 Important Inventory Concepts →</span>
      </div>
    </div>
  );
}
