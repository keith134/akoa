import React, { useState } from 'react';

interface NavigationShellProps {
  currentIndex: number;
  totalSlides: number;
  stepBadgeText: string;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
  slideTitles: string[];
}

export const NavigationShell: React.FC<NavigationShellProps> = ({
  currentIndex,
  totalSlides,
  stepBadgeText,
  onPrev,
  onNext,
  onGoTo,
  slideTitles,
}) => {
  const [showMenu, setShowMenu] = useState(false);

  const progressPercent = ((currentIndex + 1) / totalSlides) * 100;

  return (
    <>
      {/* Top progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[100] h-[3px] bg-white/[0.03]">
        <div
          className="h-full bg-gradient-to-r from-[#d8573c] via-[#e2ac47] via-[#3f74ad] to-[#4c9171] transition-all duration-700 ease-out shadow-[0_0_15px_#e2ac47]"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Brandmark */}
      <div className="fixed top-7 left-8 z-[100] font-mono-custom text-[11px] tracking-[0.2em] text-white uppercase flex items-center gap-3 select-none">
        <span className="flex gap-1.5">
          <i className="w-1.5 h-1.5 rounded-full bg-[#d8573c] shadow-[0_0_8px_#d8573c] inline-block" />
          <i className="w-1.5 h-1.5 rounded-full bg-[#3f74ad] shadow-[0_0_8px_#3f74ad] inline-block" />
          <i className="w-1.5 h-1.5 rounded-full bg-[#4c9171] shadow-[0_0_8px_#4c9171] inline-block" />
        </span>
        Group 4 · Pólya Strategy
      </div>

      {/* Step Badge & Menu Toggle */}
      <div className="fixed top-6 right-8 z-[100] flex items-center gap-2">
        <button
          onClick={() => setShowMenu((prev) => !prev)}
          className="stepbadge cursor-pointer hover:border-[#e2ac47]/50 transition-colors flex items-center gap-2"
        >
          <span>{stepBadgeText}</span>
          <span className="text-[#e2ac47] text-[10px]">▼</span>
        </button>
      </div>

      {/* Quick Jump Slide Grid Modal */}
      {showMenu && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-[150] flex items-center justify-center p-6"
          onClick={() => setShowMenu(false)}
        >
          <div
            className="bg-[#12141d] border border-white/10 rounded-2xl p-6 max-w-2xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
              <h3 className="font-display font-semibold text-lg text-white">
                Slide Navigator
              </h3>
              <button
                onClick={() => setShowMenu(false)}
                className="text-white/60 hover:text-white font-mono-custom text-sm"
              >
                ✕ Close
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto pr-1">
              {slideTitles.map((title, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onGoTo(idx);
                    setShowMenu(false);
                  }}
                  className={`text-left p-3 rounded-xl border text-xs font-mono-custom transition-all flex items-center gap-3 ${
                    idx === currentIndex
                      ? 'bg-[#e2ac47]/10 border-[#e2ac47] text-[#e2ac47]'
                      : 'bg-white/5 border-white/5 text-white/80 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <span className="w-6 h-6 rounded-full bg-black/40 flex items-center justify-center text-[10px] text-white/60 font-bold">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="truncate">{title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Floating Control Bar */}
      <div className="pptbar">
        <button
          aria-label="Previous slide"
          onClick={onPrev}
          disabled={currentIndex === 0}
          className="navbtn"
        >
          ←
        </button>

        <div className="slidecount">
          <b className="text-[#e2ac47]">{String(currentIndex + 1).padStart(2, '0')}</b> /{' '}
          {String(totalSlides).padStart(2, '0')}
        </div>

        <button
          aria-label="Next slide"
          onClick={onNext}
          disabled={currentIndex === totalSlides - 1}
          className="navbtn"
        >
          →
        </button>
      </div>

      {/* Hint Line */}
      <div className="hintline hidden sm:flex">
        <kbd className="border border-white/10 rounded px-1.5 py-0.5">←</kbd>
        <kbd className="border border-white/10 rounded px-1.5 py-0.5">→</kbd>
        <span>·</span>
        <kbd className="border border-white/10 rounded px-1.5 py-0.5">space</kbd>
        <span>next</span>
      </div>
    </>
  );
};
