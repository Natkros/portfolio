import React, { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { SKILLS } from '../content';
import { texture, whenFontsReady } from './cards';
import { Kit, Scene3D, useStage } from './stage';

// certifications are long titles rather than keywords, so they are listed underneath instead
const GROUPS = SKILLS.filter(([group]) => group !== 'Certifications');
const CERTIFICATES = SKILLS.find(([group]) => group === 'Certifications')?.[1] ?? [];
const COLOURS = ['#d4ff4a', '#6ee7ff', '#ff9be8', '#ffffff'];
const WORDS = GROUPS.flatMap(([group, items], g) => items.map((word) => ({ word, group, colour: COLOURS[g % COLOURS.length] })));

function paintWord(canvas: HTMLCanvasElement, word: string, colour: string) {
  canvas.width = 1024;
  canvas.height = 256;
  const g = canvas.getContext('2d')!;
  let size = 176;
  const dots = () => (g.font = `900 ${size}px Doto, monospace`);
  dots();
  while (g.measureText(word).width > 980 && size > 60) {
    size -= 4;
    dots();
  }
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.shadowColor = colour;
  g.shadowBlur = 34;
  g.fillStyle = colour;
  g.fillText(word, 512, 134);
  g.shadowBlur = 0;
  g.fillText(word, 512, 134);
}

/** The thing a word hides behind: a small ball of dots. */
function paintHideout(colour: string) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const g = canvas.getContext('2d')!;
  g.fillStyle = colour;
  for (let i = 0; i < 70; i++) {
    const r = Math.sqrt((i + 0.5) / 70) * 100;
    const a = i * 2.39996;
    g.globalAlpha = 1 - r / 150;
    g.beginPath();
    g.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 5.5, 0, Math.PI * 2);
    g.fill();
  }
  return canvas;
}

function paintRing() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const g = canvas.getContext('2d')!;
  g.fillStyle = '#ffffff';
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    g.beginPath();
    g.arc(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112, 5, 0, Math.PI * 2);
    g.fill();
  }
  return canvas;
}

type Report = { onShow: (index: number) => void; showAll: () => boolean };

/**
 * Every keyword hides behind a ball of dots. Pointing at one (or tapping it)
 * brings the word out, large. Without a pointer, scrolling seeks them one by one.
 */
const build = (report: Report) => ({ scene, renderer, wake }: Kit): Scene3D => {
  const plane = new THREE.PlaneGeometry(1, 1);
  const flat = (map: THREE.Texture) => new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, depthTest: false });
  const ringMap = texture(renderer, paintRing());
  const hideMaps = COLOURS.map((c) => texture(renderer, paintHideout(c)));

  const items = WORDS.map((w, i) => {
    const canvas = document.createElement('canvas');
    paintWord(canvas, w.word, w.colour);
    const wordMap = texture(renderer, canvas);
    const label = new THREE.Mesh(plane, flat(wordMap));
    const hide = new THREE.Mesh(plane, flat(hideMaps[COLOURS.indexOf(w.colour)]));
    const ring = new THREE.Mesh(plane, flat(ringMap));
    scene.add(hide, ring, label);
    // a little disorder, always the same, so the hiding places do not look like a table
    const jitterX = Math.sin(i * 12.9898) * 0.5;
    const jitterY = Math.sin(i * 78.233) * 0.5;
    return { ...w, canvas, wordMap, label, hide, ring, jitterX, jitterY, x: 0, y: 0, tidyX: 0, tidyY: 0, out: 0, open: 0 };
  });

  let view = { w: 1, h: 1, tall: false };
  let grid = { cols: 6, rows: 4, cw: 1, ch: 1 };
  let shown = -2;
  let gone = false;
  whenFontsReady(() => {
    if (gone) return;
    items.forEach((it) => {
      paintWord(it.canvas, it.word, it.colour);
      it.wordMap.needsUpdate = true;
    });
    wake();
  });

  return {
    resize(v) {
      view = v;
      const cols = v.tall ? 4 : 6;
      const rows = Math.ceil(items.length / cols);
      grid = { cols, rows, cw: (v.w * 0.94) / cols, ch: (v.h * 0.94) / rows };
      items.forEach((it, i) => {
        it.x = ((i % cols) - (cols - 1) / 2 + it.jitterX * 0.45) * grid.cw;
        it.y = ((rows - 1) / 2 - Math.floor(i / cols) + it.jitterY * 0.4) * grid.ch;
        const across = v.tall ? 2 : 4;
        const down = Math.ceil(items.length / across);
        it.tidyX = ((i % across) - (across - 1) / 2) * ((v.w * 0.94) / across);
        it.tidyY = ((down - 1) / 2 - Math.floor(i / across)) * ((v.h * 0.94) / down);
      });
    },
    frame({ progress, enter, pointer, now, dt }) {
      const all = report.showAll();
      let found = -1;
      if (pointer) {
        // the nearest hiding place within reach of the pointer
        const px = (pointer.x * view.w) / 2;
        const py = (pointer.y * view.h) / 2;
        let best = 1;
        items.forEach((it, i) => {
          const d = Math.hypot((px - it.x) / (grid.cw * 0.7), (py - it.y) / (grid.ch * 0.7));
          if (d < best) {
            best = d;
            found = i;
          }
        });
      } else if (enter > 0.85) {
        found = Math.min(items.length - 1, Math.floor(progress * items.length));
      }
      if (found !== shown) {
        shown = found;
        report.onShow(found);
      }

      const k = (speed: number) => 1 - Math.exp(-dt / speed);
      const unit = Math.min(grid.cw, grid.ch);
      const big = Math.min(view.w * 0.9, grid.cw * (view.tall ? 3 : 2.5));
      const dim = found >= 0 && !all ? 0.4 : 1;
      let moving = false;
      items.forEach((it, i) => {
        const goal = all || i === found ? 1 : 0;
        it.out += (goal - it.out) * k(goal ? 90 : 220); // quick to appear, slower to slip away
        if (Math.abs(goal - it.out) > 0.002) moving = true;
        const o = it.out;
        const arrive = Math.min(1, Math.max(0, enter * 1.8 - (i % 7) * 0.09));
        const bobX = Math.cos(now * 0.0007 + i * 1.7) * unit * 0.05;
        const bobY = Math.sin(now * 0.0009 + i) * unit * 0.07 + (progress - 0.5) * it.jitterX * grid.ch * 0.5;
        it.open += ((all ? 1 : 0) - it.open) * k(140);
        if (Math.abs((all ? 1 : 0) - it.open) > 0.002) moving = true;
        const loose = 1 - it.open;
        const x = it.x * loose + it.tidyX * it.open + bobX * loose;
        const y = it.y * loose + it.tidyY * it.open + bobY * loose - (1 - arrive) * view.h * 0.25;

        it.hide.position.set(x, y, 0);
        it.hide.scale.setScalar(unit * (0.62 + Math.sin(now * 0.002 + i * 2) * 0.04) * (1 + o * 0.7) * arrive);
        it.hide.rotation.z = now * 0.0002 * (i % 2 ? 1 : -1) + o * 2;
        (it.hide.material as THREE.MeshBasicMaterial).opacity = (1 - o) * 0.9 * dim * arrive;

        it.ring.position.set(x, y, 0);
        it.ring.scale.setScalar(unit * (0.5 + o * 1.5));
        it.ring.rotation.z = o * 1.5;
        (it.ring.material as THREE.MeshBasicMaterial).opacity = i === found && !all ? Math.sin(Math.min(1, o) * Math.PI) * 0.7 : 0;

        // one word comes out large; with "show all" they stay small enough to fit side by side
        const width = (all ? ((view.w * 0.94) / (view.tall ? 2 : 4)) * 0.96 : big) * (0.3 + o * 0.7);
        const limit = Math.max(0, (view.w - width) / 2);
        const wx = all ? x : x + (Math.min(limit, Math.max(-limit, x)) - x) * o; // stay inside the screen
        it.label.position.set(wx, y, 0);
        it.label.scale.set(width, width / 4, 1);
        (it.label.material as THREE.MeshBasicMaterial).opacity = Math.min(1, o * 1.4);
        it.label.renderOrder = o > 0.01 ? 10 + Math.round(o * 10) : 2;
      });
      return moving || enter > 0; // the dots keep floating while on screen
    },
    dispose() {
      gone = true;
      items.forEach((it) => {
        it.wordMap.dispose();
        [it.label, it.hide, it.ring].forEach((m) => (m.material as THREE.Material).dispose());
      });
      hideMaps.forEach((m) => m.dispose());
      ringMap.dispose();
      plane.dispose();
    },
  };
};

export default function Toolkit({ onFail }: { onFail: () => void }) {
  const [shown, setShown] = useState(-1);
  const [all, setAll] = useState(false);
  const [found, setFound] = useState<Set<number>>(() => new Set());
  const allRef = useRef(false);
  const world = useMemo(
    () =>
      build({
        onShow: (i) => {
          setShown(i);
          if (i >= 0) setFound((before) => (before.has(i) ? before : new Set(before).add(i)));
        },
        showAll: () => allRef.current,
      }),
    []
  );
  const { section, holder, wake } = useStage(world, () => {}, onFail);
  const word = shown >= 0 ? WORDS[shown] : null;

  return (
    <section ref={section} id="toolkit" className="show night seek" style={{ height: '320vh' }}>
      <div className="show-stick">
        <div className="wrap seek-head">
          <h2 className="dots">Toolkit</h2>
          <p>Hide and seek: point at or tap a dot cloud, or just keep scrolling.</p>
        </div>
        <div ref={holder} className="show-stage" aria-hidden="true" />
        <div className="show-bar wrap">
          <p className="tag">
            Found {found.size} / {WORDS.length}
            {word && !all ? ` · ${word.group}` : ''}
          </p>
          <button
            type="button"
            className="pill hot"
            aria-pressed={all}
            onClick={() => {
              allRef.current = !all;
              setAll(!all);
              wake();
            }}
          >
            {all ? 'Hide them again' : 'Show all'}
          </button>
        </div>
        <p className="wrap certs">Certifications: {CERTIFICATES.join(' · ')}</p>
        {/* the full list for screen readers */}
        <ul className="sr">
          {GROUPS.map(([group, items]) => (
            <li key={group}>
              {group}: {items.join(', ')}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
