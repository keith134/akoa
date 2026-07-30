import React from 'react';
import { ThreeJsCoverBalls } from './ThreeJsCoverBalls';
import { UrnBox } from './UrnBox';
import { OrderDemo } from './OrderDemo';
import { ProbabilityRing } from './ProbabilityRing';
import { MonteCarloSimulator } from './MonteCarloSimulator';
import { BallCounts } from '../types';

interface SlideDeckProps {
  currentIndex: number;
}

export const SLIDE_META = [
  { step: 'Cover', title: 'The Three-Color Draw' },
  { step: 'Step 1 · Understand', title: 'Understand the Givens' },
  { step: 'Step 1 · Understand', title: 'Defining "All Different"' },
  { step: 'Step 1 · Understand', title: 'Restate & Goal' },
  { step: 'Step 2 · Plan', title: 'Devise a Plan' },
  { step: 'Step 3 · Carry Out', title: 'Total Possibilities' },
  { step: 'Step 3 · Carry Out', title: 'Favorable Outcomes' },
  { step: 'Step 3 · Carry Out', title: 'The Calculation' },
  { step: 'Step 4 · Review', title: 'Review & Verify' },
  { step: 'Summary', title: 'The Final Solution' },
];

const DEFAULT_COUNTS: BallCounts = { red: 6, blue: 5, green: 4 };

export const SlideDeck: React.FC<SlideDeckProps> = ({ currentIndex }) => {
  return (
    <div className="relative w-full h-screen overflow-hidden z-10">
      {/* SLIDE 0: COVER */}
      <section
        className={`slide absolute inset-0 z-1 flex flex-col justify-center px-6 md:px-20 lg:px-32 py-16 transition-opacity duration-700 ease-out ${
          currentIndex === 0 ? 'opacity-100 pointer-events-auto z-2' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto w-full max-h-full overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="eyebrow">Mathematics in the Modern World</div>
              <h1 className="display">
                The <i>Three-Color</i>
                <br />
                Draw
              </h1>
              <p className="lead mt-6">
                An immersive exploration of probability using{' '}
                <b className="text-[#e2ac47]">Pólya's 4-Step Strategy</b>. We break down
                complex logic into intuitive visuals, solving the riddle of the multicolored box.
              </p>
              <div className="mt-8 bg-white/[0.03] border border-[#f4efe2]/10 border-l-4 border-l-[#e2ac47] rounded-2xl p-6 md:p-8 backdrop-blur-md">
                <span className="font-mono-custom text-[11px] text-[#e2ac47] tracking-[0.2em] uppercase mb-2 block font-semibold">
                  The Problem
                </span>
                <p className="text-lg md:text-xl leading-relaxed font-display italic text-white/90">
                  "A box contains 6 red, 5 blue, and 4 green balls. Three are drawn without
                  replacement. What is the probability that all three are different colors?"
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <ThreeJsCoverBalls />
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 1: STEP 1 GIVEN DATA */}
      <section
        className={`slide absolute inset-0 z-1 flex flex-col justify-center px-6 md:px-20 lg:px-32 py-16 transition-opacity duration-700 ease-out ${
          currentIndex === 1 ? 'opacity-100 pointer-events-auto z-2' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-6xl mx-auto w-full max-h-full overflow-y-auto">
          <div className="eyebrow">Pólya Step 1</div>
          <h2 className="display">
            Understand the <i>Givens</i>
          </h2>
          <div className="presenter-tag">
            <span className="ball-dot" /> Alba, W.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="card red-edge">
              <h3>Red Balls</h3>
              <div className="count">6</div>
              <p>A primary segment of our pool.</p>
            </div>
            <div className="card blue-edge">
              <h3>Blue Balls</h3>
              <div className="count">5</div>
              <p>The middle tier of our population.</p>
            </div>
            <div className="card green-edge">
              <h3>Green Balls</h3>
              <div className="count">4</div>
              <p>The smallest contingent in the box.</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col md:flex-row gap-8 items-center bg-white/[0.02] border border-white/10 rounded-2xl p-6 backdrop-blur-md">
            <div className="w-full md:w-[280px] flex-none">
              <UrnBox counts={DEFAULT_COUNTS} />
            </div>
            <p className="lead">
              We have a total of <b className="text-white font-bold">15 balls</b>. The constraint{' '}
              <b className="text-[#e2ac47]">"without replacement"</b> is critical—it means every draw
              changes the odds for the next.
            </p>
          </div>
        </div>
      </section>

      {/* SLIDE 2: STEP 1 DEFINING ALL DIFFERENT */}
      <section
        className={`slide absolute inset-0 z-1 flex flex-col justify-center px-6 md:px-20 lg:px-32 py-16 transition-opacity duration-700 ease-out ${
          currentIndex === 2 ? 'opacity-100 pointer-events-auto z-2' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-5xl mx-auto w-full max-h-full overflow-y-auto">
          <div className="eyebrow">Pólya Step 1</div>
          <h2 className="display">
            Defining <i>"All Different"</i>
          </h2>
          <div className="presenter-tag">
            <span className="ball-dot" /> Alba, W.
          </div>

          <p className="lead mt-4">
            Since we only have three colors, the only way to get three different colors is to pull
            exactly <b className="text-[#e98a72]">one red</b>,{' '}
            <b className="text-[#7aa7d6]">one blue</b>, and{' '}
            <b className="text-[#83c1a3]">one green</b>.
          </p>

          <OrderDemo />
        </div>
      </section>

      {/* SLIDE 3: STEP 1 RESTATE & GOAL */}
      <section
        className={`slide absolute inset-0 z-1 flex flex-col justify-center px-6 md:px-20 lg:px-32 py-16 transition-opacity duration-700 ease-out ${
          currentIndex === 3 ? 'opacity-100 pointer-events-auto z-2' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-5xl mx-auto w-full max-h-full overflow-y-auto">
          <div className="eyebrow">Pólya Step 1</div>
          <h2 className="display">
            Restate & <i>Goal</i>
          </h2>
          <div className="presenter-tag">
            <span className="ball-dot" /> Alba, W.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            <div className="card border-l-4 border-l-[#e2ac47]">
              <h3 className="text-[#e2ac47]">The Mission</h3>
              <p className="text-lg italic text-white/90 leading-relaxed font-display mt-2">
                "Calculate the likelihood of pulling a unique trio of colors from a pool of 15,
                ensuring no ball returns to the box."
              </p>
            </div>

            <div className="card">
              <h3>The Formula</h3>
              <p className="text-base text-[#a5a195] leading-relaxed mt-2">
                We need to find the ratio of <b className="text-white">favorable outcomes</b> to the{' '}
                <b className="text-white">total possible outcomes</b>. This is the bedrock of
                classical probability:
              </p>
              <div className="mt-4 p-4 bg-black/40 rounded-xl font-mono-custom text-center text-[#e2ac47] font-bold">
                P(E) = Favorable Outcomes / Total Outcomes
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 4: STEP 2 PLANS */}
      <section
        className={`slide absolute inset-0 z-1 flex flex-col justify-center px-6 md:px-20 lg:px-32 py-16 transition-opacity duration-700 ease-out ${
          currentIndex === 4 ? 'opacity-100 pointer-events-auto z-2' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-6xl mx-auto w-full max-h-full overflow-y-auto">
          <div className="eyebrow">Pólya Step 2</div>
          <h2 className="display">
            Devise a <i>Plan</i>
          </h2>
          <div className="presenter-tag">
            <span className="ball-dot" /> Tindahan, A.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="card bg-[#e2ac47]/[0.08] border-[#e2ac47]">
              <div className="font-mono-custom text-[10px] text-[#e2ac47] tracking-widest font-bold mb-2 uppercase">
                RECOMMENDED
              </div>
              <h3>Plan A: Counting</h3>
              <p>
                Use the Counting Principle with Combinations. This is the most structured approach for
                "without replacement" problems.
              </p>
            </div>

            <div className="card">
              <h3>Plan B: Sequential</h3>
              <p>
                Multiply the individual probabilities of each draw. Intuitive, but requires careful
                handling of the 6 possible orderings.
              </p>
            </div>

            <div className="card">
              <h3>Plan C: Simulation</h3>
              <p>
                Run thousands of virtual trials to approximate the truth. Great for verification but
                not for formal proof.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 5: STEP 3 TOTAL POSSIBILITIES */}
      <section
        className={`slide absolute inset-0 z-1 flex flex-col justify-center px-6 md:px-20 lg:px-32 py-16 transition-opacity duration-700 ease-out ${
          currentIndex === 5 ? 'opacity-100 pointer-events-auto z-2' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-5xl mx-auto w-full max-h-full overflow-y-auto">
          <div className="eyebrow">Pólya Step 3</div>
          <h2 className="display">
            Total <i>Possibilities</i>
          </h2>
          <div className="presenter-tag">
            <span className="ball-dot" /> Dandan, K.
          </div>

          <div className="workpanel mt-8">
            <h3>Ways to choose any 3 balls from 15</h3>
            <div className="workline">C(n,r) = n! / [r!(n-r)!]</div>
            <div className="workline text-xl text-[#e2ac47] font-bold">
              C(15,3) = (15 × 14 × 13) / (3 × 2 × 1)
            </div>
            <div className="workline">= 2730 / 6</div>
            <div className="result-chip">Total = 455 outcomes</div>

            <div className="flex flex-wrap gap-2.5 mt-6 pt-6 border-t border-black/10">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={`r-${i}`} className="ball red shadow-md" style={{ width: '28px', height: '28px' }} />
              ))}
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={`b-${i}`} className="ball blue shadow-md" style={{ width: '28px', height: '28px' }} />
              ))}
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={`g-${i}`} className="ball green shadow-md" style={{ width: '28px', height: '28px' }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 6: STEP 3 FAVORABLE OUTCOMES */}
      <section
        className={`slide absolute inset-0 z-1 flex flex-col justify-center px-6 md:px-20 lg:px-32 py-16 transition-opacity duration-700 ease-out ${
          currentIndex === 6 ? 'opacity-100 pointer-events-auto z-2' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-5xl mx-auto w-full max-h-full overflow-y-auto">
          <div className="eyebrow">Pólya Step 3</div>
          <h2 className="display">
            Favorable <i>Outcomes</i>
          </h2>
          <div className="presenter-tag">
            <span className="ball-dot" /> Dandan, K.
          </div>

          <div className="workpanel mt-8">
            <h3>Choosing 1 of each color</h3>
            <div className="workline text-[#d8573c] font-semibold">Red: C(6,1) = 6</div>
            <div className="workline text-[#3f74ad] font-semibold">Blue: C(5,1) = 5</div>
            <div className="workline text-[#4c9171] font-semibold">Green: C(4,1) = 4</div>
            <div className="h-px bg-black/10 my-4" />
            <div className="workline text-xl font-bold">6 × 5 × 4</div>
            <div className="result-chip">Favorable = 120 outcomes</div>
          </div>
        </div>
      </section>

      {/* SLIDE 7: STEP 3 CALCULATION */}
      <section
        className={`slide absolute inset-0 z-1 flex flex-col justify-center px-6 md:px-20 lg:px-32 py-16 transition-opacity duration-700 ease-out ${
          currentIndex === 7 ? 'opacity-100 pointer-events-auto z-2' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-5xl mx-auto w-full max-h-full overflow-y-auto">
          <div className="eyebrow">Pólya Step 3</div>
          <h2 className="display">
            The <i>Calculation</i>
          </h2>
          <div className="presenter-tag">
            <span className="ball-dot" /> Dandan, K.
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-12 mt-12">
            <ProbabilityRing targetProbability={24 / 91} />

            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md max-w-md w-full">
              <div className="workline text-white/80">P = Favorable / Total</div>
              <div className="workline text-white/80">P = 120 / 455</div>
              <div className="workline text-2xl text-[#e2ac47] font-bold">P = 24 / 91</div>
              <div className="workline text-white/60">≈ 0.2637 or 26.37%</div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 8: STEP 4 SIMULATOR */}
      <section
        className={`slide absolute inset-0 z-1 flex flex-col justify-center px-6 md:px-20 lg:px-32 py-16 transition-opacity duration-700 ease-out ${
          currentIndex === 8 ? 'opacity-100 pointer-events-auto z-2' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-6xl mx-auto w-full max-h-full overflow-y-auto">
          <div className="eyebrow">Pólya Step 4</div>
          <h2 className="display">
            Review & <i>Verify</i>
          </h2>
          <div className="presenter-tag">
            <span className="ball-dot" /> Libanta, B.
          </div>

          <MonteCarloSimulator initialCounts={DEFAULT_COUNTS} />
        </div>
      </section>

      {/* SLIDE 9: SUMMARY */}
      <section
        className={`slide absolute inset-0 z-1 flex flex-col justify-center px-6 md:px-20 lg:px-32 py-16 transition-opacity duration-700 ease-out ${
          currentIndex === 9 ? 'opacity-100 pointer-events-auto z-2' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-4xl mx-auto w-full max-h-full overflow-y-auto text-center">
          <div className="eyebrow justify-center">Conclusion</div>
          <h2 className="display">
            The <i>Final</i> Solution
          </h2>

          <div className="mt-10 p-10 md:p-14 bg-gradient-to-br from-[#e2ac47]/10 to-transparent border border-[#e2ac47]/20 rounded-3xl backdrop-blur-md">
            <div className="font-mono-custom text-xs tracking-[0.3em] text-[#e2ac47] uppercase mb-4">
              PROBABILITY ALL DIFFERENT
            </div>
            <div className="font-display text-7xl md:text-8xl font-bold text-white leading-none">
              24 / 91
            </div>
            <div className="font-mono-custom text-xl text-[#e2ac47] mt-3">≈ 26.37%</div>
            <p className="lead mx-auto mt-6 text-center">
              Using Pólya's strategy, we transformed a word problem into a verifiable mathematical
              truth. About 1 in 4 times, our three-color draw will succeed.
            </p>
          </div>

          <div className="mt-10 font-mono-custom text-xs tracking-wider text-[#a5a195]/60 uppercase">
            PRESENTED BY GROUP 4 · ALBA, W. · TINDAHAN, A. · DANDAN, K. · LIBANTA, B.
          </div>
        </div>
      </section>
    </div>
  );
};
