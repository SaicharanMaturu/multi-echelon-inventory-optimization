import React, { useState, useEffect } from 'react';
import { 
  Maximize2, Minimize2, ListFilter, Sparkles, Layers, 
  HelpCircle, MonitorPlay, ChevronRight
} from 'lucide-react';
import { SLIDES_META } from '../../constants/caseStudyData';

export default function Header({ 
  currentSlide, 
  onToggleDrawer, 
  isFullscreen, 
  onToggleFullscreen 
}) {
  const currentMeta = SLIDES_META.find(s => s.id === currentSlide) || SLIDES_META[0];
  const progressPercent = (currentSlide / SLIDES_META.length) * 100;

  return (
    <header className="relative bg-white border-b border-slate-200/90 z-20 shrink-0">
      {/* Top Thin Progress Bar */}
      <div className="w-full h-1 bg-slate-100 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="px-4 sm:px-8 py-2.5 flex items-center justify-between gap-4">
        {/* Left: Brand / Project Identity */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-navy-900 text-teal-400 flex items-center justify-center font-bold text-sm shadow-sm shrink-0">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-navy-900 text-sm tracking-tight">MEIO</span>
              <span className="text-slate-300 font-mono text-xs">•</span>
              <span className="text-xs font-semibold text-slate-700 hidden sm:inline">
                Multi-Echelon Inventory Optimization
              </span>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-teal-700 font-medium">
              <span>Section {currentSlide}:</span>
              <span className="font-bold text-navy-900">{currentMeta.title}</span>
            </div>
          </div>
        </div>

        {/* Center / Right: Progress Counter & Action Controls */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 bg-slate-100 px-2.5 py-1 rounded-lg text-xs font-mono text-slate-600 border border-slate-200">
            <span className="font-bold text-teal-700">{currentSlide}</span>
            <span className="text-slate-400">/</span>
            <span>{SLIDES_META.length}</span>
          </div>

          {/* Slide Navigator button */}
          <button
            onClick={onToggleDrawer}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs cursor-pointer transition-colors"
            title="Open Slide Navigator (Drawer)"
          >
            <ListFilter className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">Slides</span>
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={onToggleFullscreen}
            className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs cursor-pointer transition-colors"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen Presentation Mode'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4 text-slate-600" />
            ) : (
              <Maximize2 className="w-4 h-4 text-slate-600" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
