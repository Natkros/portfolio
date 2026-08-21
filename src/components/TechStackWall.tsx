import React, { useState } from 'react';
import { ArrowUpRight, Cpu, Layers, Sparkles } from 'lucide-react';
import { TECH_WALL } from '../data/portfolioData';
import { TechItem } from '../types';
import { sound } from '../utils/audio';
import { CircularDiagonalItem } from './CircularDiagonalMotion';

interface TechStackWallProps {
  scrollAngle?: number;
}

export const TechStackWall: React.FC<TechStackWallProps> = ({ scrollAngle = 0 }) => {
  const [hoveredTech, setHoveredTech] = useState<TechItem | null>(null);

  const getScaleClass = (scale: TechItem['scale']) => {
    switch (scale) {
      case 'huge':
        return 'text-4xl sm:text-6xl md:text-7xl lg:text-8xl';
      case 'large':
        return 'text-3xl sm:text-5xl md:text-6xl';
      case 'medium':
        return 'text-2xl sm:text-3xl md:text-4xl';
      default:
        return 'text-xl sm:text-2xl md:text-3xl';
    }
  };

  const handleTechHover = (tech: TechItem | null) => {
    if (tech) {
      sound.playClick(950, 0.02);
    }
    setHoveredTech(tech);
  };

  return (
    <section
      id="tech-stack"
      className="relative min-h-screen w-full bg-[#FFFFFF] text-[#050505] py-24 sm:py-32 px-4 sm:px-8 md:px-12 border-b border-black/15 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Section Metadata */}
      <CircularDiagonalItem speed={0.7} curveStrength={0.8}>
        <div className="flex flex-wrap justify-between items-center border-b border-black/10 pb-4 mb-12 gap-4">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#050505] text-white rounded">
              STACK
            </span>
            <span className="font-mono text-xs tracking-[0.25em] uppercase font-semibold text-[#050505]">
              EDITORIAL TYPOGRAPHY WALL
            </span>
          </div>
          <div className="font-mono text-xs tracking-widest text-[#E50914] font-bold">
            SYSTEM_CAPABILITIES
          </div>
        </div>
      </CircularDiagonalItem>

      {/* Header Info scrolling diagonally */}
      <div className="mb-10 max-w-2xl">
        <CircularDiagonalItem speed={1.3} curveStrength={1.4}>
          <h2 className="font-bebas text-5xl sm:text-7xl md:text-8xl leading-none tracking-tight uppercase text-[#050505]">
            ENGINEERED <br />
            <span className="text-[#E50914]">COMPETENCIES.</span>
          </h2>
        </CircularDiagonalItem>
        <CircularDiagonalItem speed={0.9} curveStrength={1.0}>
          <p className="font-mono text-xs text-neutral-600 mt-2">
            Hover across any technology node to illuminate interconnected dependencies, algorithms, and applied frameworks.
          </p>
        </CircularDiagonalItem>
      </div>

      {/* Editorial Typography Cloud / Wall scrolling diagonally */}
      <CircularDiagonalItem speed={1.4} curveStrength={1.5} className="w-full">
        <div className="flex flex-wrap items-baseline justify-start gap-x-6 gap-y-4 sm:gap-x-10 sm:gap-y-6 select-none my-auto py-8 border-y border-black/10">
          {TECH_WALL.map((tech) => {
            const isSelected = hoveredTech?.name === tech.name;
            const isRelated =
              hoveredTech?.related.some((r) => r.toLowerCase().includes(tech.name.toLowerCase())) ||
              tech.related.some((r) => hoveredTech?.name.toLowerCase().includes(r.toLowerCase()));

            return (
              <button
                key={tech.name}
                onMouseEnter={() => handleTechHover(tech)}
                onMouseLeave={() => handleTechHover(null)}
                className={`font-bebas tracking-tighter uppercase transition-all duration-300 cursor-pointer text-left ${getScaleClass(
                  tech.scale
                )} ${
                  isSelected
                    ? 'text-[#E50914] scale-105 underline decoration-4 underline-offset-8'
                    : isRelated
                    ? 'text-[#050505] font-extrabold opacity-100 scale-102'
                    : hoveredTech
                    ? 'text-neutral-300 opacity-20'
                    : 'text-[#050505] hover:text-[#E50914]'
                }`}
              >
                {tech.name}
              </button>
            );
          })}
        </div>
      </CircularDiagonalItem>

      {/* Bottom Inspector Bar for Hovered Node scrolling diagonally */}
      <CircularDiagonalItem speed={1.0} curveStrength={1.1}>
        <div className="mt-8 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-black/5 p-4 rounded-xl border border-black/10">
          {hoveredTech ? (
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full justify-between">
              <div className="flex items-center space-x-3">
                <span className="font-bebas text-3xl text-[#E50914] leading-none">
                  {hoveredTech.name}
                </span>
                <span className="font-mono text-xs text-neutral-800 font-medium">
                  {hoveredTech.description}
                </span>
              </div>
              <div className="flex items-center space-x-2 font-mono text-[10px]">
                <span className="text-neutral-500 uppercase">CONNECTED:</span>
                {hoveredTech.related.map((rel) => (
                  <span
                    key={rel}
                    className="bg-black text-white px-2 py-0.5 rounded font-semibold"
                  >
                    {rel}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="font-mono text-xs text-neutral-500 flex items-center space-x-2">
              <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
              <span>HOVER OVER ANY TECHNOLOGY TO ACTIVATE SYSTEM GRAPH LINKAGES</span>
            </div>
          )}
        </div>
      </CircularDiagonalItem>
    </section>
  );
};
