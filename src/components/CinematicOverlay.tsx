import React, { useState, useEffect } from 'react';
import { subscribeScroll } from '../context/ScrollCameraContext';
import { Film, Clapperboard, Disc, Volume2, VolumeX, Eye, Sparkles } from 'lucide-react';
import { sound } from '../utils/audio';

interface CinematicOverlayProps {
  isCinemaScope: boolean;
  onToggleCinemaScope: () => void;
}

export const CinematicOverlay: React.FC<CinematicOverlayProps> = ({
  isCinemaScope,
  onToggleCinemaScope,
}) => {
  const [scrollAngle, setScrollAngle] = useState(0);
  useEffect(() => {
    // The dial is only shown on very wide screens.
    if (!window.matchMedia('(min-width: 1536px)').matches) return;
    return subscribeScroll((s) => setScrollAngle(Math.round(s.scrollY * 0.2)));
  }, []);
  const [timecode, setTimecode] = useState('00:00:00:00');

  useEffect(() => {
    if (!isCinemaScope) return; // the clock is hidden, so it does not need to tick
    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      const hrs = String(Math.floor(frame / (24 * 3600))).padStart(2, '0');
      const mins = String(Math.floor((frame / (24 * 60)) % 60)).padStart(2, '0');
      const secs = String(Math.floor((frame / 24) % 60)).padStart(2, '0');
      const frames = String(frame % 24).padStart(2, '0');
      setTimecode(`${hrs}:${mins}:${secs}:${frames}`);
    }, 1000 / 24);

    return () => clearInterval(interval);
  }, [isCinemaScope]);

  return (
    <>
      {/* Top Anamorphic Letterbox Bar (when cinema scope active) */}
      <div
        className={`fixed top-0 left-0 w-full bg-black z-40 overflow-hidden transition-all duration-700 pointer-events-none ${
          isCinemaScope ? 'h-10 sm:h-14 border-b border-white/10' : 'h-0'
        }`}
      >
        <div className="w-full h-full flex items-center justify-between px-6 font-mono text-[9px] text-gray-500 uppercase tracking-widest">
          <div className="flex items-center space-x-2 text-[#E50914]">
            <span className="w-2 h-2 rounded-full bg-[#E50914] animate-ping" />
            <span className="font-bold">LIVE TELEMETRY // {timecode}</span>
          </div>
          <div className="hidden sm:block">ANAMORPHIC SCOPE 2.39:1 • COLOR: RED-OBSIDIAN</div>
          <div>PORTFOLIO RUNTIME</div>
        </div>
      </div>

      {/* Bottom Anamorphic Letterbox Bar */}
      <div
        className={`fixed bottom-0 left-0 w-full bg-black z-40 overflow-hidden transition-all duration-700 pointer-events-none ${
          isCinemaScope ? 'h-10 sm:h-14 border-t border-white/10' : 'h-0'
        }`}
      >
        <div className="w-full h-full flex items-center justify-between px-6 font-mono text-[9px] text-gray-500 uppercase tracking-widest">
          <div>KRITARTH SAXENA • AI/ML SYSTEMS</div>
          <div className="hidden sm:block">DOLBY ATMOS • SPATIAL AUDIO</div>
          <div className="text-white">DIAGONAL ORBITAL RUNTIME</div>
        </div>
      </div>

      {/* Right Fixed Circular Motion Reel HUD (Spins dynamically as user scrolls) */}
      <div className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-40 hidden 2xl:flex flex-col items-center space-y-3 pointer-events-none">
        {/* Rotating Circular Film Reel Dial */}
        <div className="relative w-16 h-16 flex items-center justify-center pointer-events-auto group">
          {/* Outer Film Sprocket Ring (Rotates with scroll angle) */}
          <div
            className="absolute inset-0 rounded-full border-2 border-dashed border-[#E50914]/60 transition-transform duration-75 ease-out shadow-[0_0_15px_rgba(229,9,20,0.3)]"
            style={{
              transform: `rotate(${scrollAngle}deg)`,
            }}
          />

          {/* Inner Circular Reticle */}
          <div
            className="absolute inset-2 rounded-full border border-white/30 transition-transform duration-100 ease-out"
            style={{
              transform: `rotate(${-scrollAngle * 1.5}deg)`,
            }}
          />

          {/* Center Movie Reel Icon */}
          <div className="w-8 h-8 rounded-full bg-[#050505] border border-[#E50914] flex items-center justify-center text-[#E50914] shadow-lg">
            <Film className="w-3.5 h-3.5" />
          </div>

          {/* Tooltip on hover */}
          <div className="absolute right-20 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 text-white font-mono text-[9px] px-2.5 py-1 rounded border border-[#E50914]/40 whitespace-nowrap">
            CIRCULAR REEL: {Math.round(scrollAngle % 360)}°
          </div>
        </div>

        {/* Scroll percentage / scene tick marks */}
        <div className="font-mono text-[9px] text-[#E50914] font-bold tracking-tighter">
          {Math.round((scrollAngle / 36) % 100)}%
        </div>

        {/* Cinema Scope Quick Toggle Pill */}
        <button
          onClick={() => {
            sound.playClick(900, 0.04);
            onToggleCinemaScope();
          }}
          title="Toggle 2.39:1 Anamorphic Cinema Scope"
          className="pointer-events-auto font-mono text-[8px] tracking-widest px-2 py-1 rounded-full border border-white/20 hover:border-[#E50914] bg-black/80 text-gray-300 hover:text-white transition-all cursor-pointer shadow-md"
        >
          {isCinemaScope ? 'WIDE 2.39:1' : 'FULL FRAME'}
        </button>
      </div>
    </>
  );
};
