import React, { useState, useRef } from 'react';
import { ExternalLink, Github, ChevronRight, Layers, ArrowUpRight, CheckCircle2, Film, Sparkles, Zap, Eye, Brain } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectRagDemo } from './ProjectRagDemo';
import { ProjectResumeAnalyzer } from './ProjectResumeAnalyzer';
import { sound } from '../utils/audio';
import { useScrollCamera, useSectionProgress } from '../context/ScrollCameraContext';

interface ProjectCaseStudiesProps {
  scrollAngle?: number;
}

export const ProjectCaseStudies: React.FC<ProjectCaseStudiesProps> = ({ scrollAngle = 0 }) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS[0].id);
  const [selectedArchStage, setSelectedArchStage] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { progress } = useSectionProgress(sectionRef);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  const activeIndex = PROJECTS.findIndex((p) => p.id === selectedProjectId);
  const activeProject = PROJECTS[activeIndex] || PROJECTS[0];

  const handleSelectProject = (id: string) => {
    sound.playPulseSound();
    setSelectedProjectId(id);
    setSelectedArchStage(0);
  };

  const handleMouseMoveCard = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseTilt({ x, y });
  };

  const handleMouseLeaveCard = () => {
    setMouseTilt({ x: 0, y: 0 });
  };

  const renderInteractiveEngine = (id: string) => {
    switch (id) {
      case 'rag-intelligence':
        return <ProjectRagDemo />;
      case 'resume-analyzer':
        return <ProjectResumeAnalyzer />;
      default:
        return activeProject.image ? (
          <figure className="bg-[#0A0A0C] border border-white/10 rounded-2xl p-3 sm:p-4">
            <img src={activeProject.image} alt={`${activeProject.title} screenshot`} loading="lazy" className="w-full h-auto rounded-xl" />
            <figcaption className="font-mono text-[10px] text-gray-500 pt-3">SCREENSHOT FROM THE PROJECT REPOSITORY</figcaption>
          </figure>
        ) : null;
    }
  };

  // Section 11: Project number starts huge (220px) and smoothly shrinks to 80px based on progress
  const numberScale = Math.max(0.65, Math.min(1.8, 1.8 - progress * 1.5));
  const numberFontSize = `${Math.round(180 * numberScale)}px`;

  // Section 12: Split word movement for project title
  const words = activeProject.title.split(' ');
  const word1X = (0.5 - progress) * -60;
  const word2X = (0.5 - progress) * 60;
  const word3Y = (0.5 - progress) * 40;

  return (
    <section
      ref={sectionRef}
      id="work-case-studies"
      className="relative min-h-screen w-full bg-[#050505] text-white py-24 sm:py-32 px-4 sm:px-8 md:px-12 border-b border-white/10 overflow-hidden"
    >
      {/* Ambient Red Spotlight */}
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-[#E50914]/10 rounded-full blur-[200px] pointer-events-none" />

      {/* Top Section Metadata */}
      <div className="flex flex-wrap justify-between items-center border-b border-white/10 pb-4 mb-12 sm:mb-16 gap-4 relative z-20">
        <div className="flex items-center space-x-3">
          <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#E50914] text-white rounded">
            ACT III
          </span>
          <span className="font-mono text-xs tracking-[0.25em] uppercase font-semibold text-gray-400">
            CINEMATIC CASE STUDIES // 5 SELECTED SYSTEMS
          </span>
        </div>
        <div className="font-mono text-xs tracking-widest text-[#E50914]">
          5_ARCHITECTURES
        </div>
      </div>

      {/* 
        SECTION 08 & 09: 3D CARD STACK COMPOSITION WITH PARALLAX ENTRY
        Projects enter from staggered directions (Left, Right, Below, Diagonal) and peel forward as user scrolls!
      */}
      <div className="relative mb-16 perspective-2000 preserve-3d">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {PROJECTS.map((proj, idx) => {
            const isActive = proj.id === selectedProjectId;
            const diff = idx - activeIndex;

            // Staggered directional entry offsets
            const entryX = idx === 0 ? -20 : idx === 1 ? 20 : idx === 2 ? 0 : -15;
            const entryY = idx === 2 ? 25 : 0;
            const cardZ = isActive ? 40 : -Math.abs(diff) * 30;
            const cardRotY = mouseTilt.x * (isActive ? -5 : 0);
            const cardRotX = mouseTilt.y * (isActive ? 5 : 0);

            return (
              <div
                key={proj.id}
                onClick={() => handleSelectProject(proj.id)}
                onMouseMove={handleMouseMoveCard}
                onMouseLeave={handleMouseLeaveCard}
                data-cursor="project"
                data-cursor-label={`SYSTEM 0${idx + 1}`}
                className={`p-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer relative overflow-hidden group select-none ${isActive
                    ? 'bg-[#E50914]/20 border-[#E50914] shadow-[0_0_35px_rgba(229,9,20,0.5)] z-20'
                    : 'bg-[#0A0A0C] border-white/10 hover:border-white/30 hover:bg-white/5 opacity-70 hover:opacity-100 z-10'
                  }`}
                style={{
                  transform: `translate3d(${entryX}px, ${entryY}px, ${cardZ}px) rotateX(${cardRotX}deg) rotateY(${cardRotY}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* 3D Depth Highlight Line */}
                <div className="flex justify-between items-start mb-3">
                  <span
                    className={`font-bebas text-4xl leading-none transition-colors ${isActive ? 'text-[#E50914]' : 'text-gray-600 group-hover:text-gray-400'
                      }`}
                  >
                    {proj.number}
                  </span>
                  {isActive ? (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E50914] animate-ping" />
                  ) : (
                    <span className="font-mono text-[9px] text-gray-500">STAGE_0{idx + 1}</span>
                  )}
                </div>

                <h4 className="font-syne font-bold text-sm text-white line-clamp-1 group-hover:text-[#E50914] transition-colors">
                  {proj.title}
                </h4>
                <span className="font-mono text-[9px] text-gray-400 uppercase block mt-1">
                  {proj.category[0]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 
        SECTION 11, 12, 13 & 14: ACTIVE PROJECT EDITORIAL DEEP-DIVE
        Project Number shrinking from 200px+, Words moving independently, Image scaling with text behind
      */}
      <div className="space-y-12 relative z-10">

        {/* Layered Header with Independent Words & Massive Dynamic Number */}
        <div className="relative border-b border-white/10 pb-8 overflow-hidden">

          {/* Background Enormous Project Number (Section 11) */}
          <div
            className="absolute right-0 bottom-0 font-bebas text-white/5 pointer-events-none select-none leading-none will-change-transform transition-all duration-300"
            style={{
              fontSize: numberFontSize,
              transform: `translate3d(${progress * 50}px, 0, 0)`,
            }}
          >
            {activeProject.number}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end relative z-10">
            <div className="lg:col-span-8">
              {/* Title with Independent Word Physics (Section 12) */}
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-bebas text-5xl sm:text-7xl text-[#E50914] leading-none text-glow-red">
                  {activeProject.number} //
                </span>

                {words.map((word, wIdx) => {
                  const shiftX = wIdx === 0 ? word1X : wIdx === 1 ? word2X : 0;
                  const shiftY = wIdx >= 2 ? word3Y : 0;
                  return (
                    <span
                      key={wIdx}
                      className="font-bebas text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-none inline-block will-change-transform transition-transform duration-200"
                      style={{
                        transform: `translate3d(${shiftX}px, ${shiftY}px, 0)`,
                      }}
                    >
                      {word}
                    </span>
                  );
                })}
              </div>

              <p className="font-mono text-xs sm:text-sm text-gray-400 mt-2">
                {activeProject.subtitle}
              </p>

              {/* Category & Tech Badges */}
              <div className="flex flex-wrap gap-2 mt-5">
                {activeProject.category.map((cat) => (
                  <span
                    key={cat}
                    className="font-mono text-[10px] bg-[#E50914]/20 text-[#E50914] border border-[#E50914]/40 px-3 py-1 rounded-full font-semibold"
                  >
                    {cat}
                  </span>
                ))}
                {activeProject.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] bg-white/5 text-gray-300 border border-white/10 px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Overview & GitHub Link */}
            <div className="lg:col-span-4 flex flex-col justify-end space-y-4">
              <p className="font-sans text-xs sm:text-sm text-gray-300 leading-relaxed">
                {activeProject.overview}
              </p>
              <div className="flex items-center space-x-4 pt-2">
                {activeProject.demoUrl && (
                  <a href={activeProject.demoUrl} target="_blank" rel="noreferrer" data-cursor="button" className="flex items-center space-x-2 font-mono text-xs text-[#E50914] hover:text-white transition-colors">
                    <ExternalLink className="w-4 h-4" />
                    <span>LIVE DEMO</span>
                  </a>
                )}
                {activeProject.githubUrl ? (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="button"
                  className="flex items-center space-x-2 font-mono text-xs text-white hover:text-[#E50914] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>VIEW REPOSITORY SOURCE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                ) : (
                  <span className="font-mono text-xs text-gray-500">SOURCE NOT PUBLISHED</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Interactive Simulator / Simulator Viewport */}
        <div className="w-full relative z-10">
          {renderInteractiveEngine(activeProject.id)}
        </div>

        {/* Architecture & Measurable Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 relative z-10">
          {/* Architecture Pipeline Stages (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-[#0A0A0C] border border-white/10 p-6 rounded-2xl">
              <div className="flex items-center justify-between font-mono text-xs text-gray-400 mb-4 pb-2 border-b border-white/10">
                <div className="flex items-center space-x-2">
                  <Layers className="w-4 h-4 text-[#E50914]" />
                  <span className="text-white font-bold">SYSTEM ARCHITECTURE PIPELINE</span>
                </div>
                <span className="text-[#E50914] text-[10px]">STAGE 0{selectedArchStage + 1} / 0{activeProject.architecture.length}</span>
              </div>
              <div className="space-y-2.5">
                {activeProject.architecture.map((stage, idx) => {
                  const isStageActive = selectedArchStage === idx;
                  return (
                    <button
                      key={stage}
                      onClick={() => {
                        sound.playClick(900 + idx * 50, 0.02);
                        setSelectedArchStage(idx);
                      }}
                      data-cursor="button"
                      className={`w-full flex items-center justify-between p-3 rounded-xl font-mono text-xs transition-all text-left cursor-pointer ${isStageActive
                          ? 'bg-[#E50914] text-white font-bold shadow-[0_0_20px_rgba(229,9,20,0.4)] border border-[#FF2E36]'
                          : 'bg-black/60 border border-white/5 text-gray-300 hover:border-white/30 hover:text-white'
                        }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className={`font-bold ${isStageActive ? 'text-black bg-white px-1.5 py-0.5 rounded text-[10px]' : 'text-[#E50914]'}`}>
                          0{idx + 1}
                        </span>
                        <ChevronRight className={`w-3.5 h-3.5 ${isStageActive ? 'text-white' : 'text-gray-600'}`} />
                        <span>{stage}</span>
                      </div>
                      <span className={`text-[10px] uppercase font-bold tracking-wider ${isStageActive ? 'text-white/90' : 'text-gray-500'}`}>
                        {isStageActive ? 'ACTIVE STEP' : 'INSPECT'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Verifiable Engineering Metrics (5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-[#0A0A0C] border border-white/10 p-6 rounded-2xl flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center space-x-2 font-mono text-xs text-gray-400 mb-4 pb-2 border-b border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span className="text-white font-bold">ENGINEERING HIGHLIGHTS</span>
                </div>
                <div className="space-y-3">
                  {activeProject.results.map((res, i) => (
                    <div key={i} className="flex items-start space-x-2.5 text-xs text-gray-300 font-sans">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] shrink-0 mt-1.5" />
                      <span>{res}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 font-mono text-[10px] text-gray-500 flex justify-between">
                <span>DETAILS FROM THE REPOSITORY</span>
                <span className="text-[#E50914]">CS_AI_STANDARDS</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
