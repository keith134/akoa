import React, { useMemo } from 'react';
import { BallCounts, BallColor } from '../types';

interface UrnBoxProps {
  counts?: BallCounts;
  cols?: number;
  size?: number;
  pad?: number;
}

export const UrnBox: React.FC<UrnBoxProps> = ({
  counts = { red: 6, blue: 5, green: 4 },
  cols = 5,
  size = 22,
  pad = 6,
}) => {
  const ballList = useMemo(() => {
    const list: BallColor[] = [];
    for (let i = 0; i < counts.red; i++) list.push('red');
    for (let i = 0; i < counts.blue; i++) list.push('blue');
    for (let i = 0; i < counts.green; i++) list.push('green');

    // Deterministic pseudo-shuffle so positions are stable per render
    return list.sort((a, b) => (a.charCodeAt(0) * 17) % 5 - (b.charCodeAt(0) * 17) % 5);
  }, [counts.red, counts.blue, counts.green]);

  return (
    <div className="urn-stage relative w-full h-[220px] overflow-hidden">
      <div className="urn-box absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[280px] h-[180px] border-2 border-white/10 border-t-0 rounded-b-[24px] bg-gradient-to-b from-white/[0.01] to-white/[0.06] backdrop-blur-md">
        {ballList.map((color, idx) => {
          const colIndex = idx % cols;
          const rowIndex = Math.floor(idx / cols);
          const leftPos = colIndex * (size + pad) + 16;
          const bottomPos = rowIndex * (size + 4) + 12;

          return (
            <div
              key={`${color}-${idx}`}
              className={`ball ${color} fall-in absolute`}
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${leftPos}px`,
                bottom: `${bottomPos}px`,
                animationDelay: `${idx * 0.04}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
