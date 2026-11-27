import React, { useState, useEffect } from 'react';
import Header from './Header';
import BottomBar from './BottomBar';
import SlideNavigatorDrawer from './SlideNavigatorDrawer';
import { SLIDES_META } from '../../constants/caseStudyData';

export default function PresentationLayout({ 
  currentSlide, 
  onNext, 
  onPrev, 
  onSelectSlide, 
  children 
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't intercept if user is typing in an input
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        onNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'Escape') {
        setDrawerOpen(false);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNext, onPrev]);

  // Fullscreen toggle handler
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100/90 text-navy-900 flex flex-col items-center justify-center p-2 sm:p-4 md:p-6 lg:p-8">
      {/* 16:9 Presentation Frame Container */}
      <div className="w-full max-w-7xl aspect-[16/10] sm:aspect-[16/9] min-h-[640px] max-h-[92vh] bg-slate-50 rounded-2xl shadow-elevated border border-slate-200/90 flex flex-col overflow-hidden relative">
        {/* Top Header */}
        <Header 
          currentSlide={currentSlide}
          onToggleDrawer={() => setDrawerOpen(true)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />

        {/* Slide Stage Body */}
        <main className="flex-1 min-h-0 bg-slate-50/60 relative overflow-hidden">
          {children}
        </main>

        {/* Bottom Navigation */}
        <BottomBar 
          currentSlide={currentSlide}
          onPrev={onPrev}
          onNext={onNext}
          onSelectSlide={onSelectSlide}
        />

        {/* Slide Navigator Drawer */}
        <SlideNavigatorDrawer 
          isOpen={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          currentSlide={currentSlide}
          onSelectSlide={onSelectSlide}
        />
      </div>
    </div>
  );
}
