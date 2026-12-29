#!/usr/bin/env node
// Renders every targets/<tool>/*.tmpl with the shared palette into dist/<tool>/.
// No dependencies. See docs/adding-a-target.md for the placeholder syntax.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const read = (...p) => readFileSync(join(root, ...p), 'utf8');
const palette = JSON.parse(read('palette', 'carlo-cheng-lab.json'));

// #rrggbb to [hue in degrees, saturation %, lightness %].
function hsl(c) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  const l = (max + min) / 2;
  const s = d && d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d + 6) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
  }
  return [h * 60, s * 100, l * 100].map(Math.round);
}

const filters = {
  hex: (c) => c,
  nohash: (c) => c.slice(1),
  rgb: (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)).join(', '),
  h: (c) => String(hsl(c)[0]),
  s: (c) => `${hsl(c)[1]}%`,
  l: (c) => `${hsl(c)[2]}%`,
};

function render(text, file) {
  return text.replace(/\{\{\s*([\w.]+)(?:\|(\w+))?\s*\}\}/g, (match, path, filter = 'hex') => {
    const value = path.split('.').reduce((node, key) => node?.[key], palette);
    if (typeof value !== 'string' || !filters[filter]) {
      throw new Error(`${file}: cannot resolve ${match}`);
    }
    return filters[filter](value);
  });
}

const targets = readdirSync(join(root, 'targets'), { withFileTypes: true }).filter((d) => d.isDirectory());
rmSync(join(root, 'dist'), { recursive: true, force: true });

for (const { name } of targets) {
  const source = join('targets', name);
  const { outDir = '' } = JSON.parse(render(read(source, 'target.json'), source));
  const out = join(root, 'dist', name, outDir);
  mkdirSync(out, { recursive: true });
  for (const file of readdirSync(join(root, source)).filter((f) => f.endsWith('.tmpl'))) {
    const path = join(out, file.slice(0, -'.tmpl'.length));
    writeFileSync(path, render(read(source, file), join(source, file)));
    console.log(path.slice(root.length + 1));
  }
}
