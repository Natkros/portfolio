import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, Terminal } from 'lucide-react';
import { sound } from '../utils/audio';
import { CircularDiagonalItem } from './CircularDiagonalMotion';

interface PhilosophySectionProps {
  scrollAngle?: number;
}

export const PhilosophySection: React.FC<PhilosophySectionProps> = ({ scrollAngle = 0 }) => {
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);

  const stages = [
    {
      word: 'UNDERSTAND',
      desc: 'Formulate the mathematical and physical bounds of the core engineering problem before writing code.',
    },
    {
      word: 'DATA',
      desc: 'Curate, balance, and structurally validate training distributions to prevent out-of-domain failures.',
    },
    {
      word: 'EXPERIMENT',
      desc: 'Rapidly test hypotheses with reproducible loss benchmarks and empirical sensitivity analysis.',
    },
    {
      word: 'BUILD',
      desc: 'Craft clean, performant, and type-safe systems that encapsulate models with deterministic safety guardrails.',
    },
    {
      word: 'EVALUATE',
      desc: 'Subject models to adversarial edge-case suites, latency stress tests, and real-world boundary simulations.',
    },
    {
      word: 'DEPLOY',
      desc: 'Package into immutable, auto-scaling container microservices with health checks and zero-downtime rollouts.',
    },
    {
      word: 'ITERATE',
      desc: 'Monitor telemetry and data drift in production to drive continuous closed-loop model improvement.',
    },
  ];

  const handleStageClick = (idx: number) => {
    sound.playClick(900 + idx * 40, 0.03);
    setActiveStageIdx(idx);
  };

  return (
    <section
      id="philosophy-section"
      className="relative min-h-screen w-full bg-[#FFFFFF] text-[#050505] py-24 sm:py-32 px-4 sm:px-8 md:px-12 border-b border-black/15 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Section Metadata */}
      <CircularDiagonalItem speed={0.7} curveStrength={0.8}>
        <div className="flex flex-wrap justify-between items-center border-b border-black/10 pb-4 mb-16 gap-4">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#050505] text-white rounded">
              ACT V
            </span>
            <span className="font-mono text-xs tracking-[0.25em] uppercase font-semibold text-[#050505]">
              ENGINEERING PHILOSOPHY
            </span>
          </div>
          <div className="font-mono text-xs tracking-widest text-[#E50914] font-bold">
            RIGOROUS_METHODOLOGY
          </div>
        </div>
      </CircularDiagonalItem>

      {/* Massive Editorial Headline scrolling diagonally */}
      <div className="mb-16 max-w-5xl">
        <CircularDiagonalItem speed={1.3} curveStrength={1.4}>
          <h2 className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.88] tracking-tight uppercase text-[#050505]">
            A MODEL IS <br />
            <span className="text-[#E50914] underline decoration-4 underline-offset-8">ONLY AS GOOD</span> <br />
            AS THE SYSTEM AROUND IT.
          </h2>
        </CircularDiagonalItem>
      </div>

      {/* Sequential Reveal Pathway scrolling diagonally */}
      <div className="space-y-4 my-auto">
        <CircularDiagonalItem speed={0.9} curveStrength={1.0}>
          <div className="font-mono text-xs text-neutral-500 uppercase tracking-widest mb-2 flex items-center space-x-2">
            <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
            <span>SEQUENTIAL PRINCIPLES OF EXECUTION (CLICK TO STEP THROUGH):</span>
          </div>
        </CircularDiagonalItem>

        <CircularDiagonalItem speed={1.4} curveStrength={1.4}>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {stages.map((stg, i) => {
              const isActive = activeStageIdx === i;
              return (
                <button
                  key={stg.word}
                  onClick={() => handleStageClick(i)}
                  className={`p-3 sm:p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#050505] border-[#E50914] text-white shadow-xl scale-105'
                      : 'bg-black/5 border-black/10 text-neutral-700 hover:bg-black/10'
                  }`}
                >
                  <span className={`font-mono text-[9px] block ${isActive ? 'text-[#E50914]' : 'text-neutral-500'}`}>
                    STEP 0{i + 1}
                  </span>
                  <span className="font-bebas text-xl sm:text-2xl tracking-tight block mt-0.5">
                    {stg.word}
                  </span>
                </button>
              );
            })}
          </div>
        </CircularDiagonalItem>

        {/* Dynamic Detail Card scrolling diagonally */}
        <CircularDiagonalItem speed={1.1} curveStrength={1.2}>
          <div className="bg-[#050505] text-white p-6 sm:p-8 rounded-2xl border border-black/20 mt-6 shadow-2xl">
            <div className="flex items-center space-x-3 text-[#E50914] font-mono text-xs font-bold mb-2">
              <span>PRINCIPLE 0{activeStageIdx + 1} // {stages[activeStageIdx].word}</span>
            </div>
            <p className="font-sans text-base sm:text-lg text-gray-200 leading-relaxed max-w-3xl">
              {stages[activeStageIdx].desc}
            </p>
          </div>
        </CircularDiagonalItem>
      </div>

      {/* Bottom Footer Metadata */}
      <div className="mt-16 pt-4 border-t border-black/10 flex flex-col sm:flex-row justify-between items-center font-mono text-xs text-neutral-500 gap-2">
        <span>KRITARTH SAXENA • AI PRINCIPLES</span>
        <span className="text-[#E50914]">DETERMINISTIC SYSTEMS OVER RANDOM HEURISTICS</span>
      </div>
    </section>
  );
};
