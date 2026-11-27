import React, { useState } from 'react';
import { 
  TrendingUp, Clock, ShieldCheck, DollarSign, FileText, AlertOctagon, 
  Target, ChevronRight, Sparkles, HelpCircle, CheckCircle2, ArrowRight
} from 'lucide-react';

export default function Slide5_KeyConcepts() {
  const [selectedConcept, setSelectedConcept] = useState(0);

  const concepts = [
    {
      id: 1,
      title: 'Demand Variability (σ)',
      subtitle: 'The unpredictability of customer purchasing',
      icon: TrendingUp,
      color: 'teal',
      formula: 'σ = √[ Σ(Di - D_mean)² / N ]',
      definition: 'Customer demand is never flat. In some weeks 80 pairs sell, in other weeks 120 pairs sell. Standard deviation (σ) quantifies this dispersion around the average demand.',
      example: 'Retailer A sells 100 pairs/week on average, with σ = 20 pairs. In roughly 68% of weeks, demand lands between 80 and 120 pairs.',
      whyItMatters: 'If demand had zero variance, we would need zero safety stock. High variance demands a thicker inventory cushion.'
    },
    {
      id: 2,
      title: 'Lead Time (L)',
      subtitle: 'The delay between placing an order and receiving it',
      icon: Clock,
      color: 'blue',
      formula: 'L = Manufacturing Delay + Transit Duration',
      definition: 'The total elapsed time from the exact instant a replenishment purchase order is confirmed until the sneakers physically arrive at the dock and are available on shelves.',
      example: 'Tier-1 Supplier requires 2 weeks to manufacture and ship to Central Warehouse. Central Warehouse requires 1 week to deliver to Retailer A.',
      whyItMatters: 'Longer lead times multiply exposure to demand volatility because inventory decisions must be committed further in advance.'
    },
    {
      id: 3,
      title: 'Safety Stock (SS)',
      subtitle: 'The buffer that shields against unexpected surges',
      icon: ShieldCheck,
      color: 'emerald',
      formula: 'SS = Z × σ × √L',
      definition: 'Surplus inventory held above expected cycle consumption to protect against sudden demand spikes or transportation delays during the replenishment lead time.',
      example: 'Retailer A holds 33 pairs of safety stock. If demand unexpectedly spikes to 125 pairs in a week, this buffer prevents stockout.',
      whyItMatters: 'Safety stock is an insurance policy. Too little causes lost revenue; too much ties up unneeded cash.'
    },
    {
      id: 4,
      title: 'Holding Cost (H)',
      subtitle: 'The price tag of storing unsold goods',
      icon: DollarSign,
      color: 'amber',
      formula: 'H = Capital Cost + Warehouse Rent + Insurance + Obsolescence',
      definition: 'The carrying cost of maintaining inventory over time, including interest on tied-up working capital, shelf space, security, shrinkage, and fashion obsolescence.',
      example: 'Holding one pair of sneakers for one week costs $2.50. Storing 400 pairs at the central hub costs $1,000/week.',
      whyItMatters: 'Holding cost pushes supply chain managers to keep inventories as lean as possible.'
    },
    {
      id: 5,
      title: 'Ordering Cost (S)',
      subtitle: 'Fixed administrative and freight dispatch fees',
      icon: FileText,
      color: 'indigo',
      formula: 'S = PO Processing + Handling + Fixed Freight Transport',
      definition: 'The fixed expense incurred each time a purchase order or warehouse transfer is initiated, regardless of whether 10 pairs or 200 pairs are shipped.',
      example: 'Processing an electronic purchase order and dispatching a freight truck costs $120 per shipment.',
      whyItMatters: 'High fixed ordering costs incentivize ordering in larger, less frequent batches, trading off against holding costs.'
    },
    {
      id: 6,
      title: 'Stockout Cost (Cs)',
      subtitle: 'The severe financial penalty of an empty shelf',
      icon: AlertOctagon,
      color: 'rose',
      formula: 'Cs = Lost Gross Profit + Brand Penalty + Emergency Expediting',
      definition: 'The direct and indirect economic losses incurred when a customer arrives eager to buy but finds the product out of stock.',
      example: 'A customer wants a $130 pair of sneakers. The store loses $50 in gross margin plus risks losing the customer forever.',
      whyItMatters: 'Because stockout costs are usually much higher than unit holding costs, optimizing for high service levels is critical.'
    },
    {
      id: 7,
      title: 'Reorder Point (ROP)',
      subtitle: 'The exact inventory trigger threshold',
      icon: Target,
      color: 'teal',
      formula: 'ROP = (Average Demand × Lead Time) + Safety Stock',
      definition: 'The predetermined inventory level that immediately triggers a new replenishment order so that new stock arrives just as inventory dips into safety stock.',
      example: 'Retailer A has ROP = 100 × 1 + 33 = 133 pairs. As soon as on-hand stock drops below 133, a replenishment order is fired.',
      whyItMatters: 'ROP automates continuous replenishment, ensuring orders are placed with enough lead-time cushion to avoid stockouts.'
    }
  ];

  const current = concepts[selectedConcept];
  const Icon = current.icon;

  return (
    <div className="h-full flex flex-col justify-between p-8 sm:p-12 overflow-y-auto">
      {/* Slide Header */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-700 uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-teal-600" />
          <span>Foundational Operations Research Concepts</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
              Important Inventory Concepts
            </h2>
            <p className="text-slate-500 text-sm mt-0.5">
              The 7 mathematical and operational building blocks governing modern multi-echelon networks.
            </p>
          </div>
          <span className="text-xs font-mono bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg border border-slate-200">
            Concept {selectedConcept + 1} of {concepts.length}
          </span>
        </div>
      </div>

      {/* Main Interactive Matrix */}
      <div className="my-auto py-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left concept list navigation */}
        <div className="lg:col-span-5 space-y-2">
          {concepts.map((item, index) => {
            const ItemIcon = item.icon;
            const isSelected = selectedConcept === index;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedConcept(index)}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected 
                    ? 'border-teal-500 bg-white shadow-sm ring-1 ring-teal-500/20' 
                    : 'border-slate-200/80 bg-slate-50/70 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-teal-600 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>
                    <ItemIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-navy-900">{item.title}</h4>
                    <p className="text-[11px] text-slate-500 truncate max-w-[200px]">{item.subtitle}</p>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-teal-600 translate-x-1' : 'text-slate-400'}`} />
              </div>
            );
          })}
        </div>

        {/* Right Active Concept Detailed Exploration Panel */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div>
            {/* Header of Concept */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-700">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-mono font-bold text-teal-700 uppercase tracking-wider">Concept #{current.id}</span>
                  <h3 className="text-2xl font-black text-navy-900">{current.title}</h3>
                  <p className="text-xs text-slate-500">{current.subtitle}</p>
                </div>
              </div>
            </div>

            {/* Formula Block */}
            <div className="mt-4 p-3.5 rounded-xl bg-slate-900 text-teal-300 font-mono text-xs flex items-center justify-between shadow-inner">
              <span className="text-slate-400 font-sans text-[11px]">Governing Equation:</span>
              <span className="font-bold tracking-wider">{current.formula}</span>
            </div>

            {/* Definition */}
            <div className="mt-4 space-y-1">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Mathematical & Practical Meaning</h4>
              <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                {current.definition}
              </p>
            </div>

            {/* Concrete Example */}
            <div className="mt-4 space-y-1">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Stride Footwear Example</h4>
              <div className="p-3.5 rounded-xl bg-teal-50/60 border border-teal-200 text-xs text-teal-900">
                <span className="font-bold">In Our Model: </span>
                <span>{current.example}</span>
              </div>
            </div>
          </div>

          {/* Strategic Why it Matters */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium text-slate-700">Why it matters: {current.whyItMatters}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
        <span>Click any concept to see its governing formula and real-world numerical illustration.</span>
        <span className="font-semibold text-navy-900">Next: Mathematical Calculations Step-by-Step →</span>
      </div>
    </div>
  );
}
