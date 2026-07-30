import React, { useEffect, useState } from 'react';
import { BallColor } from '../types';

const ORDERS: BallColor[][] = [
  ['red', 'blue', 'green'],
  ['red', 'green', 'blue'],
  ['blue', 'red', 'green'],
  ['blue', 'green', 'red'],
  ['green', 'red', 'blue'],
  ['green', 'blue', 'red'],
];

export const OrderDemo: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ORDERS.length);
    }, 1200);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const currentOrder = ORDERS[index];

  return (
    <div className="bg-white/[0.03] border border-[#f4efe2]/10 backdrop-blur-md rounded-[24px] p-8 mt-6">
      <div className="flex gap-5 justify-center items-center orderdemo my-4">
        {currentOrder.map((color, idx) => (
          <div
            key={idx}
            className={`slot ball ${color} text-white font-mono-custom font-bold text-lg shadow-lg flex items-center justify-center transition-all duration-500 transform hover:scale-110`}
            style={{ width: '64px', height: '64px' }}
          >
            {color[0].toUpperCase()}
          </div>
        ))}
      </div>

      <div className="text-center mt-6 font-mono-custom text-[#e2ac47] text-sm tracking-wide">
        Order {index + 1} of 6 possible arrangements (3! = 6)
      </div>

      <div className="flex justify-center gap-3 mt-6">
        <button
          onClick={() => setIndex((prev) => (prev - 1 + ORDERS.length) % ORDERS.length)}
          className="btn text-xs py-2 px-4"
        >
          Previous
        </button>
        <button
          onClick={() => setIsPlaying((prev) => !prev)}
          className={`btn ${isPlaying ? 'primary' : ''} text-xs py-2 px-4`}
        >
          {isPlaying ? 'Pause Cycle' : 'Auto Play'}
        </button>
        <button
          onClick={() => setIndex((prev) => (prev + 1) % ORDERS.length)}
          className="btn text-xs py-2 px-4"
        >
          Next Order
        </button>
      </div>
    </div>
  );
};
