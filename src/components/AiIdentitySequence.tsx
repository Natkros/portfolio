import React, { useState } from 'react';
import { Eye, Database, Brain, Cpu, Zap, ArrowRight, CheckCircle2, Terminal } from 'lucide-react';
import { IDENTITY_TRANSFORMATION } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { CircularDiagonalItem } from './CircularDiagonalMotion';

interface AiIdentitySequenceProps {
  scrollAngle?: number;
}

export const AiIdentitySequence: React.FC<AiIdentitySequenceProps> = ({ scrollAngle = 0 }) => {
  const [activeStageId, setActiveStageId] = useState<string>(IDENTITY_TRANSFORMATION[0].id);

  const activeStage =
    IDENTITY_TRANSFORMATION.find((item) => item.id === activeStageId) ||
    IDENTITY_TRANSFORMATION[0];

  const handleStageClick = (id: string) => {
    sound.playClick(850, 0.03);
    setActiveStageId(id);
  };

  const getStageIcon = (id: string) => {
    switch (id) {
      case 'data':
        return <Database className="w-5 h-5 text-[#E50914]" />;
      case 'vision':
        return <Eye className="w-5 h-5 text-[#E50914]" />;
      case 'nlp':
        return <Brain className="w-5 h-5 text-[#E50914]" />;
      case 'rag':
        return <Zap className="w-5 h-5 text-[#E50914]" />;
      case 'autonomous':
        return <Cpu className="w-5 h-5 text-[#E50914]" />;
      default:
        return <Database className="w-5 h-5 text-[#E50914]" />;
    }
  };

  return (
    <section
      id="ai-identity"
      className="relative min-h-screen w-full bg-[#FFFFFF] text-[#050505] py-24 sm:py-32 px-4 sm:px-8 md:px-12 border-b border-black/15 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Section Metadata */}
      <CircularDiagonalItem speed={0.7} curveStrength={0.8}>
        <div className="flex flex-wrap justify-between items-center border-b border-black/10 pb-4 mb-16 gap-4">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#050505] text-white rounded">
              ACT II
            </span>
            <span className="font-mono text-xs tracking-[0.25em] uppercase font-semibold text-[#050505]">
              THE TRANSFORMATION MATRIX
            </span>
          </div>
          <div className="font-mono text-xs tracking-widest text-[#E50914] font-bold">
            5_DIMENSIONAL_PIPELINE
          </div>
        </div>
      </CircularDiagonalItem>

      {/* Massive Editorial Headline scrolling diagonally */}
      <div className="mb-16 max-w-4xl">
        <CircularDiagonalItem speed={1.2} curveStrength={1.3}>
          <h2 className="font-bebas text-6xl sm:text-8xl md:text-9xl leading-[0.85] tracking-tighter uppercase text-[#050505]">
            FROM RAW BYTES <br />
            <span className="text-[#E50914]">TO PERCEPTION.</span>
          </h2>
        </CircularDiagonalItem>
        <CircularDiagonalItem speed={0.9} curveStrength={1.0}>
          <p className="font-mono text-xs sm:text-sm text-neutral-600 max-w-xl mt-4">
            Intelligence is an active sequence of transformations. Click through each stage of my architectural workflow.
          </p>
        </CircularDiagonalItem>
      </div>

      {/* Interactive Horizontal Transformation Matrix */}
      <div className="space-y-8 my-auto">
        <CircularDiagonalItem speed={1.3} curveStrength={1.4}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {IDENTITY_TRANSFORMATION.map((stage) => {
              const isActive = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  onClick={() => handleStageClick(stage.id)}
                  className={`p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#050505] border-[#E50914] text-white shadow-xl scale-105'
                      : 'bg-black/5 border-black/10 text-neutral-700 hover:bg-black/10'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <span
                      className={`font-bebas text-2xl leading-none ${
                        isActive ? 'text-[#E50914]' : 'text-neutral-500'
                      }`}
                    >
                      {stage.number}
                    </span>
                    {getStageIcon(stage.id)}
                  </div>
                  <h4 className="font-syne font-bold text-xs sm:text-sm whitespace-nowrap">
                    {stage.title}
                  </h4>
                </button>
              );
            })}
          </div>
        </CircularDiagonalItem>

        {/* Dynamic Detail Inspector Card scrolling diagonally */}
        <CircularDiagonalItem speed={1.1} curveStrength={1.2}>
          <div className="bg-[#050505] text-white p-6 sm:p-10 rounded-2xl border border-black/20 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Stage Overview */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="font-bebas text-4xl sm:text-5xl text-[#E50914] leading-none">
                    {activeStage.number}
                  </span>
                  <div>
                    <h3 className="font-syne font-bold text-xl sm:text-2xl text-white">
                      {activeStage.title}
                    </h3>
                    <span className="font-mono text-xs text-gray-400">
                      {activeStage.subtitle}
                    </span>
                  </div>
                </div>
                <p className="font-sans text-sm sm:text-base text-gray-300 leading-relaxed">
                  {activeStage.description}
                </p>
              </div>

              {/* Right Stage Key Concepts */}
              <div className="lg:col-span-5 bg-white/5 border border-white/10 p-5 rounded-xl space-y-3">
                <span className="font-mono text-xs text-[#E50914] uppercase tracking-wider block font-bold">
                  APPLIED FRAMEWORKS & CONCEPTS
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeStage.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="font-mono text-xs bg-black/60 border border-white/15 px-3 py-1 rounded-md text-white"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </CircularDiagonalItem>
      </div>

      {/* Bottom Footer Metadata */}
      <div className="mt-16 pt-4 border-t border-black/10 flex flex-col sm:flex-row justify-between items-center font-mono text-xs text-neutral-500 gap-2">
        <span>KRITARTH SAXENA • TRANSFORMATIONS</span>
        <span className="text-[#E50914]">CONTINUOUS PIPELINE SYNTHESIS</span>
      </div>
    </section>
  );
};
