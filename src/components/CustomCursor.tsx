import React, { useEffect, useState, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const [cursorType, setCursorType] = useState<string>('default');
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);

      // Check hovered element data-cursor attributes
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        const type = cursorEl.getAttribute('data-cursor') || 'default';
        setCursorType(type);
        setCursorLabel(cursorEl.getAttribute('data-cursor-label') || '');
      } else if (target.closest('button, a, input, textarea')) {
        setCursorType('button');
        setCursorLabel('');
      } else if (target.closest('h1, h2, h3, p')) {
        setCursorType('text');
        setCursorLabel('');
      } else {
        setCursorType('default');
        setCursorLabel('');
      }
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const loop = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`;
      }

      if (ringRef.current) {
        // Inertia follow
        ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.18;
        ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.18;
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      animId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(animId);
    };
  }, []);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null; // hide on touch devices
  }

  return (
    <div className={`fixed inset-0 pointer-events-none z-[999] transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Center Precision Red Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full bg-[#E50914] shadow-[0_0_8px_#E50914]"
      />

      {/* Trailing Responsive Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center transition-[width,height,border-radius,background-color,border-color] duration-200 ease-out ${
          cursorType === 'project'
            ? '-ml-16 -mt-6 w-32 h-12 rounded-full bg-[#E50914] text-white border border-white/40 shadow-[0_0_20px_rgba(229,9,20,0.6)]'
            : cursorType === 'explore'
            ? '-ml-14 -mt-5 w-28 h-10 rounded-full bg-black/90 text-[#E50914] border border-[#E50914] shadow-[0_0_15px_rgba(229,9,20,0.4)]'
            : cursorType === 'button'
            ? '-ml-6 -mt-6 w-12 h-12 rounded-full bg-[#E50914]/20 border border-[#E50914] scale-110'
            : cursorType === 'text'
            ? '-ml-4 -mt-4 w-8 h-8 rounded-full bg-white/20 border border-white/50 backdrop-invert'
            : '-ml-4 -mt-4 w-8 h-8 rounded-full border border-white/40 bg-transparent'
        }`}
      >
        {cursorType === 'project' && (
          <span className="font-mono text-[9px] font-bold tracking-widest uppercase">
            {cursorLabel || 'VIEW SYSTEM →'}
          </span>
        )}
        {cursorType === 'explore' && (
          <span className="font-mono text-[9px] font-bold tracking-widest uppercase">
            {cursorLabel || 'EXPLORE →'}
          </span>
        )}
      </div>
    </div>
  );
};
