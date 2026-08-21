import React, { useRef } from 'react';
import { useScrollCamera, useSectionProgress } from '../context/ScrollCameraContext';

interface MaskedHeadingProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const MaskedHeading: React.FC<MaskedHeadingProps> = ({
  children,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress } = useSectionProgress(containerRef);

  // When progress goes from 0.1 to 0.5, translateY goes from 100% to 0% with overshoot
  const clampedProg = Math.max(0, Math.min(1, (progress - 0.15) / 0.4));
  // Custom ease with slight overshoot
  const easeOvershoot = (t: number) => {
    const c4 = (2 * Math.PI) / 3;
    return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
  };
  
  // Calculate vertical translateY percentage
  const yOffset = (1 - Math.min(1, clampedProg * 1.1)) * 110;

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div
        className="transition-transform duration-300 ease-out will-change-transform"
        style={{
          transform: `translate3d(0, ${yOffset}%, 0)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

interface KineticDualLineProps {
  line1: string;
  line2: string;
  line3?: string;
  highlightWords?: string[];
  theme?: 'dark' | 'light';
  className?: string;
}

export const KineticDualLine: React.FC<KineticDualLineProps> = ({
  line1,
  line2,
  line3,
  highlightWords = ['INTELLIGENT', 'SYSTEMS', 'MODELS', 'FIRST PRINCIPLES'],
  theme = 'dark',
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { progress } = useSectionProgress(ref);

  // Line 1 moves LEFT as scroll advances (starts slightly right, sweeps left)
  // Line 2 moves RIGHT as scroll advances (starts slightly left, sweeps right)
  const offset = (progress - 0.5) * 160;
  const line1X = -offset * 1.2;
  const line2X = offset * 1.4;
  const line3X = -offset * 0.9;

  const renderHighlighted = (text: string) => {
    let result: React.ReactNode = text;
    highlightWords.forEach((hw) => {
      if (text.includes(hw)) {
        const parts = text.split(hw);
        result = (
          <>
            {parts[0]}
            <span className="text-[#E50914] text-glow-red">{hw}</span>
            {parts[1]}
          </>
        );
      }
    });
    return result;
  };

  return (
    <div
      ref={ref}
      className={`relative select-none overflow-hidden py-12 ${className}`}
    >
      <div
        className="font-bebas text-6xl sm:text-8xl md:text-9xl lg:text-[11vw] leading-[0.84] tracking-tighter uppercase whitespace-nowrap will-change-transform"
        style={{
          transform: `translate3d(${line1X}px, 0, 0)`,
          color: theme === 'dark' ? '#FFFFFF' : '#050505',
        }}
      >
        {renderHighlighted(line1)}
      </div>

      <div
        className="font-bebas text-6xl sm:text-8xl md:text-9xl lg:text-[11vw] leading-[0.84] tracking-tighter uppercase whitespace-nowrap will-change-transform pl-8 sm:pl-16"
        style={{
          transform: `translate3d(${line2X}px, 0, 0)`,
          color: theme === 'dark' ? '#E50914' : '#E50914',
        }}
      >
        {renderHighlighted(line2)}
      </div>

      {line3 && (
        <div
          className="font-bebas text-6xl sm:text-8xl md:text-9xl lg:text-[11vw] leading-[0.84] tracking-tighter uppercase whitespace-nowrap will-change-transform"
          style={{
            transform: `translate3d(${line3X}px, 0, 0)`,
            color: theme === 'dark' ? '#FFFFFF' : '#050505',
          }}
        >
          {renderHighlighted(line3)}
        </div>
      )}
    </div>
  );
};
