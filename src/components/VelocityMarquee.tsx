import React, { useEffect, useRef } from 'react';
import { useScrollCamera } from '../context/ScrollCameraContext';

interface VelocityMarqueeProps {
  items?: string[];
  baseSpeed?: number; // base px per frame
  className?: string;
  theme?: 'dark' | 'light';
}

export const VelocityMarquee: React.FC<VelocityMarqueeProps> = ({
  items = [
    'MACHINE LEARNING',
    'ARTIFICIAL INTELLIGENCE',
    'COMPUTER VISION',
    'NLP & LLMS',
    'RAG SYSTEMS',
    'AUTONOMOUS VEHICLES',
    'COMPILER SYSTEMS',
    'EDGE CUDA INFERENCE',
  ],
  baseSpeed = 0.6,
  className = '',
  theme = 'dark',
}) => {
  const { velocity } = useScrollCamera();
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    let animId: number;

    const loop = () => {
      if (!trackRef.current) return;
      
      // Dynamic velocity multiplier: base speed + velocity addition
      const extraVelocity = velocity * 0.8;
      const currentSpeed = baseSpeed + extraVelocity;
      
      offsetRef.current -= currentSpeed;
      
      // Loop around seamless track width
      const width = trackRef.current.scrollWidth / 2;
      if (width > 0) {
        if (offsetRef.current <= -width) {
          offsetRef.current += width;
        } else if (offsetRef.current > 0) {
          offsetRef.current -= width;
        }
      }

      trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [velocity, baseSpeed]);

  const displayList = [...items, ...items, ...items, ...items];

  return (
    <div className={`w-full overflow-hidden py-6 border-y select-none pointer-events-none relative ${
      theme === 'dark'
        ? 'bg-[#050505] border-white/10 text-white'
        : 'bg-white border-black/10 text-[#050505]'
    } ${className}`}>
      {/* Side gradient masks for cinematic fade */}
      <div className={`absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none bg-gradient-to-r ${
        theme === 'dark' ? 'from-[#050505] to-transparent' : 'from-white to-transparent'
      }`} />
      <div className={`absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none bg-gradient-to-l ${
        theme === 'dark' ? 'from-[#050505] to-transparent' : 'from-white to-transparent'
      }`} />

      <div
        ref={trackRef}
        className="flex items-center space-x-8 whitespace-nowrap will-change-transform"
      >
        {displayList.map((item, idx) => (
          <div key={idx} className="flex items-center space-x-8 shrink-0">
            <span className="font-bebas text-3xl sm:text-5xl md:text-6xl tracking-tight uppercase">
              {item}
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#E50914] shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
