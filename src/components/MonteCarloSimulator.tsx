import React, { useState, useEffect, useRef, useCallback } from 'react';
import { BallCounts, BallColor } from '../types';

interface MonteCarloSimulatorProps {
  initialCounts?: BallCounts;
}

export const MonteCarloSimulator: React.FC<MonteCarloSimulatorProps> = ({
  initialCounts = { red: 6, blue: 5, green: 4 },
}) => {
  const [counts, setCounts] = useState<BallCounts>(initialCounts);
  const [drawnBalls, setDrawnBalls] = useState<BallColor[]>([]);
  const [lastSuccess, setLastSuccess] = useState<boolean | null>(null);
  const [trials, setTrials] = useState(0);
  const [successes, setSuccesses] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  const [autoRunning, setAutoRunning] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Theoretical probability formula:
  // Favorable: C(r,1)*C(b,1)*C(g,1) = r*b*g
  // Total: C(N,3) = N*(N-1)*(N-2)/6
  const totalBalls = counts.red + counts.blue + counts.green;
  const theoreticalTotalOutcomes = (totalBalls * (totalBalls - 1) * (totalBalls - 2)) / 6;
  const theoreticalFavorableOutcomes = counts.red * counts.blue * counts.green;
  const theoreticalProb =
    theoreticalTotalOutcomes > 0
      ? theoreticalFavorableOutcomes / theoreticalTotalOutcomes
      : 0;

  // Single draw function
  const runDraw = useCallback(() => {
    // Build deck
    const deck: BallColor[] = [];
    for (let i = 0; i < counts.red; i++) deck.push('red');
    for (let i = 0; i < counts.blue; i++) deck.push('blue');
    for (let i = 0; i < counts.green; i++) deck.push('green');

    if (deck.length < 3) return;

    // Fisher-Yates shuffle
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    const pick = deck.slice(0, 3);
    const isSuccess = new Set(pick).size === 3;

    setDrawnBalls(pick);
    setLastSuccess(isSuccess);

    setTrials((prevTrials) => {
      const nextTrials = prevTrials + 1;
      setSuccesses((prevSuccesses) => {
        const nextSuccesses = prevSuccesses + (isSuccess ? 1 : 0);
        const empP = nextSuccesses / nextTrials;

        setHistory((prevHist) => {
          const nextHist = [...prevHist, empP];
          return nextHist.length > 200 ? nextHist.slice(-200) : nextHist;
        });

        return nextSuccesses;
      });
      return nextTrials;
    });
  }, [counts]);

  const runBatch = useCallback((count: number) => {
    let batchSuccesses = 0;
    const batchDeck: BallColor[] = [];
    for (let i = 0; i < counts.red; i++) batchDeck.push('red');
    for (let i = 0; i < counts.blue; i++) batchDeck.push('blue');
    for (let i = 0; i < counts.green; i++) batchDeck.push('green');

    if (batchDeck.length < 3) return;

    let lastPick: BallColor[] = [];
    let lastSucc = false;

    for (let b = 0; b < count; b++) {
      const d = [...batchDeck];
      for (let i = d.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [d[i], d[j]] = [d[j], d[i]];
      }
      const p = d.slice(0, 3);
      const s = new Set(p).size === 3;
      if (s) batchSuccesses++;
      if (b === count - 1) {
        lastPick = p;
        lastSucc = s;
      }
    }

    setDrawnBalls(lastPick);
    setLastSuccess(lastSucc);

    setTrials((prevTrials) => {
      const nextTrials = prevTrials + count;
      setSuccesses((prevSuccesses) => {
        const nextSuccesses = prevSuccesses + batchSuccesses;
        const empP = nextSuccesses / nextTrials;

        setHistory((prevHist) => {
          const nextHist = [...prevHist, empP];
          return nextHist.length > 200 ? nextHist.slice(-200) : nextHist;
        });

        return nextSuccesses;
      });
      return nextTrials;
    });
  }, [counts]);

  // Auto-run effect
  useEffect(() => {
    if (!autoRunning) return;
    const timer = setInterval(() => {
      runBatch(10);
    }, 100);
    return () => clearInterval(timer);
  }, [autoRunning, runBatch]);

  // Draw convergence chart on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // Background grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;

    for (let y = 0; y <= h; y += h / 4) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Theoretical reference line (dashed)
    const targetY = h * (1 - theoreticalProb);
    ctx.strokeStyle = 'rgba(226, 172, 71, 0.5)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, targetY);
    ctx.lineTo(w, targetY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Empirical convergence line
    if (history.length > 1) {
      ctx.strokeStyle = '#e2ac47';
      ctx.lineWidth = 2;
      ctx.beginPath();

      history.forEach((v, i) => {
        const x = (i / (history.length - 1)) * w;
        const y = h * (1 - Math.min(Math.max(v, 0), 1));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }
  }, [history, theoreticalProb]);

  const resetSim = () => {
    setTrials(0);
    setSuccesses(0);
    setHistory([]);
    setDrawnBalls([]);
    setLastSuccess(null);
    setAutoRunning(false);
  };

  const empiricalProb = trials > 0 ? (successes / trials) * 100 : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
      {/* Simulation Control Box */}
      <div className="simbox">
        {/* Customizable Ball Settings Toggle */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10 text-xs font-mono-custom">
          <span className="text-[#e2ac47] uppercase tracking-widest">Box Pool Settings</span>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1 text-[#e98a72]">
              R:
              <input
                type="number"
                min="1"
                max="20"
                value={counts.red}
                onChange={(e) => {
                  setCounts((prev) => ({ ...prev, red: Math.max(1, parseInt(e.target.value) || 1) }));
                  resetSim();
                }}
                className="w-10 bg-black/40 border border-white/20 rounded px-1 text-center text-white"
              />
            </label>
            <label className="flex items-center gap-1 text-[#7aa7d6]">
              B:
              <input
                type="number"
                min="1"
                max="20"
                value={counts.blue}
                onChange={(e) => {
                  setCounts((prev) => ({ ...prev, blue: Math.max(1, parseInt(e.target.value) || 1) }));
                  resetSim();
                }}
                className="w-10 bg-black/40 border border-white/20 rounded px-1 text-center text-white"
              />
            </label>
            <label className="flex items-center gap-1 text-[#83c1a3]">
              G:
              <input
                type="number"
                min="1"
                max="20"
                value={counts.green}
                onChange={(e) => {
                  setCounts((prev) => ({ ...prev, green: Math.max(1, parseInt(e.target.value) || 1) }));
                  resetSim();
                }}
                className="w-10 bg-black/40 border border-white/20 rounded px-1 text-center text-white"
              />
            </label>
          </div>
        </div>

        {/* Drawn Slots */}
        <div className="flex gap-4 justify-center my-6">
          {[0, 1, 2].map((idx) => {
            const color = drawnBalls[idx];
            return (
              <div
                key={idx}
                className={`w-14 h-14 rounded-full flex items-center justify-center font-mono-custom font-bold text-lg border-2 transition-all duration-300 ${
                  color
                    ? `ball ${color} border-transparent scale-110 shadow-lg`
                    : 'border-dashed border-white/20 text-white/30'
                }`}
              >
                {color ? color[0].toUpperCase() : '?'}
              </div>
            );
          })}
        </div>

        {/* Status Label */}
        <div className="text-center font-mono-custom text-xs mb-6 h-6">
          {lastSuccess === true && (
            <span className="text-[#83c1a3] font-bold bg-[#4c9171]/20 px-3 py-1 rounded-full border border-[#4c9171]/40">
              ✓ SUCCESS — All 3 Different Colors!
            </span>
          )}
          {lastSuccess === false && (
            <span className="text-[#e98a72] bg-[#d8573c]/20 px-3 py-1 rounded-full border border-[#d8573c]/40">
              ✕ MIXED — Duplicate Colors Drawn
            </span>
          )}
          {lastSuccess === null && (
            <span className="text-[#a5a195]">Click "Draw 3" to start trials</span>
          )}
        </div>

        {/* Control Buttons */}
        <div className="flex flex-wrap gap-2 justify-center">
          <button onClick={runDraw} className="btn primary text-xs py-2 px-4">
            Draw 3
          </button>
          <button onClick={() => runBatch(50)} className="btn text-xs py-2 px-4">
            +50 Trials
          </button>
          <button onClick={() => runBatch(500)} className="btn text-xs py-2 px-4">
            +500 Trials
          </button>
          <button
            onClick={() => setAutoRunning((prev) => !prev)}
            className={`btn text-xs py-2 px-4 ${autoRunning ? 'bg-[#d8573c] text-white' : ''}`}
          >
            {autoRunning ? 'Stop Auto' : 'Auto Stream'}
          </button>
          <button onClick={resetSim} className="btn text-xs py-2 px-3 opacity-60 hover:opacity-100">
            Reset
          </button>
        </div>
      </div>

      {/* Convergence Chart Box */}
      <div className="simbox flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-display font-semibold text-lg">Probability Convergence</h4>
            <span className="font-mono-custom text-xs text-[#e2ac47]">
              Target: {(theoreticalProb * 100).toFixed(2)}%
            </span>
          </div>

          <div className="relative w-full h-[180px] bg-black/30 rounded-xl overflow-hidden border border-white/5 p-2">
            <canvas ref={canvasRef} width={400} height={180} className="w-full h-full block" />
          </div>
        </div>

        {/* Live Statistics */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-white/10 font-mono-custom text-xs text-center">
          <div className="bg-white/5 p-2 rounded-lg">
            <div className="text-[#a5a195] text-[10px] uppercase">Total Trials</div>
            <div className="text-white font-bold text-sm mt-0.5">{trials.toLocaleString()}</div>
          </div>
          <div className="bg-white/5 p-2 rounded-lg">
            <div className="text-[#a5a195] text-[10px] uppercase">Successes</div>
            <div className="text-[#83c1a3] font-bold text-sm mt-0.5">{successes.toLocaleString()}</div>
          </div>
          <div className="bg-white/5 p-2 rounded-lg">
            <div className="text-[#a5a195] text-[10px] uppercase">Run Prob</div>
            <div className="text-[#e2ac47] font-bold text-sm mt-0.5">{empiricalProb.toFixed(2)}%</div>
          </div>
        </div>
      </div>
    </div>
  );
};
