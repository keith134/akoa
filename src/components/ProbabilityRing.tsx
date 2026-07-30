import React, { useEffect, useState } from 'react';

interface ProbabilityRingProps {
  targetProbability?: number; // default 24/91 = ~0.263736
}

export const ProbabilityRing: React.FC<ProbabilityRingProps> = ({
  targetProbability = 24 / 91,
}) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200; // ms
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = eased * targetProbability;
      setCurrent(val);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [targetProbability]);

  const dashOffset = 377 * (1 - current);

  return (
    <div className="flex flex-col items-center justify-center">
      <svg width="200" height="200" viewBox="0 0 140 140" className="transform -rotate-90">
        <circle
          cx="70"
          cy="70"
          r="60"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="12"
        />
        <circle
          cx="70"
          cy="70"
          r="60"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="12"
          strokeDasharray="377"
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          className="transition-all duration-300 ease-out"
        />
        <text
          x="70"
          y="76"
          fill="var(--text)"
          fontFamily="Fraunces, serif"
          fontSize="24"
          fontWeight="700"
          textAnchor="middle"
          className="transform rotate-90 origin-center"
        >
          {(current * 100).toFixed(1)}%
        </text>
      </svg>
      <div className="font-mono-custom text-xs text-[#a5a195] mt-2 tracking-widest uppercase">
        Theoretical P
      </div>
    </div>
  );
};
