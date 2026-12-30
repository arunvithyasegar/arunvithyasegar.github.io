// Generate a decorative 3D constellation at build/design time. No Three.js
// runtime or GPU work is shipped to readers; the SVG is theme-neutral.
import { readFileSync, writeFileSync } from 'node:fs';
import { PerspectiveCamera, Vector3 } from 'three';
import { readColorToken } from '../src/lib/color-token.mjs';

const stroke = readColorToken('--color-landing-orbit-stroke', 'light');
const dot = readColorToken('--color-landing-orbit-dot', 'light');

const camera = new PerspectiveCamera(42, 1, 0.1, 100);
camera.position.set(0, 1.5, 9);
camera.lookAt(0, 0, 0);
camera.updateMatrixWorld();
const size = 640;
const project = (p) => {
  const v = p.clone().project(camera);
  return [((v.x + 1) * size) / 2, ((1 - v.y) * size) / 2];
};
const fmt = (n) => n.toFixed(1);
const paths = [];
for (const tilt of [-0.62, 0.12, 0.76]) {
  const pts = [];
  const radius = 2.85;
  for (let i = 0; i <= 100; i++) {
    const theta = (i / 100) * Math.PI * 2;
    const p = new Vector3(
      radius * Math.cos(theta),
      radius * Math.sin(theta) * Math.sin(tilt),
      radius * Math.sin(theta) * Math.cos(tilt),
    );
    pts.push(project(p));
  }
  paths.push(
    `<path d="${pts.map(([x, y], i) => `${i ? 'L' : 'M'}${fmt(x)} ${fmt(y)}`).join(' ')}" fill="none" stroke="${stroke}" stroke-opacity=".55" stroke-width="1.3"/>`,
  );
  for (const n of [8, 34, 69, 87]) {
    const [x, y] = pts[n];
    paths.push(
      `<circle cx="${fmt(x)}" cy="${fmt(y)}" r="3.8" fill="${dot}" fill-opacity=".9"/>`,
    );
  }
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><title>Decorative projected three-dimensional orbital paths</title>${paths.join('')}</svg>\n`;
const output = new URL(
  '../public/images/hero/landing-orbit.svg',
  import.meta.url,
);
if (process.argv.includes('--check')) {
  if (readFileSync(output, 'utf8') !== svg) {
    throw new Error('Landing orbit is stale; run npm run landing:orbit.');
  }
} else {
  writeFileSync(output, svg);
}
