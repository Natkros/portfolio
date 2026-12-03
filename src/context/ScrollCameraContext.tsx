import React, { useEffect, useState } from 'react';

interface ScrollCameraState {
  scrollY: number;
  smoothScrollY: number;
  velocity: number;
  windowHeight: number;
}

const read = (): ScrollCameraState => ({
  scrollY: window.scrollY,
  smoothScrollY: window.scrollY,
  velocity: 0,
  windowHeight: window.innerHeight,
});

// One shared tracker. It runs while the page is scrolling or settling, then goes to sleep.
let state = read();
let frame = 0;
const listeners = new Set<(s: ScrollCameraState) => void>();

const tick = () => {
  const target = window.scrollY;
  const velocity = (target - state.scrollY) * 0.3 + state.velocity * 0.7;
  let smooth = state.smoothScrollY + (target - state.smoothScrollY) * 0.18;
  const settled = Math.abs(target - smooth) < 0.5 && Math.abs(velocity) < 0.1;
  if (settled) smooth = target;
  state = { scrollY: target, smoothScrollY: smooth, velocity: settled ? 0 : velocity, windowHeight: window.innerHeight };
  listeners.forEach((l) => l(state));
  frame = settled ? 0 : requestAnimationFrame(tick);
};

const wake = () => {
  if (!frame) frame = requestAnimationFrame(tick);
};

export const subscribeScroll = (listener: (s: ScrollCameraState) => void) => {
  if (listeners.size === 0) {
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
  }
  listeners.add(listener);
  listener(state);
  wake();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
};

export const ScrollCameraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => <>{children}</>;

/**
 * Hook to measure progress of a specific section in the viewport.
 * A section only re-draws while it is on screen and its progress actually changes.
 */
export const useSectionProgress = (ref: React.RefObject<HTMLElement | null>) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(
    () =>
      subscribeScroll(({ windowHeight }) => {
        if (!ref.current) return;
        const { top, height } = ref.current.getBoundingClientRect();
        const prog = (windowHeight - top) / (windowHeight + height);
        const clamped = Math.min(1, Math.max(0, prog));
        setProgress(Math.round(clamped * 400) / 400);
        setIsVisible(top < windowHeight && top + height > 0);
      }),
    [ref]
  );

  return { progress, isVisible };
};
