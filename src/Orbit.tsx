import React, { useEffect, useRef } from 'react';
import photo from './assets/images/kritarth_photo.webp';
import { PROJECTS } from './content';

type Bubble = { size: number; kind: 'photo' | 'shot' | 'word' | 'orb'; value?: string; tone?: number };

const shots = PROJECTS.filter((p) => p.image).map((p) => p.image!);
const words = ['RAG', 'LangGraph', 'FastAPI', 'PyTorch', 'Python', 'Claude API', 'Docker', 'Qdrant', 'SQL', 'OpenCV'];
const BUBBLES: Bubble[] = Array.from({ length: 30 }, (_, i): Bubble => {
  if (i === 4) return { size: 1.55, kind: 'photo' };
  if (i === 11 || i === 22) return { size: 1.35, kind: 'shot', value: shots[i === 11 ? 0 : 1] };
  if (i % 3 === 0) return { size: 1.05, kind: 'word', value: words[i / 3], tone: i % 4 };
  return { size: [0.35, 0.8, 0.5, 1, 0.65][i % 5], kind: 'orb', tone: i % 4 };
});

/** A slowly turning ball of bubbles. It stops working while off screen. */
export default function Orbit() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current!;
    const nodes = Array.from(el.children) as HTMLElement[];
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // evenly spread points over a ball
    const points = nodes.map((_, i) => {
      const y = 1 - (2 * (i + 0.5)) / nodes.length;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    let turn = 0.6;
    let tilt = 0;
    let aim = 0;
    let push = 0;
    let frame = 0;
    let last = 0;

    const draw = () => {
      const radius = Math.min(el.clientWidth, el.clientHeight) * 0.42;
      points.forEach(([x, y, z], i) => {
        const x1 = x * Math.cos(turn) + z * Math.sin(turn);
        const z1 = z * Math.cos(turn) - x * Math.sin(turn);
        const y1 = y * Math.cos(tilt) - z1 * Math.sin(tilt);
        const z2 = z1 * Math.cos(tilt) + y * Math.sin(tilt);
        const depth = (z2 + 1) / 2;
        const s = 0.5 + depth * 0.65;
        const n = nodes[i];
        n.style.transform = `translate(-50%, -50%) translate(${x1 * radius}px, ${y1 * radius}px) scale(${s})`;
        n.style.opacity = String(0.45 + depth * 0.55);
        n.style.zIndex = String(Math.round(depth * 100));
      });
    };

    const loop = (now: number) => {
      const step = Math.min(50, now - (last || now));
      last = now;
      turn += step * 0.00016 + push * 0.00002 * step;
      tilt += (aim - tilt) * 0.05;
      draw();
      frame = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      push = (e.clientX / window.innerWidth - 0.5) * 20;
      aim = (e.clientY / window.innerHeight - 0.5) * -0.8;
    };
    const onResize = () => draw();

    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (e.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    seen.observe(el);
    draw();
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div ref={stage} className="orbit" aria-hidden="true">
      {BUBBLES.map((b, i) => (
        <span key={i} className={`bubble ${b.kind} ball-${b.tone ?? 0}`} style={{ '--size': b.size } as React.CSSProperties}>
          {b.kind === 'photo' && <img src={photo} alt="" />}
          {b.kind === 'shot' && <img src={b.value} alt="" />}
          {b.kind === 'word' && b.value}
        </span>
      ))}
    </div>
  );
}
