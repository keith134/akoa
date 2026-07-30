import React, { useState, useEffect, useCallback } from 'react';
import { ShaderBackground } from './components/ShaderBackground';
import { SlideDeck, SLIDE_META } from './components/SlideDeck';
import { NavigationShell } from './components/NavigationShell';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const totalSlides = SLIDE_META.length;

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, totalSlides - 1));
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const handleGoTo = useCallback(
    (index: number) => {
      if (index >= 0 && index < totalSlides) {
        setCurrentIndex(index);
      }
    },
    [totalSlides]
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept typing in inputs
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  const currentMeta = SLIDE_META[currentIndex] || SLIDE_META[0];

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0a0b11] text-white select-none">
      {/* Liquid WebGL Background Shader */}
      <ShaderBackground />

      {/* Slide Deck presentation */}
      <SlideDeck currentIndex={currentIndex} />

      {/* Navigation Shell & PPT Controls */}
      <NavigationShell
        currentIndex={currentIndex}
        totalSlides={totalSlides}
        stepBadgeText={currentMeta.step}
        onPrev={handlePrev}
        onNext={handleNext}
        onGoTo={handleGoTo}
        slideTitles={SLIDE_META.map((s) => `${s.step} — ${s.title}`)}
      />
    </div>
  );
}
