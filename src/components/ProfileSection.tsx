import React, { useEffect, useRef, useState } from 'react';
import { Eye, ShieldAlert, Cpu, Terminal, Compass, Zap, Sparkles, Activity, ShieldCheck, ScanFace, Radar, Layers } from 'lucide-react';
import { sound } from '../utils/audio';
import { useScrollCamera, useSectionProgress } from '../context/ScrollCameraContext';
import { MaskedHeading, KineticDualLine } from './KineticTypography';
import kritarthPhoto from '../assets/images/kritarth_photo.png';

interface ProfileSectionProps {
  scrollAngle?: number;
}

export const ProfileSection: React.FC<ProfileSectionProps> = ({ scrollAngle = 0 }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { progress } = useSectionProgress(sectionRef);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeTelemetry, setActiveTelemetry] = useState<'vision' | 'nlp' | 'systems'>('vision');
  const [hudViewMode, setHudViewMode] = useState<'portrait' | 'radar' | 'biometrics'>('portrait');

  // Parallax calculations for Section 18:
  // Split-screen: Text moves LEFT, Portrait moves RIGHT, crossing paths with depth overlap!
  const textShiftX = (0.5 - progress) * 220; // moves LEFT as user scrolls down
  const portraitShiftX = (progress - 0.5) * 220; // moves RIGHT as user scrolls down
  const engineerUpY = (0.5 - progress) * 140; // ENGINEER moves vertically upward

  // Procedural Autonomous Perception / Radar HUD Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let sweepAngle = 0;

    const render = () => {
      sweepAngle += 0.035;
      const w = (canvas.width = canvas.parentElement?.clientWidth || 500);
      const h = (canvas.height = canvas.parentElement?.clientHeight || 450);

      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(cx, cy) - 25;

      // 1. Radar Grid Circles
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (radius / 4) * i, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Crosshairs
      ctx.beginPath();
      ctx.moveTo(cx - radius, cy);
      ctx.lineTo(cx + radius, cy);
      ctx.moveTo(cx, cy - radius);
      ctx.lineTo(cx, cy + radius);
      ctx.stroke();

      // 2. Radar Sweep Beam (Crimson Red Gradient)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sweepAngle);
      const sweepGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
      sweepGrad.addColorStop(0, 'rgba(229, 9, 20, 0.4)');
      sweepGrad.addColorStop(0.8, 'rgba(229, 9, 20, 0.1)');
      sweepGrad.addColorStop(1, 'transparent');

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, 0, Math.PI / 3);
      ctx.closePath();
      ctx.fillStyle = sweepGrad;
      ctx.fill();

      // Sweep Leading Edge Line
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(Math.PI / 3) * radius, Math.sin(Math.PI / 3) * radius);
      ctx.strokeStyle = '#E50914';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#E50914';
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.restore();

      // 3. Simulated Detected LiDAR Clusters
      const blips = [
        { r: radius * 0.4, a: 1.2, label: 'OBSTACLE_01 [CARLA]' },
        { r: radius * 0.75, a: 3.4, label: 'LANE_POLYNOMIAL' },
        { r: radius * 0.55, a: 5.1, label: 'PEDESTRIAN_ROI' },
        { r: radius * 0.85, a: 2.1, label: 'EDGE_GPU_NODE' },
      ];

      blips.forEach((b) => {
        const bx = cx + Math.cos(b.a + sweepAngle * 0.2) * b.r;
        const by = cy + Math.sin(b.a + sweepAngle * 0.2) * b.r;

        ctx.beginPath();
        ctx.arc(bx, by, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#E50914';
        ctx.shadowColor = '#E50914';
        ctx.shadowBlur = 8;
        ctx.fill();

        ctx.font = 'bold 9px monospace';
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(b.label, bx + 8, by + 3);
      });

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleTelemetrySelect = (type: 'vision' | 'nlp' | 'systems') => {
    sound.playClick(900, 0.03);
    setActiveTelemetry(type);
  };

  return (
    <section
      ref={sectionRef}
      id="profile-about"
      className="relative min-h-screen w-full bg-[#050505] text-white py-24 sm:py-32 px-4 sm:px-8 md:px-12 border-b border-white/10 overflow-hidden"
    >
      {/* Background ambient red spotlight */}
      <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-[#E50914]/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Top Section Metadata */}
      <div className="flex flex-wrap justify-between items-center border-b border-white/10 pb-4 mb-16 gap-4">
        <div className="flex items-center space-x-3">
          <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#E50914] text-white rounded">
            ACT I
          </span>
          <span className="font-mono text-xs tracking-[0.25em] uppercase font-semibold text-gray-400">
            THE ENGINEER • IDENTITY & MANIFESTO
          </span>
        </div>
        <div className="font-mono text-xs tracking-widest text-[#E50914]">
          SUBJECT: KRITARTH_SAXENA // 001
        </div>
      </div>

      {/* 
        SECTION 18 — SPLIT-SCREEN MOVEMENT:
        "THE ENGINEER" text moves LEFT while portrait moves RIGHT, crossing paths with depth overlap!
      */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Typography & Story (7 cols) moving LEFT */}
        <div
          className="lg:col-span-7 space-y-8 will-change-transform transition-transform duration-200 ease-out"
          style={{ transform: `translate3d(${textShiftX}px, 0, 0)` }}
        >
          <div>
            <span className="font-mono text-xs text-[#E50914] tracking-widest uppercase block mb-2 font-bold">
              CORE CHARACTER ARC // THE BUILDER
            </span>
            <MaskedHeading>
              <h2 className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.85] tracking-tighter uppercase text-white">
                THE <br />
                <span
                  className="text-[#E50914] text-glow-red inline-block will-change-transform transition-transform duration-200"
                  style={{ transform: `translate3d(0, ${engineerUpY}px, 0)` }}
                >
                  ENGINEER.
                </span>
              </h2>
            </MaskedHeading>
          </div>

          <MaskedHeading>
            <div className="space-y-4 text-sm sm:text-base text-gray-300 font-sans leading-relaxed max-w-2xl">
              <p>
                I am a <strong>Computer Science Engineer</strong> specializing in Artificial Intelligence, Computer Vision, Natural Language Processing, and Autonomous Systems.
              </p>
              <p>
                Rather than treating AI as a black box of prompt wrappers, I engineer complete deterministic pipelines—from CUDA tensor dimension allocation and LiDAR sensor fusion in CARLA simulator, to low-level C compiler grammars and high-throughput vector retrieval engines.
              </p>
            </div>
          </MaskedHeading>

          {/* Interactive Telemetry Tabs & Metrics */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center space-x-2 bg-black/60 p-1.5 rounded-xl border border-white/10 max-w-md">
              <button
                onClick={() => handleTelemetrySelect('vision')}
                data-cursor="button"
                className={`flex-1 py-2 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                  activeTelemetry === 'vision'
                    ? 'bg-[#E50914] text-white shadow-[0_0_15px_rgba(229,9,20,0.5)]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                AUTONOMOUS VISION
              </button>
              <button
                onClick={() => handleTelemetrySelect('nlp')}
                data-cursor="button"
                className={`flex-1 py-2 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                  activeTelemetry === 'nlp'
                    ? 'bg-[#E50914] text-white shadow-[0_0_15px_rgba(229,9,20,0.5)]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                RAG & LLMS
              </button>
              <button
                onClick={() => handleTelemetrySelect('systems')}
                data-cursor="button"
                className={`flex-1 py-2 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                  activeTelemetry === 'systems'
                    ? 'bg-[#E50914] text-white shadow-[0_0_15px_rgba(229,9,20,0.5)]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                LOW-LEVEL SYSTEMS
              </button>
            </div>

            {/* Dynamic Telemetry Box */}
            <div className="bg-[#0A0A0C] border border-white/10 p-5 rounded-xl font-mono text-xs max-w-2xl">
              {activeTelemetry === 'vision' && (
                <div className="space-y-2">
                  <div className="text-[#E50914] font-bold">PERCEPTION_PIPELINE: ACTIVE</div>
                  <p className="text-gray-300">
                    Real-time object detection and lane trajectory estimation in CARLA simulation at 60 FPS using TensorRT INT8 optimization and 128-beam LiDAR point-cloud clustering.
                  </p>
                </div>
              )}
              {activeTelemetry === 'nlp' && (
                <div className="space-y-2">
                  <div className="text-[#E50914] font-bold">VECTOR_INDEX: 768-D EMBEDDINGS</div>
                  <p className="text-gray-300">
                    Hierarchical semantic document chunking, FAISS vector indexing with cosine similarity scoring, and zero-hallucination grounded context synthesis.
                  </p>
                </div>
              )}
              {activeTelemetry === 'systems' && (
                <div className="space-y-2">
                  <div className="text-[#E50914] font-bold">SYSTEMS_VM: DETERMINISTIC COMPILER</div>
                  <p className="text-gray-300">
                    Built a complete C compiler runtime from scratch featuring DFA lexical scanning, recursive descent AST parsing, symbol table scoping, and 3AC intermediate code generation.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Perception & Neural Vision HUD (5 cols) moving RIGHT with Depth Overlap */}
        <div
          className="lg:col-span-5 flex flex-col items-center will-change-transform transition-transform duration-200 ease-out"
          style={{ transform: `translate3d(${portraitShiftX}px, 0, 0)` }}
        >
          <div
            className="w-full bg-[#0A0A0C] border-2 border-[#E50914]/60 rounded-2xl p-5 sm:p-6 shadow-[0_0_40px_rgba(229,9,20,0.3)] relative overflow-hidden backdrop-blur-xl group"
            data-cursor="explore"
            data-cursor-label="TELEMETRY →"
          >
            {/* Top HUD Mode Navigation */}
            <div className="flex flex-wrap justify-between items-center border-b border-white/10 pb-3 mb-4 gap-2 font-mono text-xs">
              <div className="flex items-center space-x-2 text-[#E50914]">
                <Activity className="w-4 h-4" />
                <span className="font-bold tracking-wider">PERCEPTION HUD</span>
              </div>
              
              {/* HUD Mode Switcher Tabs */}
              <div className="flex items-center space-x-1 bg-black/60 p-1 rounded-lg border border-white/10 text-[10px]">
                <button
                  onClick={() => {
                    sound.playClick(950, 0.02);
                    setHudViewMode('portrait');
                  }}
                  className={`flex items-center space-x-1 px-2.5 py-1 rounded transition-colors cursor-pointer ${
                    hudViewMode === 'portrait'
                      ? 'bg-[#E50914] text-white font-bold'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <ScanFace className="w-3 h-3" />
                  <span>NEURAL</span>
                </button>
                <button
                  onClick={() => {
                    sound.playClick(950, 0.02);
                    setHudViewMode('radar');
                  }}
                  className={`flex items-center space-x-1 px-2.5 py-1 rounded transition-colors cursor-pointer ${
                    hudViewMode === 'radar'
                      ? 'bg-[#E50914] text-white font-bold'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Radar className="w-3 h-3" />
                  <span>RADAR</span>
                </button>
                <button
                  onClick={() => {
                    sound.playClick(950, 0.02);
                    setHudViewMode('biometrics');
                  }}
                  className={`flex items-center space-x-1 px-2.5 py-1 rounded transition-colors cursor-pointer ${
                    hudViewMode === 'biometrics'
                      ? 'bg-[#E50914] text-white font-bold'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Layers className="w-3 h-3" />
                  <span>DIAGNOSTIC</span>
                </button>
              </div>
            </div>

            {/* Interactive Viewport */}
            <div className="relative w-full h-[360px] sm:h-[400px] flex items-center justify-center bg-black rounded-xl overflow-hidden border border-white/10">
              
              {/* MODE 1: NEURAL PORTRAIT VIEW */}
              {hudViewMode === 'portrait' && (
                <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-b from-[#0e0708] via-black to-[#0e0708] overflow-hidden">
                  <img
                    src={kritarthPhoto}
                    alt="Kritarth Saxena - AI/ML Engineer"
                    className="w-full h-full object-cover object-top filter contrast-115 brightness-105"
                  />

                  {/* Ambient Gradient Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 pointer-events-none" />

                  {/* Scanning Horizontal Laser Beam */}
                  <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#E50914] to-transparent animate-scanline pointer-events-none opacity-80" />

                  {/* Face Bounding Box & Target Brackets */}
                  <div className="absolute top-12 inset-x-14 sm:inset-x-20 bottom-24 border border-dashed border-[#E50914]/60 rounded-xl pointer-events-none animate-pulse">
                    <div className="absolute -top-1.5 -left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#E50914]" />
                    <div className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#E50914]" />
                    <div className="absolute -bottom-1.5 -left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#E50914]" />
                    <div className="absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#E50914]" />
                    
                    {/* Face Label */}
                    <div className="absolute -top-6 left-0 bg-[#E50914] text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded shadow">
                      SUBJECT: KRITARTH SAXENA [99.8%]
                    </div>
                  </div>

                  {/* Top-Left Telemetry Box */}
                  <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md border border-white/10 p-2 rounded font-mono text-[9px] space-y-0.5 text-left">
                    <div className="text-[#E50914] font-bold">NODE: AI_SYSTEMS_01</div>
                    <div className="text-gray-300">FPS: 60 (CUDA INT8)</div>
                    <div className="text-green-400">STATE: VERIFIED_ENG</div>
                  </div>

                  {/* Top-Right Biometric Coordinates */}
                  <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md border border-white/10 p-2 rounded font-mono text-[9px] space-y-0.5 text-right">
                    <div className="text-white font-bold">LAT: 28.6139° N</div>
                    <div className="text-gray-400">LON: 77.2090° E</div>
                    <div className="text-[#E50914] font-bold">DOMAIN: AI / ML</div>
                  </div>

                  {/* Bottom Strip Badge */}
                  <div className="absolute bottom-3 inset-x-3 bg-black/85 backdrop-blur-md border border-[#E50914]/40 p-2.5 rounded-lg flex justify-between items-center font-mono text-[10px]">
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
                      <span className="text-white font-bold">LIVE FACIAL & NEURAL TELEMETRY</span>
                    </div>
                    <span className="text-[#E50914] font-bold">100% OPERATIONAL</span>
                  </div>
                </div>
              )}

              {/* MODE 2: AUTONOMOUS RADAR / SENSOR FUSION */}
              <div className={`w-full h-full ${hudViewMode === 'radar' ? 'block' : 'hidden'}`}>
                <canvas ref={canvasRef} className="w-full h-full" />
              </div>

              {/* MODE 3: DIAGNOSTIC MATRIX */}
              {hudViewMode === 'biometrics' && (
                <div className="w-full h-full bg-[#08080A] p-5 font-mono text-xs flex flex-col justify-between overflow-y-auto">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2">
                      <span className="text-[#E50914] font-bold">SYSTEM DIAGNOSTIC REPORT</span>
                      <span className="text-green-400 text-[10px]">ALL SYSTEMS GREEN</span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div className="bg-white/5 p-2 rounded border border-white/5">
                        <span className="text-gray-400 block">PRIMARY FOCUS</span>
                        <span className="text-white font-bold">ML / CV / NLP / RAG</span>
                      </div>
                      <div className="bg-white/5 p-2 rounded border border-white/5">
                        <span className="text-gray-400 block">SIMULATOR ENGINE</span>
                        <span className="text-white font-bold">CARLA 0.9.15</span>
                      </div>
                      <div className="bg-white/5 p-2 rounded border border-white/5">
                        <span className="text-gray-400 block">TENSOR PRECISION</span>
                        <span className="text-[#E50914] font-bold">INT8 / FP16 TENSORRT</span>
                      </div>
                      <div className="bg-white/5 p-2 rounded border border-white/5">
                        <span className="text-gray-400 block">COMPILER RUNTIME</span>
                        <span className="text-white font-bold">DFA / AST / 3AC C VM</span>
                      </div>
                    </div>

                    <div className="bg-black/60 p-3 rounded-lg border border-white/10 text-[10px] space-y-1">
                      <div className="text-gray-400">ENGINEER SPECIFICATION:</div>
                      <div className="text-white">
                        &gt; Subject: <span className="text-[#E50914]">Kritarth Saxena</span>
                      </div>
                      <div className="text-white">
                        &gt; Readiness: <span className="text-green-400">Immediate Deployment</span>
                      </div>
                      <div className="text-white">
                        &gt; Target: High-throughput Autonomous & AI Architectures
                      </div>
                    </div>
                  </div>

                  <div className="text-[10px] text-gray-500 pt-2 border-t border-white/10 flex justify-between">
                    <span>SECURITY HASH: ED25519_PASS</span>
                    <span className="text-[#E50914]">SYSTEM_VERIFIED</span>
                  </div>
                </div>
              )}

            </div>

            {/* Bottom Metric Strip */}
            <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-white/10 font-mono text-[10px]">
              <div className="bg-black/50 p-2.5 rounded border border-white/5">
                <span className="text-gray-500 block">ENGINEERING STATUS</span>
                <span className="text-white font-bold">AVAILABLE GLOBALLY</span>
              </div>
              <div className="bg-black/50 p-2.5 rounded border border-white/5">
                <span className="text-gray-500 block">LATENCY (P99)</span>
                <span className="text-[#E50914] font-bold">1.2 MS EDGE CUDA</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Kinetic Dual Line Editorial Statement */}
      <KineticDualLine
        line1="I DON'T JUST BUILD MODELS."
        line2="I BUILD INTELLIGENT SYSTEMS."
        theme="dark"
        className="mt-20"
      />
    </section>
  );
};
