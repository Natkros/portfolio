import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

interface ScrollCameraState {
  scrollY: number;
  smoothScrollY: number;
  velocity: number;
  direction: 'down' | 'up' | 'idle';
  progress: number; // 0 to 1 across whole document
  windowWidth: number;
  windowHeight: number;
}

const defaultState: ScrollCameraState = {
  scrollY: 0,
  smoothScrollY: 0,
  velocity: 0,
  direction: 'idle',
  progress: 0,
  windowWidth: typeof window !== 'undefined' ? window.innerWidth : 1200,
  windowHeight: typeof window !== 'undefined' ? window.innerHeight : 800,
};

const ScrollCameraContext = createContext<ScrollCameraState>(defaultState);

export const ScrollCameraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ScrollCameraState>(defaultState);
  
  const lastScrollY = useRef(0);
  const smoothY = useRef(0);
  const lastTime = useRef(performance.now());
  const velocityRef = useRef(0);

  useEffect(() => {
    let animId: number;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const now = performance.now();
      const dt = Math.max(1, now - lastTime.current);
      
      const instantaneousVelocity = ((currentScrollY - lastScrollY.current) / dt) * 16.66; // normalized to 60fps
      velocityRef.current = velocityRef.current * 0.7 + instantaneousVelocity * 0.3; // low-pass filter
      
      lastScrollY.current = currentScrollY;
      lastTime.current = now;
    };

    const updateLoop = () => {
      // Smooth inertia dampening for smoothScrollY
      const targetY = window.scrollY;
      smoothY.current += (targetY - smoothY.current) * 0.12;

      // Smooth velocity decay
      velocityRef.current *= 0.92;
      if (Math.abs(velocityRef.current) < 0.05) velocityRef.current = 0;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const prog = Math.min(1, Math.max(0, smoothY.current / maxScroll));

      const dir = velocityRef.current > 0.1 ? 'down' : velocityRef.current < -0.1 ? 'up' : 'idle';

      setState({
        scrollY: targetY,
        smoothScrollY: smoothY.current,
        velocity: velocityRef.current,
        direction: dir,
        progress: prog,
        windowWidth: window.innerWidth,
        windowHeight: window.innerHeight,
      });

      animId = requestAnimationFrame(updateLoop);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    animId = requestAnimationFrame(updateLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <ScrollCameraContext.Provider value={state}>
      {children}
    </ScrollCameraContext.Provider>
  );
};

export const useScrollCamera = () => useContext(ScrollCameraContext);

/**
 * Hook to measure progress of a specific section in viewport
 * returns { progress: number (-0.5 to 1.5), isVisible: boolean, rect }
 */
export const useSectionProgress = (ref: React.RefObject<HTMLElement | null>) => {
  const { smoothScrollY, windowHeight } = useScrollCamera();
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const top = rect.top;
    const height = rect.height;
    
    // progress: 0 when top of element enters bottom of viewport
    // 0.5 when center of element is center of viewport
    // 1.0 when bottom of element leaves top of viewport
    const totalDist = windowHeight + height;
    const currentDist = windowHeight - top;
    const prog = currentDist / totalDist;

    setProgress(prog);
    setIsVisible(top < windowHeight && top + height > 0);
  }, [smoothScrollY, windowHeight, ref]);

  return { progress, isVisible };
};
