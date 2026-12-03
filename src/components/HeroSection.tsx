import React, { useEffect, useRef, useState } from 'react';
import { animateWhileVisible } from '../utils/animate';
import { Sparkles, ArrowDown, Play, Film, Cpu, Zap, Activity, Orbit, ShieldCheck } from 'lucide-react';
import { sound } from '../utils/audio';
import { subscribeScroll } from '../context/ScrollCameraContext';
import kritarthPhoto from '../assets/images/kritarth_photo.webp';

interface HeroSectionProps {
  scrollAngle?: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ scrollAngle = 0 }) => {
  const [scroll, setScroll] = useState({ y: 0, h: 800 });
  useEffect(
    () =>
      subscribeScroll((s) => {
        // Past the first screen and a half the hero stops changing.
        const y = Math.round(Math.min(s.smoothScrollY, s.windowHeight * 1.5));
        setScroll((old) => (old.y === y && old.h === s.windowHeight ? old : { y, h: s.windowHeight }));
      }),
    []
  );
  const [loadStage, setLoadStage] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  // 1. Clean staged entrance on load
  useEffect(() => {
    const t1 = setTimeout(() => setLoadStage(1), 100); // background & metadata
    const t2 = setTimeout(() => setLoadStage(2), 250); // KRITARTH
    const t3 = setTimeout(() => setLoadStage(3), 450); // IMAGE & SAXENA
    const t4 = setTimeout(() => setLoadStage(4), 700); // fully ready

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  // 2. Interactive AI Canvas (3D Neural Orbital Core)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || 680;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      time += 0.02;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2 + mouseRef.current.x * 20;
      const cy = canvas.height / 2 + mouseRef.current.y * 12;

      // Draw Depth Orbital Lattice Rings
      for (let r = 1; r <= 3; r++) {
        const radius = 110 * r + Math.sin(time * 1.2 + r) * 10;
        const angle = time * (r % 2 === 0 ? 0.6 : -0.6);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.scale(1, 0.45);

        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.strokeStyle = r === 2 ? 'rgba(229, 9, 20, 0.45)' : 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = r === 2 ? 2 : 1;
        ctx.setLineDash(r === 1 ? [6, 12] : [4, 6]);
        ctx.stroke();

        // Satellites
        for (let s = 0; s < 3; s++) {
          const satA = angle + (s * Math.PI * 2) / 3;
          const sx = Math.cos(satA) * radius;
          const sy = Math.sin(satA) * radius;
          ctx.beginPath();
          ctx.arc(sx, sy, 3, 0, Math.PI * 2);
          ctx.fillStyle = '#E50914';
          ctx.shadowColor = '#E50914';
          ctx.shadowBlur = 10;
          ctx.fill();
        }
        ctx.restore();
      }

    };

    const stop = animateWhileVisible(canvas, draw);
    return () => {
      window.removeEventListener('resize', resize);
      stop();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseRef.current = { x, y };
  };

  const scrollToWork = () => {
    sound.playPulseSound();
    const el = document.getElementById('work-case-studies');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  // Clean scroll calculations:
  const heroProgress = Math.min(1.5, Math.max(0, scroll.y / (scroll.h || 800)));

  // Subtle, smooth natural drift on scroll:
  const kritarthX = -heroProgress * 40;
  const portraitX = -heroProgress * 25;
  const saxenaX = -heroProgress * 15;

  const bgY = scroll.y * 0.15;

  return (
    <section
      id="hero-section"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full bg-[#050505] text-white flex flex-col justify-between pt-24 pb-16 px-4 sm:px-8 md:px-12 overflow-hidden select-none border-b border-white/10"
    >
      {/* 01. BACKGROUND LAYER (Subtle parallax) */}
      <div
        className="absolute inset-0 pointer-events-none will-change-transform"
        style={{ transform: `translate3d(0, ${bgY}px, 0)` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] bg-[#E50914]/15 rounded-full blur-[200px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,9,20,0.06)_1px,transparent_1px)] [background-size:32px_32px] opacity-40" />
      </div>

      {/* Top Editorial Metadata */}
      <div
        className={`flex flex-wrap justify-between items-center border-b border-white/10 pb-4 text-xs font-mono text-gray-400 gap-4 relative z-30 transition-all duration-700 ${loadStage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
          }`}
      >
        <div className="flex items-center space-x-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E50914] animate-ping" />
          <span className="text-white font-bold tracking-widest uppercase">
            SYSTEM INITIALIZATION // KRITARTH SAXENA
          </span>
        </div>
        <div className="text-[#E50914] tracking-widest font-semibold">
          AI / ML ENGINEER • COMPUTER SCIENCE
        </div>
        <div className="text-gray-500 hidden sm:block">PORTFOLIO // 2026</div>
      </div>

      {/* 
        02. STEPPED CASCADE COMPOSITION:
        Layout:
           KRITARTH
                             IMAGE (Holographic Cyber Portrait)
                                               SAXENA
      */}
      <div className="relative my-auto flex flex-col justify-center py-6 sm:py-10 z-10 w-full max-w-7xl mx-auto">

        {/* Genre Pill Tag */}
        <div
          className={`inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-6 backdrop-blur-md self-center transition-all duration-700 ${loadStage >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#E50914]" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gray-200">
            INTELLIGENT SYSTEMS • COMPUTER VISION • NLP • RAG
          </span>
        </div>

        {/* Stepped Stage Frame: KRITARTH -> IMAGE -> SAXENA */}
        <div className="relative w-full min-h-[460px] sm:min-h-[520px] flex flex-col justify-between">

          {/* Background Canvas Orbit */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-80" />

          {/* STEP 1 (TOP-LEFT): KRITARTH */}
          <div
            className="self-start pl-2 sm:pl-6 md:pl-10 z-10 transition-transform duration-100 ease-out"
            style={{
              transform: `translate3d(${kritarthX}px, 0, 0)`,
            }}
          >
            <h1 className="font-bebas text-[14vw] sm:text-[13vw] md:text-[11vw] tracking-tighter leading-[0.8] uppercase text-white drop-shadow-[0_20px_40px_rgba(0,0,0,0.95)] whitespace-nowrap">
              KRITARTH
            </h1>
          </div>

          {/* STEP 2 (MIDDLE / CENTER-STEPPED): IMAGE (PORTRAIT CARD) */}
          <div
            className="self-center sm:translate-x-8 md:translate-x-16 my-2 sm:my-0 z-20 transition-transform duration-100 ease-out"
            style={{
              transform: `translate3d(${portraitX}px, 0, 0)`,
            }}
            data-cursor="explore"
            data-cursor-label="IDENTITY →"
          >
            {/* Cybernetic Editorial Portrait Card (High-Contrast Red & Black Core) */}
            <div className="relative w-64 sm:w-72 md:w-80 rounded-2xl bg-[#08080A]/95 border-2 border-[#E50914] p-3.5 shadow-[0_0_50px_rgba(229,9,20,0.5)] backdrop-blur-xl overflow-hidden group hover:scale-[1.03] transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#E50914]/20 to-transparent h-20 w-full animate-scanline pointer-events-none z-20" />

              {/* Top Card Telemetry Header */}
              <div className="flex justify-between items-center font-mono text-[9px] text-gray-400 border-b border-white/10 pb-2 mb-2.5 relative z-10">
                <div className="flex items-center space-x-1.5 text-[#E50914]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E50914] animate-ping" />
                  <span className="font-bold">SUBJECT // KRITARTH</span>
                </div>
                <div className="flex items-center space-x-1 text-green-400 font-bold">
                  <ShieldCheck className="w-3 h-3" />
                  <span>NODE_001</span>
                </div>
              </div>

              {/* Center Portrait with Holographic Grid & Targeting Overlay */}
              <div className="relative w-full h-52 sm:h-60 md:h-64 rounded-xl bg-black border border-white/10 overflow-hidden flex items-center justify-center">
                <img
                  src={kritarthPhoto}
                  alt="Kritarth Saxena - AI/ML Engineer"
                  className="w-full h-full object-cover object-top filter contrast-110 brightness-105 group-hover:scale-105 transition-transform duration-500"
                />

                {/* Holographic Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 pointer-events-none" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.7)_100%)] pointer-events-none" />

                {/* Cyber HUD Targeting Brackets */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#E50914] z-10" />
                <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#E50914] z-10" />
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#E50914] z-10" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#E50914] z-10" />

                {/* Floating Telemetry Badge on Image */}
                <div className="absolute bottom-2 inset-x-2 flex justify-between items-center z-10 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/15">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E50914]" />
                    <span className="font-mono text-[9px] text-white font-bold tracking-wider">
                      AI / ML ENGINEER
                    </span>
                  </div>
                  <span className="font-mono text-[8px] text-[#E50914] font-bold">
                    OPEN TO WORK
                  </span>
                </div>
              </div>

              {/* Bottom Card Metrics */}
              <div className="grid grid-cols-2 gap-2 mt-2.5 font-mono text-[9px] relative z-10">
                <div className="bg-white/5 p-1.5 rounded border border-white/5 text-left">
                  <span className="text-gray-500 block text-[8px]">CORE DISCIPLINE</span>
                  <span className="text-white font-bold">DEEP SYSTEMS</span>
                </div>
                <div className="bg-white/5 p-1.5 rounded border border-white/5 text-left">
                  <span className="text-gray-500 block text-[8px]">ARCHITECTURE</span>
                  <span className="text-[#E50914] font-bold">RAG & VISION</span>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 3 (BOTTOM-RIGHT): SAXENA */}
          <div
            className="self-end pr-2 sm:pr-6 md:pr-10 z-10 transition-transform duration-100 ease-out"
            style={{
              transform: `translate3d(${saxenaX}px, 0, 0)`,
            }}
          >
            <h1 className="font-bebas text-[14vw] sm:text-[13vw] md:text-[11vw] tracking-tighter leading-[0.8] uppercase text-[#E50914] text-glow-red drop-shadow-[0_20px_40px_rgba(0,0,0,0.95)] whitespace-nowrap">
              SAXENA
            </h1>
          </div>

        </div>

        {/* Manifesto / Logline */}
        <p
          className={`font-mono text-xs sm:text-sm text-gray-300 tracking-[0.2em] uppercase max-w-2xl text-center self-center mt-10 transition-all duration-700 ${loadStage >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
          ARCHITECTING PRODUCTION-READY ARTIFICIAL INTELLIGENCE, AUTONOMOUS PERCEPTION & HIGH-THROUGHPUT SYSTEMS.
        </p>

        {/* Action Buttons */}
        <div
          className={`flex flex-wrap items-center justify-center gap-4 mt-8 self-center transition-all duration-700 ${loadStage >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
          <button
            onClick={scrollToWork}
            data-cursor="button"
            className="flex items-center space-x-3 bg-[#E50914] hover:bg-[#FF2E36] text-white font-mono text-xs font-bold px-7 py-3.5 rounded-full transition-all shadow-[0_0_30px_rgba(229,9,20,0.6)] cursor-pointer hover:scale-105 active:scale-95"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>EXPLORE SYSTEMS</span>
          </button>

          <a
            href="#profile-about"
            data-cursor="button"
            onClick={(e) => {
              e.preventDefault();
              sound.playClick(900, 0.03);
              document.getElementById('profile-about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center space-x-2 bg-white/5 hover:bg-white/15 border border-white/20 text-white font-mono text-xs px-6 py-3.5 rounded-full transition-all cursor-pointer"
          >
            <Film className="w-3.5 h-3.5 text-[#E50914]" />
            <span>VIEW PROFILE (THE ENGINEER)</span>
          </a>
        </div>

      </div>

      {/* Bottom Metadata & Scroll Indicator */}
      <div className="border-t border-white/10 pt-4 flex flex-col sm:flex-row justify-between items-center font-mono text-xs text-gray-400 gap-4 relative z-30">
        <div>LOCATION: INDIA // AVAILABLE WORLDWIDE</div>
        <div className="flex items-center space-x-2 text-white cursor-pointer" onClick={scrollToWork}>
          <span className="text-[10px] text-[#E50914] uppercase font-bold tracking-widest">
            SCROLL TO EXPLORE
          </span>
          <ArrowDown className="w-3.5 h-3.5 text-[#E50914] animate-bounce" />
        </div>
        <div className="text-[#E50914]">AI / ML RESEARCH & PRODUCTION SYSTEMS</div>
      </div>
    </section>
  );
};
