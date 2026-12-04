import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { PROJECTS } from './content';

type Project = (typeof PROJECTS)[number];

const LOOKS = [
  { head: '#12102a', title: '#d4ff4a' },
  { head: '#3b46f2', title: '#ffffff' },
  { head: '#d4ff4a', title: '#12102a' },
  { head: '#8b3bf2', title: '#ffffff' },
  { head: '#12102a', title: '#6ee7ff' },
];

const out = { target: '_blank', rel: 'noreferrer' } as const;

/** Writes text over several lines and returns where the next line would go. */
function lines(g: CanvasRenderingContext2D, text: string, x: number, y: number, width: number, height: number) {
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && g.measureText(next).width > width) {
      g.fillText(line, x, y);
      y += height;
      line = word;
    } else line = next;
  }
  g.fillText(line, x, y);
  return y + height;
}

/** Paints one project card onto a canvas, which becomes the card's picture. */
function paint(canvas: HTMLCanvasElement, p: Project, i: number, tall: boolean, shot?: HTMLImageElement) {
  const w = (canvas.width = tall ? 900 : 1400);
  const h = (canvas.height = tall ? 1200 : 860);
  const g = canvas.getContext('2d')!;
  const look = LOOKS[i % LOOKS.length];
  const pad = 56;

  g.beginPath();
  g.roundRect(0, 0, w, h, 48);
  g.clip();
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, w, h);

  const headH = tall ? 330 : 250;
  g.fillStyle = look.head;
  g.fillRect(0, 0, w, headH);
  g.fillStyle = look.title;
  g.textBaseline = 'alphabetic';
  g.font = '700 28px Manrope, sans-serif';
  g.fillText(`${String(i + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`, pad, 70);
  let size = tall ? 70 : 78;
  const title = p.title.toUpperCase();
  const dots = () => (g.font = `900 ${size}px Doto, monospace`);
  dots();
  while (g.measureText(title).width > (w - pad * 2) * (tall ? 1.9 : 1) && size > 44) {
    size -= 4;
    dots();
  }
  const after = lines(g, title, pad, 80 + size, w - pad * 2, size);
  g.font = '700 25px Manrope, sans-serif';
  lines(g, p.tags.toUpperCase(), pad, Math.max(after - 14, headH - 44), w - pad * 2, 32);

  const textW = tall ? w - pad * 2 : w * 0.43 - pad;
  g.fillStyle = '#12102a';
  g.font = '400 31px Manrope, sans-serif';
  let y = lines(g, p.text, pad, headH + 72, textW, 46) + 16;
  g.font = '700 24px Manrope, sans-serif';
  let x = pad;
  for (const t of p.tech) {
    const chip = g.measureText(t).width + 40;
    if (x + chip > pad + textW) {
      x = pad;
      y += 62;
    }
    g.fillStyle = '#d9dbe4';
    g.beginPath();
    g.roundRect(x, y, chip, 48, 24);
    g.fill();
    g.fillStyle = '#12102a';
    g.fillText(t, x + 20, y + 33);
    x += chip + 12;
  }

  const box = tall ? { x: pad, y: 800, w: w - pad * 2, h: 340 } : { x: w * 0.47, y: headH + 40, w: w * 0.53 - pad, h: h - headH - 90 };
  g.fillStyle = '#12102a';
  g.beginPath();
  g.roundRect(box.x, box.y, box.w, box.h, 28);
  g.fill();
  if (shot) {
    const k = Math.min((box.w - 32) / shot.width, (box.h - 32) / shot.height);
    g.drawImage(shot, box.x + (box.w - shot.width * k) / 2, box.y + (box.h - shot.height * k) / 2, shot.width * k, shot.height * k);
  } else if (p.flow) {
    const row = (box.h - 40) / p.flow.length;
    p.flow.forEach((step, n) => {
      const top = box.y + 20 + n * row;
      g.fillStyle = '#d4ff4a';
      g.beginPath();
      g.arc(box.x + 62, top + row / 2, 28, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#12102a';
      g.font = '900 32px Doto, monospace';
      g.fillText(String(n + 1), box.x + 52, top + row / 2 + 11);
      g.fillStyle = '#ffffff';
      g.font = '700 29px Manrope, sans-serif';
      g.fillText(step, box.x + 116, top + row / 2 + 10);
    });
  }
}

/** The project cards as an overlapping pile in 3D. Scrolling deals the top card away. */
export default function Deck({ onFail }: { onFail: () => void }) {
  const section = useRef<HTMLElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const last = PROJECTS.length - 1;

  useEffect(() => {
    const host = holder.current!;
    const root = section.current!;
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
    const plane = new THREE.PlaneGeometry(1, 1);

    let tall = false;
    let gone = false;
    const shots: (HTMLImageElement | undefined)[] = [];
    const cards = PROJECTS.map(() => {
      const canvas = document.createElement('canvas');
      const map = new THREE.CanvasTexture(canvas);
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const mesh = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map, transparent: true, alphaTest: 0.4 }));
      const shade = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map, color: '#000000', transparent: true, depthWrite: false }));
      shade.position.z = 0.004;
      mesh.add(shade);
      scene.add(mesh);
      return { canvas, map, mesh, shade };
    });
    const repaint = (i: number) => {
      paint(cards[i].canvas, PROJECTS[i], i, tall, shots[i]);
      cards[i].map.dispose(); // the picture may have changed size
      cards[i].map.needsUpdate = true;
      wake();
    };

    let size = { w: 1, h: 1, cw: 1, ch: 1 };
    let target = 0;
    let shown = 0;
    let frame = 0;
    let visible = false;
    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };

    const draw = () => {
      frame = 0;
      shown += (target - shown) * 0.12;
      pointer.sx += (pointer.x - pointer.sx) * 0.1;
      pointer.sy += (pointer.y - pointer.sy) * 0.1;
      const step = size.cw * (tall ? 0.025 : 0.032);
      cards.forEach(({ mesh, shade }, i) => {
        const d = i - shown;
        const leave = Math.max(0, -d);
        const back = Math.max(0, d);
        mesh.visible = leave < 0.995;
        mesh.scale.set(size.cw, size.ch, 1);
        mesh.position.set(
          -step * 1.6 + back * step - leave * size.w * 0.35,
          -size.ch * 0.08 + back * size.ch * 0.062 + leave * size.h * 1.15,
          -back * 0.6 + leave * 0.8
        );
        mesh.rotation.set(-pointer.sy * 0.12 - leave * 0.5, pointer.sx * 0.18, -back * 0.022 + leave * 0.4);
        mesh.renderOrder = PROJECTS.length - i;
        shade.renderOrder = mesh.renderOrder;
        (shade.material as THREE.MeshBasicMaterial).opacity = Math.min(0.55, back * 0.16);
      });
      renderer.render(scene, camera);
      const moving = Math.abs(target - shown) + Math.abs(pointer.x - pointer.sx) + Math.abs(pointer.y - pointer.sy);
      if (moving > 0.002) wake();
    };
    // draw only when something changed and the cards are on screen
    function wake() {
      if (!frame && visible && !gone) frame = requestAnimationFrame(draw);
    }

    const resize = () => {
      const { clientWidth: pw, clientHeight: ph } = host;
      if (!pw || !ph) return;
      renderer.setSize(pw, ph);
      camera.aspect = pw / ph;
      camera.updateProjectionMatrix();
      const h = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const w = h * camera.aspect;
      const wasTall = tall;
      tall = camera.aspect < 0.95;
      const ratio = tall ? 900 / 1200 : 1400 / 860;
      const cw = Math.min(w * (tall ? 0.86 : 0.76), h * 0.7 * ratio);
      size = { w, h, cw, ch: cw / ratio };
      if (wasTall !== tall) cards.forEach((_, i) => repaint(i));
      wake();
    };

    const scroll = () => {
      const box = root.getBoundingClientRect();
      const at = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight))) * last;
      // each card rests for a while before the next one takes over
      const whole = Math.floor(at);
      const part = Math.min(1, Math.max(0, (at - whole - 0.25) / 0.5));
      target = whole + part * part * (3 - 2 * part);
      setActive(Math.round(target));
      wake();
    };

    const ray = new THREE.Raycaster();
    const hit = (e: MouseEvent) => {
      const r = host.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
      const front = Math.round(shown);
      return ray.intersectObject(cards[front].mesh, false).length ? front : -1;
    };
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      if (e.pointerType === 'mouse') {
        pointer.x = (e.clientX - r.left) / r.width - 0.5;
        pointer.y = (e.clientY - r.top) / r.height - 0.5;
        host.style.cursor = hit(e) < 0 ? '' : 'pointer';
        wake();
      }
    };
    const leave = () => {
      pointer.x = pointer.y = 0;
      wake();
    };
    const click = (e: MouseEvent) => {
      const i = hit(e);
      if (i >= 0) window.open(PROJECTS[i].repo, '_blank', 'noopener,noreferrer');
    };

    resize();
    cards.forEach((_, i) => repaint(i));
    document.fonts.load('900 70px Doto').then(() => document.fonts.ready).then(() => !gone && cards.forEach((_, i) => repaint(i)));
    PROJECTS.forEach((p, i) => {
      if (!p.image) return;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        shots[i] = img;
        if (!gone) repaint(i);
      };
      img.src = p.image;
    });

    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) scroll();
    });
    seen.observe(root);
    const sized = new ResizeObserver(resize);
    sized.observe(host);
    window.addEventListener('scroll', scroll, { passive: true });
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    host.addEventListener('click', click);

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      seen.disconnect();
      sized.disconnect();
      window.removeEventListener('scroll', scroll);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      host.removeEventListener('click', click);
      cards.forEach((c) => {
        c.map.dispose();
        (c.mesh.material as THREE.Material).dispose();
        (c.shade.material as THREE.Material).dispose();
      });
      plane.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  const jump = (i: number) => {
    const el = section.current!;
    window.scrollTo({ top: el.offsetTop + (i / last) * (el.offsetHeight - window.innerHeight), behavior: 'smooth' });
  };
  const p = PROJECTS[active];

  return (
    <section ref={section} id="projects" className="deck" style={{ height: `${100 + last * 85}vh` }}>
      <div className="deck-stick">
        <h2 className="dots wrap">Projects</h2>
        <div ref={holder} className="deck-stage" aria-hidden="true" />
        <div className="deck-bar wrap">
          <div className="links">
            <a className="pill" href={p.repo} {...out}>
              View code ↗<span className="sr"> for {p.title}</span>
            </a>
            {p.demo && (
              <a className="pill hot" href={p.demo} {...out}>
                Live demo ↗
              </a>
            )}
          </div>
          <div className="steps">
            {PROJECTS.map((q, i) => (
              <button key={q.title} type="button" aria-label={`Show ${q.title}`} aria-current={i === active} onClick={() => jump(i)} />
            ))}
          </div>
        </div>
        {/* the same words for screen readers, since the cards are pictures */}
        <div className="sr" aria-live="polite">
          <h3>{p.title}</h3>
          <p>
            {p.tags}. {p.text} Built with {p.tech.join(', ')}.
          </p>
        </div>
      </div>
    </section>
  );
}
