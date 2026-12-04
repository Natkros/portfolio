import * as THREE from 'three';

export const LOOKS = [
  { head: '#12102a', title: '#d4ff4a' },
  { head: '#3b46f2', title: '#ffffff' },
  { head: '#d4ff4a', title: '#12102a' },
  { head: '#8b3bf2', title: '#ffffff' },
  { head: '#12102a', title: '#6ee7ff' },
  { head: '#3b46f2', title: '#d4ff4a' },
];

/** Writes text over several lines and returns where the next line would go. */
export function lines(g: CanvasRenderingContext2D, text: string, x: number, y: number, width: number, height: number) {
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

/** A white card with rounded corners and a coloured top. */
export function blank(canvas: HTMLCanvasElement, w: number, h: number, headH: number, head: string) {
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext('2d')!;
  g.beginPath();
  g.roundRect(0, 0, w, h, 48);
  g.clip();
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, w, h);
  g.fillStyle = head;
  g.fillRect(0, 0, w, headH);
  g.textBaseline = 'alphabetic';
  return g;
}

export function chips(g: CanvasRenderingContext2D, items: string[], left: number, y: number, width: number) {
  g.font = '700 24px Manrope, sans-serif';
  let x = left;
  for (const t of items) {
    const chip = g.measureText(t).width + 40;
    if (x + chip > left + width) {
      x = left;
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
}

export function texture(renderer: THREE.WebGLRenderer, canvas: HTMLCanvasElement) {
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return map;
}

/** A card in the scene, with a dark veil used to push it into the background. */
export function card(renderer: THREE.WebGLRenderer, plane: THREE.PlaneGeometry) {
  const canvas = document.createElement('canvas');
  const map = texture(renderer, canvas);
  const mesh = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map, transparent: true, alphaTest: 0.4 }));
  const veil = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map, color: '#07061a', transparent: true, depthWrite: false }));
  veil.position.z = 0.004;
  mesh.add(veil);
  return {
    canvas,
    map,
    mesh,
    shade: (v: number) => void ((veil.material as THREE.MeshBasicMaterial).opacity = v),
    refresh: () => {
      map.dispose(); // the picture may have changed size
      map.needsUpdate = true;
    },
    dispose: () => {
      map.dispose();
      (mesh.material as THREE.Material).dispose();
      (veil.material as THREE.Material).dispose();
    },
  };
}

/** Runs once the web fonts have arrived, so card pictures use the right letters. */
export const whenFontsReady = (then: () => void) =>
  Promise.all([document.fonts.load('900 70px Doto'), document.fonts.load('700 24px Manrope'), document.fonts.load('400 31px Manrope')]).then(then, then);
