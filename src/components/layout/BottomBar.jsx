import React from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { SLIDES_META } from '../../constants/caseStudyData';

export default function BottomBar({ 
  currentSlide, 
  onPrev, 
  onNext, 
  onSelectSlide 
}) {
  const isFirst = currentSlide === 1;
  const isLast = currentSlide === SLIDES_META.length;

  return (
    <footer className="bg-white border-t border-slate-200/90 px-4 sm:px-8 py-2.5 flex items-center justify-between gap-4 z-20 shrink-0">
      {/* Previous Button */}
      <div className="flex items-center gap-2">
        <button
          onClick={onPrev}
          disabled={isFirst}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
            isFirst 
              ? 'opacity-40 border-slate-200 text-slate-400 bg-slate-50 cursor-not-allowed' 
              : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-700 shadow-2xs'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <span className="text-[11px] text-slate-400 font-mono hidden md:inline">
          <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px]">←</kbd>
        </span>
      </div>

      {/* Middle: 10 Nav Dots & Pill */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {SLIDES_META.map((slide) => {
          const isActive = currentSlide === slide.id;
          return (
            <button
              key={slide.id}
              onClick={() => onSelectSlide(slide.id)}
              className={`transition-all rounded-full cursor-pointer ${
                isActive 
                  ? 'w-7 h-2.5 bg-teal-600 rounded-full' 
                  : 'w-2.5 h-2.5 bg-slate-200 hover:bg-slate-400'
              }`}
              title={`Slide ${slide.id}: ${slide.title}`}
            />
          );
        })}
      </div>

      {/* Next Button */}
      <div className="flex items-center gap-2">
        <span className="text-[11px] text-slate-400 font-mono hidden md:inline">
          <kbd className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px]">→</kbd>
        </span>

        <button
          onClick={onNext}
          disabled={isLast}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-sm ${
            isLast 
              ? 'opacity-40 border-slate-200 text-slate-400 bg-slate-50 cursor-not-allowed' 
              : 'bg-teal-600 hover:bg-teal-700 text-white'
          }`}
        >
          <span>{isLast ? 'Complete' : 'Next'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
