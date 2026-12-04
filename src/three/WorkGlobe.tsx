import React from 'react';
import * as THREE from 'three';
import { PROJECTS } from '../content';
import { blank, card, chips, lines, LOOKS, texture, whenFontsReady } from './cards';
import { ease, Kit, Scene3D, settle, useStage, useSteps } from './stage';

type Project = (typeof PROJECTS)[number];
const out = { target: '_blank', rel: 'noreferrer' } as const;
const INTRO = 0.1; // share of the scroll kept for the title to arrive
const DEPTH = 2.2; // how far in front of the globe's middle the nearest card floats
const NEAR = (10 - DEPTH) / 10; // near things look bigger, so they are made smaller by this

function paint(canvas: HTMLCanvasElement, p: Project, i: number, tall: boolean, shot?: HTMLImageElement) {
  const w = tall ? 900 : 1400;
  const h = tall ? 1100 : 820;
  const headH = tall ? 300 : 250;
  const look = LOOKS[i % LOOKS.length];
  const g = blank(canvas, w, h, headH, look.head);
  const pad = 56;
  g.fillStyle = look.title;
  g.font = '700 28px Manrope, sans-serif';
  g.fillText(`${String(i + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`, pad, 68);
  const title = p.title.toUpperCase();
  let size = tall ? 70 : 78;
  const dots = () => (g.font = `900 ${size}px Doto, monospace`);
  dots();
  while (g.measureText(title).width > (w - pad * 2) * (tall ? 1.8 : 1) && size > 44) {
    size -= 4;
    dots();
  }
  const after = lines(g, title, pad, 76 + size, w - pad * 2, size);
  g.font = '700 25px Manrope, sans-serif';
  lines(g, p.tags.toUpperCase(), pad, Math.max(after - 14, headH - 40), w - pad * 2, 32);

  const textW = tall ? w - pad * 2 : w * 0.43 - pad;
  g.fillStyle = '#12102a';
  g.font = '400 32px Manrope, sans-serif';
  const y = lines(g, p.text, pad, headH + 68, textW, 47) + 12;
  chips(g, p.tech, pad, y, textW);

  const box = tall ? { x: pad, y: 740, w: w - pad * 2, h: 310 } : { x: w * 0.47, y: headH + 36, w: w * 0.53 - pad, h: h - headH - 82 };
  g.fillStyle = '#12102a';
  g.beginPath();
  g.roundRect(box.x, box.y, box.w, box.h, 28);
  g.fill();
  if (shot) {
    const k = Math.min((box.w - 32) / shot.width, (box.h - 32) / shot.height);
    g.drawImage(shot, box.x + (box.w - shot.width * k) / 2, box.y + (box.h - shot.height * k) / 2, shot.width * k, shot.height * k);
  } else if (p.flow) {
    const row = (box.h - 30) / p.flow.length;
    p.flow.forEach((step, n) => {
      const mid = box.y + 15 + n * row + row / 2;
      g.fillStyle = '#d4ff4a';
      g.beginPath();
      g.arc(box.x + 60, mid, 27, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#12102a';
      g.font = '900 32px Doto, monospace';
      g.fillText(String(n + 1), box.x + 50, mid + 11);
      g.fillStyle = '#ffffff';
      g.font = '700 30px Manrope, sans-serif';
      g.fillText(step, box.x + 112, mid + 10);
    });
  }
}

function paintTitle(canvas: HTMLCanvasElement) {
  canvas.width = 1600;
  canvas.height = 420;
  const g = canvas.getContext('2d')!;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '900 290px Doto, monospace';
  g.shadowColor = '#3b46f2';
  g.shadowBlur = 50;
  g.fillStyle = '#d4ff4a';
  g.fillText('MY WORK', 800, 215, 1500);
}

/** A turning dotted globe, a title rising out of it, and the projects circling around. */
function build({ scene, renderer, wake }: Kit): Scene3D {
  const plane = new THREE.PlaneGeometry(1, 1);

  // the globe: dots spread evenly over a ball, with a few rings around it
  const count = 1500;
  const spots = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996;
    spots.set([Math.cos(a) * r, y, Math.sin(a) * r], i * 3);
  }
  const dotGeometry = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(spots, 3));
  const dotMaterial = new THREE.PointsMaterial({ color: '#9aa2ff', size: 0.045, transparent: true, depthWrite: false });
  const ringGeometry = new THREE.BufferGeometry().setFromPoints(
    Array.from({ length: 129 }, (_, i) => new THREE.Vector3(Math.cos((i / 128) * Math.PI * 2), 0, Math.sin((i / 128) * Math.PI * 2)))
  );
  const ringMaterial = new THREE.LineBasicMaterial({ color: '#6d76ff', transparent: true, opacity: 0.4, depthWrite: false });
  const globe = new THREE.Group();
  globe.add(new THREE.Points(dotGeometry, dotMaterial));
  for (const y of [0, 0.5, -0.5]) {
    const ring = new THREE.Line(ringGeometry, ringMaterial);
    ring.position.y = y;
    ring.scale.setScalar(Math.sqrt(1 - y * y));
    globe.add(ring);
  }
  for (let i = 0; i < 4; i++) {
    const ring = new THREE.Line(ringGeometry, ringMaterial);
    ring.rotation.set(Math.PI / 2, (i * Math.PI) / 4, 0, 'YXZ'); // stand the ring up, then turn it
    globe.add(ring);
  }
  scene.add(globe);

  const titleCanvas = document.createElement('canvas');
  paintTitle(titleCanvas);
  const titleMap = texture(renderer, titleCanvas);
  const titleMaterial = new THREE.MeshBasicMaterial({ map: titleMap, transparent: true, depthWrite: false });
  const title = new THREE.Mesh(plane, titleMaterial);
  scene.add(title);

  const cards = PROJECTS.map(() => card(renderer, plane));
  cards.forEach((c) => scene.add(c.mesh));
  const shots: (HTMLImageElement | undefined)[] = [];
  let view = { w: 1, h: 1, tall: false };
  let size = { cw: 1, ch: 1, radius: 1 };
  let front = 0;
  let spin = 0;
  let painted = false;
  let gone = false;

  const repaint = (i: number) => {
    paint(cards[i].canvas, PROJECTS[i], i, view.tall, shots[i]);
    cards[i].refresh();
    wake();
  };
  const repaintAll = () => {
    if (gone) return;
    painted = true;
    cards.forEach((_, i) => repaint(i));
  };
  whenFontsReady(() => {
    if (gone) return;
    paintTitle(titleCanvas);
    titleMap.needsUpdate = true;
    repaintAll();
  });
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

  return {
    resize(v) {
      const changed = !painted || v.tall !== view.tall;
      view = v;
      const ratio = v.tall ? 900 / 1100 : 1400 / 820;
      // sizes are chosen as seen on screen
      const seen = Math.min(v.w * (v.tall ? 0.84 : 0.66), v.h * (v.tall ? 0.6 : 0.58) * ratio);
      size = { cw: seen * NEAR, ch: (seen / ratio) * NEAR, radius: Math.min(v.h * 0.4, v.w * 0.47) };
      if (changed) repaintAll();
    },
    frame({ progress, enter, px, py, dt }) {
      spin += dt * 0.00012;
      const rise = ease(enter * 0.85 + (progress / INTRO) * 0.15);
      const pos = settle(Math.min(1, Math.max(0, (progress - INTRO) / (1 - INTRO))) * (PROJECTS.length - 1));
      front = Math.round(pos);

      globe.scale.setScalar(size.radius * (0.55 + rise * 0.45));
      globe.rotation.set(0.35 + py * 0.25, spin - pos * 1.1 + px * 0.6, -0.12);

      const tw = Math.min(view.w * 0.88, view.h * 1.05) * (0.25 + rise * 0.75);
      title.scale.set(tw, (tw * 420) / 1600, 1);
      title.position.set(0, view.h * (view.tall ? 0.37 : 0.355) * rise, 0.2);
      titleMaterial.opacity = rise;

      cards.forEach((c, i) => {
        const a = ((i - pos) / PROJECTS.length) * Math.PI * 2;
        const facing = (Math.cos(a) + 1) / 2; // 1 at the front, 0 at the back
        const spread = view.w * (view.tall ? 0.46 : 0.37);
        const low = -view.h * (view.tall ? 0.1 : 0.15) * NEAR;
        const scale = (0.45 + facing * facing * 0.55) * (0.2 + rise * 0.8);
        c.mesh.scale.set(size.cw * scale, size.ch * scale, 1);
        c.mesh.position.set(Math.sin(a) * spread * rise, low * facing * rise + view.h * 0.06 * (1 - facing), Math.cos(a) * DEPTH * rise);
        c.mesh.rotation.set(-py * 0.1 * facing, Math.sin(a) * 0.55 + px * 0.16 * facing, -Math.sin(a) * 0.06);
        c.shade((1 - facing) * 0.72);
      });
      return true; // the globe keeps revolving while it is on screen
    },
    link: (ray) => (ray.intersectObject(cards[front].mesh, false).length ? PROJECTS[front].repo : null),
    dispose() {
      gone = true;
      cards.forEach((c) => c.dispose());
      [plane, dotGeometry, ringGeometry].forEach((x) => x.dispose());
      [dotMaterial, ringMaterial, titleMaterial].forEach((x) => x.dispose());
      titleMap.dispose();
    },
  };
}

export default function WorkGlobe({ onFail }: { onFail: () => void }) {
  const { active, toStep, jump } = useSteps(PROJECTS.length, INTRO);
  const { section, holder } = useStage(build, toStep, onFail);
  const p = PROJECTS[active];
  return (
    <section ref={section} id="projects" className="show night" style={{ height: `${150 + (PROJECTS.length - 1) * 80}vh` }}>
      <div className="show-stick">
        <h2 className="sr">My Work</h2>
        <div ref={holder} className="show-stage" aria-hidden="true" />
        <div className="show-bar wrap">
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
              <button key={q.title} type="button" aria-label={`Show ${q.title}`} aria-current={i === active} onClick={() => jump(section.current!, i)} />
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
