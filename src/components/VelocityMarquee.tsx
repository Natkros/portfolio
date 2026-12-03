import React, { useEffect, useRef } from 'react';
import { animateWhileVisible } from '../utils/animate';
import { subscribeScroll } from '../context/ScrollCameraContext';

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
    'EDGE INFERENCE',
  ],
  baseSpeed = 0.6,
  className = '',
  theme = 'dark',
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let velocity = 0;
    const unsubscribe = subscribeScroll((s) => {
      velocity = s.velocity;
    });
    let width = track.scrollWidth / 2;
    const measure = () => {
      width = track.scrollWidth / 2;
    };
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);

    const loop = () => {
      if (!trackRef.current) return;
      
      // Dynamic velocity multiplier: base speed + velocity addition
      const extraVelocity = Math.max(-12, Math.min(12, velocity * 0.4));
      const currentSpeed = baseSpeed + extraVelocity;
      
      offsetRef.current -= currentSpeed;
      
      // Loop around seamless track width
      if (width > 0) {
        if (offsetRef.current <= -width) {
          offsetRef.current += width;
        } else if (offsetRef.current > 0) {
          offsetRef.current -= width;
        }
      }

      trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
    };

    const stop = animateWhileVisible(track.parentElement!, loop);
    return () => {
      stop();
      unsubscribe();
      window.removeEventListener('resize', measure);
    };
  }, [baseSpeed]);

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
