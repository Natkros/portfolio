import React, { useState } from 'react';
import { Sparkles, Calendar, CheckCircle2, ChevronRight, ArrowRight, Film } from 'lucide-react';
import { TIMELINE_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { CircularDiagonalItem } from './CircularDiagonalMotion';

interface JourneyTimelineProps {
  scrollAngle?: number;
}

export const JourneyTimeline: React.FC<JourneyTimelineProps> = ({ scrollAngle = 0 }) => {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const handleSelect = (idx: number) => {
    sound.playClick(800 + idx * 30, 0.03);
    setActiveIdx(idx);
  };

  return (
    <section
      id="journey-timeline"
      className="relative min-h-screen w-full bg-[#050505] text-white py-24 sm:py-32 px-4 sm:px-8 md:px-12 border-b border-white/10 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Section Metadata */}
      <CircularDiagonalItem speed={0.7} curveStrength={0.8}>
        <div className="flex flex-wrap justify-between items-center border-b border-white/10 pb-4 mb-16 gap-4">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#E50914] text-white rounded">
              THE CHRONICLE
            </span>
            <span className="font-mono text-xs tracking-[0.25em] uppercase font-semibold text-gray-400">
              SYSTEMS EVOLUTION TIMELINE
            </span>
          </div>
          <div className="font-mono text-xs tracking-widest text-[#E50914]">
            CS_ENGINEER_PROGRESSION
          </div>
        </div>
      </CircularDiagonalItem>

      {/* Main Title scrolling diagonally */}
      <div className="mb-12">
        <CircularDiagonalItem speed={1.3} curveStrength={1.4}>
          <h2 className="font-bebas text-6xl sm:text-8xl md:text-9xl leading-none tracking-tighter uppercase">
            THE PATH TO <br />
            <span className="text-[#E50914] text-glow-red">INTELLIGENCE.</span>
          </h2>
        </CircularDiagonalItem>
      </div>

      {/* Interactive Horizontal Timeline Navigator scrolling diagonally */}
      <div className="space-y-8 my-auto">
        <CircularDiagonalItem speed={1.4} curveStrength={1.5}>
          <div className="flex items-center space-x-3 overflow-x-auto pb-4 scrollbar-thin">
            {TIMELINE_DATA.map((milestone, i) => {
              const isActive = activeIdx === i;
              return (
                <React.Fragment key={milestone.era}>
                  <button
                    onClick={() => handleSelect(i)}
                    className={`shrink-0 p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#E50914] border-[#FF2E36] text-white shadow-[0_0_25px_rgba(229,9,20,0.35)] scale-105'
                        : 'bg-[#0A0A0C] border-white/10 text-gray-400 hover:text-white hover:border-white/30'
                    }`}
                  >
                    <div className="font-mono text-[9px] uppercase tracking-wider opacity-80">
                      MILESTONE 0{i + 1}
                    </div>
                    <div className="font-syne font-bold text-xs sm:text-sm whitespace-nowrap mt-1">
                      {milestone.era}
                    </div>
                  </button>
                  {i < TIMELINE_DATA.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-gray-600 shrink-0" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </CircularDiagonalItem>

        {/* Active Milestone Card scrolling diagonally */}
        <CircularDiagonalItem speed={1.1} curveStrength={1.2}>
          <div className="bg-[#0A0A0C] border border-[#E50914]/40 rounded-2xl p-6 sm:p-10 shadow-2xl">
            <div className="flex flex-wrap justify-between items-start border-b border-white/10 pb-4 mb-6 gap-4">
              <div>
                <span className="font-mono text-xs text-[#E50914] font-bold block mb-1">
                  {TIMELINE_DATA[activeIdx].era}
                </span>
                <h3 className="font-syne font-extrabold text-2xl sm:text-3xl text-white">
                  {TIMELINE_DATA[activeIdx].title}
                </h3>
                <p className="font-mono text-xs text-gray-400 mt-1">
                  {TIMELINE_DATA[activeIdx].subtitle}
                </p>
              </div>
              <span className="font-bebas text-5xl text-gray-700 leading-none">
                0{activeIdx + 1}
              </span>
            </div>

            <p className="font-sans text-sm sm:text-base text-gray-200 leading-relaxed mb-6 max-w-3xl">
              {TIMELINE_DATA[activeIdx].description}
            </p>

            <div>
              <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest block mb-2">
                KEY CAPABILITIES MASTERED
              </span>
              <div className="flex flex-wrap gap-2">
                {TIMELINE_DATA[activeIdx].skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-md text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </CircularDiagonalItem>
      </div>

      {/* Bottom Timeline Footer */}
      <div className="mt-16 pt-4 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center font-mono text-xs text-gray-400 gap-2">
        <span>CONTINUOUS SYSTEM REFINEMENT</span>
        <span className="text-[#E50914]">ENGINEERING IS AN ASYMPTOTIC PURSUIT</span>
      </div>
    </section>
  );
};
