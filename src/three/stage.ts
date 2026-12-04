import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export type View = { w: number; h: number; tall: boolean };
export type Tick = {
  progress: number;
  enter: number;
  px: number;
  py: number;
  now: number;
  dt: number;
  /** Where the mouse or the last tap is over the drawing, from -1 to 1. */
  pointer: { x: number; y: number } | null;
};

export type Scene3D = {
  resize: (view: View) => void;
  /** Place everything. Return true while something is still moving on its own. */
  frame: (tick: Tick) => boolean;
  /** Where a click on the card under the pointer leads, if anywhere. */
  link?: (ray: THREE.Raycaster) => string | null;
  dispose: () => void;
};

export type Kit = { scene: THREE.Scene; renderer: THREE.WebGLRenderer; wake: () => void };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const ease = (v: number) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};

/** Turns steady scrolling into steps, so every card rests for a moment. */
export const settle = (at: number) => {
  const whole = Math.floor(at);
  return whole + ease((at - whole - 0.2) / 0.6);
};

/**
 * Shared plumbing for the 3D sections: drawing surface, sizing, smooth scroll
 * following and sleeping when off screen. The page itself scrolls normally;
 * only the picture glides after it.
 */
export function useStage(build: (kit: Kit) => Scene3D, onScroll: (progress: number) => void, onFail: () => void) {
  const section = useRef<HTMLElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const waker = useRef(() => {});

  useEffect(() => {
    const root = section.current!;
    const host = holder.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      onFail();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.z = 10;

    let frame = 0;
    let visible = false;
    let gone = false;
    let last = 0;
    let touching = false;
    const aim = { progress: 0, enter: 0, px: 0, py: 0 };
    const at = { ...aim };

    const wake = () => {
      if (!frame && visible && !gone) frame = requestAnimationFrame(draw);
    };
    waker.current = wake;
    let spot: { x: number; y: number } | null = null; // in window pixels
    const world = build({ scene, renderer, wake });

    const pointerNow = () => {
      if (!spot) return null;
      const r = host.getBoundingClientRect();
      const x = ((spot.x - r.left) / r.width) * 2 - 1;
      const y = -((spot.y - r.top) / r.height) * 2 + 1;
      return Math.abs(x) <= 1 && Math.abs(y) <= 1 ? { x, y } : null;
    };

    function draw(now: number) {
      frame = 0;
      const dt = Math.min(64, last ? now - last : 16);
      last = now;
      // the same glide at any screen refresh rate
      const k = 1 - Math.exp(-dt / 110);
      let gap = 0;
      for (const key of ['progress', 'enter', 'px', 'py'] as const) {
        at[key] += (aim[key] - at[key]) * k;
        gap += Math.abs(aim[key] - at[key]);
      }
      const alive = world.frame({ ...at, now, dt, pointer: pointerNow() });
      renderer.render(scene, camera);
      if (alive || gap > 0.0008) wake();
      else last = 0;
    }

    const scroll = () => {
      const box = root.getBoundingClientRect();
      aim.progress = clamp(-box.top / (box.height - window.innerHeight));
      aim.enter = clamp(1 - box.top / window.innerHeight);
      onScroll(aim.progress);
      if (touching) spot = null; // a tap is forgotten once the page moves on
      wake();
    };
    const resize = () => {
      const { clientWidth: pw, clientHeight: ph } = host;
      if (!pw || !ph) return;
      renderer.setSize(pw, ph);
      camera.aspect = pw / ph;
      camera.updateProjectionMatrix();
      const h = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      world.resize({ w: h * camera.aspect, h, tall: camera.aspect < 0.95 });
      scroll();
    };

    const ray = new THREE.Raycaster();
    const under = (e: MouseEvent) => {
      const r = host.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
      return world.link?.(ray) ?? null;
    };
    const move = (e: PointerEvent) => {
      touching = e.pointerType !== 'mouse';
      spot = { x: e.clientX, y: e.clientY };
      wake();
      if (touching) return;
      const r = host.getBoundingClientRect();
      aim.px = (e.clientX - r.left) / r.width - 0.5;
      aim.py = (e.clientY - r.top) / r.height - 0.5;
      host.style.cursor = under(e) ? 'pointer' : '';
    };
    const leave = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return; // lifting a finger keeps the choice
      spot = null;
      aim.px = aim.py = 0;
      wake();
    };
    const click = (e: MouseEvent) => {
      const url = under(e);
      if (url) window.open(url, '_blank', 'noopener,noreferrer');
    };

    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) scroll();
      else {
        cancelAnimationFrame(frame);
        frame = last = 0;
      }
    });
    seen.observe(root);
    const sized = new ResizeObserver(resize);
    sized.observe(host);
    resize();
    window.addEventListener('scroll', scroll, { passive: true });
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerdown', move);
    host.addEventListener('pointerleave', leave);
    host.addEventListener('click', click);

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      seen.disconnect();
      sized.disconnect();
      window.removeEventListener('scroll', scroll);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerdown', move);
      host.removeEventListener('pointerleave', leave);
      host.removeEventListener('click', click);
      world.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return { section, holder, wake: () => waker.current() };
}

/** Keeps track of the card being shown and scrolls to a chosen one. */
export function useSteps(count: number, from: number) {
  const [active, setActive] = useState(0);
  const toStep = (progress: number) => setActive(Math.round(settle(clamp((progress - from) / (1 - from)) * (count - 1))));
  const jump = (el: HTMLElement, i: number) => {
    const progress = from + (i / (count - 1)) * (1 - from);
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + progress * (el.offsetHeight - window.innerHeight), behavior: 'smooth' });
  };
  return { active, toStep, jump };
}
