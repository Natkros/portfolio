import React from 'react';
import * as THREE from 'three';
import { TIMELINE } from '../content';
import { blank, card, lines, LOOKS, texture, whenFontsReady } from './cards';
import { Kit, Scene3D, settle, useStage, useSteps } from './stage';

type Entry = (typeof TIMELINE)[number];
const FLASH = 750; // how long one flash lasts, in milliseconds
const GAP = 450; // never flash more often than about twice a second

function paint(canvas: HTMLCanvasElement, t: Entry, i: number, tall: boolean) {
  const w = tall ? 900 : 1300;
  const h = tall ? 1080 : 780;
  const headH = tall ? 440 : 340;
  const look = LOOKS[(i + 1) % LOOKS.length];
  const g = blank(canvas, w, h, headH, look.head);
  const pad = 60;
  g.fillStyle = look.title;
  g.font = '700 27px Manrope, sans-serif';
  lines(g, t.role.toUpperCase(), pad, 78, w - pad * 2, 34);
  const when = t.when.toUpperCase();
  let size = tall ? 104 : 108;
  const dots = () => (g.font = `900 ${size}px Doto, monospace`);
  dots();
  if (tall) {
    const [a, b] = when.split(' – ');
    g.fillText(b ? `${a} –` : a, pad, 240, w - pad * 2);
    if (b) g.fillText(b, pad, 240 + size, w - pad * 2);
  } else {
    while (g.measureText(when).width > w - pad * 2 && size > 56) {
      size -= 4;
      dots();
    }
    g.fillText(when, pad, 240);
  }
  g.fillStyle = '#12102a';
  g.font = '700 50px Manrope, sans-serif';
  const y = lines(g, t.name, pad, headH + 88, w - pad * 2, 60);
  g.font = '400 32px Manrope, sans-serif';
  lines(g, t.text, pad, y + 2, w - pad * 2, 47);
}

/** A soft rounded shape used as the light around a card. */
function glowPicture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  g.shadowColor = '#ffffff';
  g.shadowBlur = 36;
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.roundRect(44, 44, 168, 168, 22);
  g.fill();
  return c;
}

/** A band of light that crosses a card once. */
const sweep = (map: THREE.Texture) =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { map: { value: map }, at: { value: 0 }, power: { value: 0 } },
    vertexShader: 'varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D map; uniform float at; uniform float power; varying vec2 v;
      void main() {
        float line = v.x * 0.75 + (1.0 - v.y) * 0.25;
        float band = smoothstep(0.22, 0.0, abs(line - (at * 1.5 - 0.25)));
        gl_FragColor = vec4(0.9, 1.0, 0.55, texture2D(map, v).a * band * power);
      }`,
  });

/** Cards arrive one by one, flash as they land, and stay behind as a fanned pile. */
function build({ scene, renderer, wake }: Kit): Scene3D {
  const plane = new THREE.PlaneGeometry(1, 1);
  const glowMap = texture(renderer, glowPicture());
  const cards = TIMELINE.map(() => {
    const c = card(renderer, plane);
    const shineMaterial = sweep(c.map);
    const shine = new THREE.Mesh(plane, shineMaterial);
    shine.position.z = 0.008;
    c.mesh.add(shine);
    const glowMaterial = new THREE.MeshBasicMaterial({ map: glowMap, color: '#3b46f2', transparent: true, depthWrite: false });
    const glow = new THREE.Mesh(plane, glowMaterial);
    glow.position.z = -0.03;
    glow.scale.set(1.34, 1.46, 1);
    c.mesh.add(glow);
    scene.add(c.mesh);
    return { ...c, shineMaterial, glowMaterial, flashed: -1e9 };
  });
  let view = { w: 1, h: 1, tall: false };
  let size = { cw: 1, ch: 1 };
  let front = -1;
  let lastFlash = -1e9;
  let painted = false;
  let gone = false;
  const repaintAll = () => {
    if (gone) return;
    painted = true;
    cards.forEach((c, i) => {
      paint(c.canvas, TIMELINE[i], i, view.tall);
      c.refresh();
    });
    wake();
  };
  whenFontsReady(repaintAll);

  return {
    resize(v) {
      const changed = !painted || v.tall !== view.tall;
      view = v;
      const ratio = v.tall ? 900 / 1080 : 1300 / 780;
      const cw = Math.min(v.w * (v.tall ? 0.76 : 0.6), v.h * (v.tall ? 0.7 : 0.68) * ratio);
      size = { cw, ch: cw / ratio };
      if (changed) repaintAll();
    },
    frame({ progress, enter, px, py, now }) {
      const pos = settle(progress * (TIMELINE.length - 1)) - (1 - Math.min(1, enter));
      const next = Math.round(pos);
      if (next !== front && next >= 0 && enter > 0.7 && now - lastFlash > GAP) {
        front = next;
        lastFlash = cards[next].flashed = now;
      }
      let busy = false;
      const fan = view.tall ? 0.03 : 0.065;
      cards.forEach((c, i) => {
        const d = i - pos;
        const coming = Math.max(0, d);
        const past = Math.max(0, -d);
        const side = i % 2 ? 1 : -1; // cards arrive from alternate sides
        c.mesh.visible = coming < 0.995;
        c.mesh.scale.set(size.cw * (1 + coming * 0.12), size.ch * (1 + coming * 0.12), 1);
        c.mesh.position.set(
          // the whole pile drifts right a little, so it stays centred as it grows to the left
          (Math.min(Math.max(pos, 0), 4) * 0.5 - past) * size.cw * fan + coming * side * view.w * 1.05,
          past * size.ch * 0.06 - size.ch * 0.08 - coming * view.h * 0.22,
          -past * 0.5 + coming * 1.4
        );
        c.mesh.rotation.set(-py * 0.12, px * 0.2 - coming * side * 0.8, past * 0.03 * (i % 2 ? -1 : 1) + coming * side * 0.35);
        c.shade(Math.min(0.62, past * 0.2));

        const t = (now - c.flashed) / FLASH;
        const on = t >= 0 && t < 1;
        busy ||= on;
        const pulse = on ? Math.sin(t * Math.PI) : 0;
        c.shineMaterial.uniforms.at.value = on ? t : 0;
        c.shineMaterial.uniforms.power.value = pulse * 0.9;
        c.glowMaterial.opacity = Math.max(0, 1 - Math.abs(d) * 1.6) * 0.35 + pulse * 0.65;
        c.glowMaterial.color.set(on ? '#b4f000' : '#3b46f2');
      });
      return busy;
    },
    dispose() {
      gone = true;
      cards.forEach((c) => {
        c.dispose();
        c.shineMaterial.dispose();
        c.glowMaterial.dispose();
      });
      glowMap.dispose();
      plane.dispose();
    },
  };
}

export default function TimelineStack({ onFail }: { onFail: () => void }) {
  const { active, toStep, jump } = useSteps(TIMELINE.length, 0);
  const { section, holder } = useStage(build, toStep, onFail);
  const t = TIMELINE[active];
  return (
    <section ref={section} id="timeline" className="show" style={{ height: `${100 + (TIMELINE.length - 1) * 70}vh` }}>
      <div className="show-stick">
        <h2 className="dots wrap">Timeline</h2>
        <div ref={holder} className="show-stage" aria-hidden="true" />
        <div className="show-bar wrap">
          <p className="tag">
            {active + 1} / {TIMELINE.length} · {t.name}
          </p>
          <div className="steps">
            {TIMELINE.map((q, i) => (
              <button key={q.name} type="button" aria-label={`Show ${q.name}`} aria-current={i === active} onClick={() => jump(section.current!, i)} />
            ))}
          </div>
        </div>
        <div className="sr" aria-live="polite">
          <h3>{t.name}</h3>
          <p>
            {t.role}, {t.when}. {t.text}
          </p>
        </div>
      </div>
    </section>
  );
}
