import React from 'react';
import { 
  X, CheckCircle2, Network, AlertTriangle, GitMerge, ShoppingBag, 
  BookOpen, Calculator, PlayCircle, DollarSign, TrendingUp, CheckCircle 
} from 'lucide-react';
import { SLIDES_META } from '../../constants/caseStudyData';

export default function SlideNavigatorDrawer({ 
  isOpen, 
  onClose, 
  currentSlide, 
  onSelectSlide 
}) {
  if (!isOpen) return null;

  const iconMap = {
    Network,
    AlertTriangle,
    GitMerge,
    ShoppingBag,
    BookOpen,
    Calculator,
    PlayCircle,
    DollarSign,
    TrendingUp,
    CheckCircle2,
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-navy-950/40 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Drawer */}
      <div className="relative ml-auto w-full max-w-sm bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col z-10 animate-in slide-in-from-right duration-200">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-navy-900">Slide Navigator</h3>
            <p className="text-xs text-slate-500">Jump directly to any presentation section</p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Slide List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {SLIDES_META.map((slide) => {
            const Icon = iconMap[slide.icon] || Network;
            const isActive = currentSlide === slide.id;

            return (
              <div
                key={slide.id}
                onClick={() => {
                  onSelectSlide(slide.id);
                  onClose();
                }}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                  isActive 
                    ? 'border-teal-500 bg-teal-50/70 shadow-sm ring-1 ring-teal-500/20' 
                    : 'border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                  isActive ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  {slide.id}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-teal-700' : 'text-slate-500'}`} />
                    <h4 className={`text-xs font-bold truncate ${isActive ? 'text-teal-900' : 'text-navy-900'}`}>
                      {slide.title}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">{slide.subtitle}</p>
                </div>

                {isActive && (
                  <span className="text-[10px] font-mono font-bold text-teal-700 bg-teal-100/60 px-1.5 py-0.5 rounded">
                    Active
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-3 border-t border-slate-200 text-center text-[11px] text-slate-400">
          Tip: You can also use left/right keyboard arrows.
        </div>
      </div>
    </div>
  );
}
