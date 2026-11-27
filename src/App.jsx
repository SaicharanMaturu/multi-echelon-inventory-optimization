import React, { useState } from 'react';
import PresentationLayout from './components/layout/PresentationLayout';
import Slide1_Intro from './components/slides/Slide1_Intro';
import Slide2_Problem from './components/slides/Slide2_Problem';
import Slide3_ThreeEchelons from './components/slides/Slide3_ThreeEchelons';
import Slide4_CaseStudy from './components/slides/Slide4_CaseStudy';
import Slide5_KeyConcepts from './components/slides/Slide5_KeyConcepts';
import Slide6_MathCalculations from './components/slides/Slide6_MathCalculations';
import Slide7_Simulation from './components/slides/Slide7_Simulation';
import Slide8_CostOptimization from './components/slides/Slide8_CostOptimization';
import Slide9_PerformanceEvaluation from './components/slides/Slide9_PerformanceEvaluation';
import Slide10_Conclusion from './components/slides/Slide10_Conclusion';
import { SLIDES_META } from './constants/caseStudyData';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(1);

  const handleNext = () => {
    if (currentSlide < SLIDES_META.length) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentSlide > 1) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  const handleSelectSlide = (slideId) => {
    if (slideId >= 1 && slideId <= SLIDES_META.length) {
      setCurrentSlide(slideId);
    }
  };

  return (
    <PresentationLayout
      currentSlide={currentSlide}
      onNext={handleNext}
      onPrev={handlePrev}
      onSelectSlide={handleSelectSlide}
    >
      {currentSlide === 1 && (
        <Slide1_Intro onStartTour={() => setCurrentSlide(2)} />
      )}
      {currentSlide === 2 && (
        <Slide2_Problem />
      )}
      {currentSlide === 3 && (
        <Slide3_ThreeEchelons />
      )}
      {currentSlide === 4 && (
        <Slide4_CaseStudy />
      )}
      {currentSlide === 5 && (
        <Slide5_KeyConcepts />
      )}
      {currentSlide === 6 && (
        <Slide6_MathCalculations />
      )}
      {currentSlide === 7 && (
        <Slide7_Simulation />
      )}
      {currentSlide === 8 && (
        <Slide8_CostOptimization />
      )}
      {currentSlide === 9 && (
        <Slide9_PerformanceEvaluation />
      )}
      {currentSlide === 10 && (
        <Slide10_Conclusion 
          onRestart={() => setCurrentSlide(1)} 
          onJumpToSim={() => setCurrentSlide(7)}
        />
      )}
    </PresentationLayout>
  );
}
