import React, { useRef } from 'react';
import { useScrollCamera, useSectionProgress } from '../context/ScrollCameraContext';
import { Cpu, Sparkles, Terminal, ArrowUp, Zap, ShieldCheck } from 'lucide-react';
import { sound } from '../utils/audio';
import kritarthPhoto from '../assets/images/kritarth_photo.webp';

export const FinalFrame: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress } = useSectionProgress(containerRef);

  // Section 26: Name starts small, gradually expands to fill screen with portrait in center
  // As progress goes from 0.1 to 0.7:
  const expandProgress = Math.max(0, Math.min(1, (progress - 0.1) / 0.6));
  const nameScale = 0.5 + expandProgress * 0.9;
  const portraitScale = 0.6 + expandProgress * 0.6;
  const upwardShift = (progress - 0.7) * -120; // slowly moves upward near the end
  const fadeToBlack = Math.max(0, Math.min(1, (progress - 0.75) / 0.2));

  const scrollToTop = () => {
    sound.playClick(1100, 0.05);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-[130vh] w-full bg-[#050505] text-white flex flex-col justify-center items-center overflow-hidden select-none border-t border-white/10"
    >
      {/* Sticky Cinematic Stage */}
      <div className="sticky top-0 w-full h-screen flex flex-col items-center justify-center overflow-hidden perspective-2000 preserve-3d px-4">
        
        {/* Main Composition: KRITARTH [PORTRAIT] SAXENA */}
        <div
          className="relative flex flex-col items-center justify-center text-center will-change-transform transition-transform duration-200 ease-out z-10"
          style={{
            transform: `translate3d(0, ${Math.max(-100, upwardShift)}px, 0)`,
          }}
        >
          {/* Top Word: KRITARTH */}
          <div
            className="font-bebas text-[14vw] sm:text-[15vw] md:text-[16vw] leading-[0.78] tracking-tighter uppercase text-white drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)] will-change-transform transition-all duration-300"
            style={{
              transform: `scale(${nameScale})`,
            }}
          >
            KRITARTH
          </div>

          {/* Center Holographic Portrait / Avatar */}
          <div
            className="relative -my-4 sm:-my-6 z-20 will-change-transform transition-all duration-300"
            style={{
              transform: `scale(${portraitScale})`,
            }}
          >
            <div className="w-32 sm:w-44 h-32 sm:h-44 rounded-full bg-[#08080A] border-2 border-[#E50914] p-1.5 shadow-[0_0_50px_rgba(229,9,20,0.7)] backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#E50914]/30 to-transparent h-10 animate-scanline pointer-events-none z-10" />
              
              <div className="w-full h-full rounded-full overflow-hidden relative">
                <img
                  src={kritarthPhoto}
                  alt="Kritarth Saxena"
                  className="w-full h-full object-cover object-top filter contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
              </div>

              {/* Holographic Spinning Ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-[#E50914]/60 animate-spin-slow pointer-events-none" />
              
              {/* Telemetry Tag */}
              <div className="absolute bottom-1 inset-x-0 text-center pointer-events-none z-10">
                <span className="font-mono text-[7px] sm:text-[8px] bg-[#E50914] text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider shadow">
                  ENGINEER // 2026
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Word: SAXENA */}
          <div
            className="font-bebas text-[14vw] sm:text-[15vw] md:text-[16vw] leading-[0.78] tracking-tighter uppercase text-[#E50914] text-glow-red drop-shadow-[0_20px_50px_rgba(0,0,0,0.9)] will-change-transform transition-all duration-300"
            style={{
              transform: `scale(${nameScale})`,
            }}
          >
            SAXENA
          </div>

          {/* Role Sub-Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-5 py-2 rounded-full mt-4 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#E50914] animate-ping" />
            <span className="font-mono text-xs uppercase tracking-[0.35em] text-white font-bold">
              AI / ML ENGINEER • HIGH-THROUGHPUT DETERMINISTIC SYSTEMS
            </span>
          </div>

          {/* Replay / Return to Beginning Button */}
          <button
            onClick={scrollToTop}
            data-cursor="button"
            className="mt-8 flex items-center space-x-2 bg-white/10 hover:bg-[#E50914] text-white font-mono text-xs px-6 py-3 rounded-full border border-white/20 transition-all cursor-pointer shadow-lg hover:scale-105"
          >
            <ArrowUp className="w-4 h-4" />
            <span>RETURN TO THE PROLOGUE</span>
          </button>
        </div>

        {/* Final Fade to Black Overlay & Closing Logline */}
        <div
          className="absolute inset-0 bg-[#050505] pointer-events-none flex flex-col items-center justify-center p-8 z-30 transition-opacity duration-300"
          style={{ opacity: fadeToBlack }}
        >
          <div className="text-center space-y-4 max-w-xl">
            <div className="w-3 h-3 rounded-full bg-[#E50914] mx-auto animate-pulse" />
            <h3 className="font-bebas text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-none uppercase">
              BUILDING INTELLIGENCE. <br />
              <span className="text-[#E50914]">ONE SYSTEM AT A TIME.</span>
            </h3>
            <p className="font-mono text-xs text-gray-500 tracking-widest uppercase">
              KRITARTH SAXENA • 2026 ARCHITECTURES
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
