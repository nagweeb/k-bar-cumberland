// Downloads the demo photography from Unsplash into src/assets/photos.
// Every photo here is free to use under the Unsplash License (https://unsplash.com/license).
// Credits live in ASSET_CREDITS.md. Replace with the restaurant's own photos before launch.
// Run: npm run photos
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const OUT = new URL('../src/assets/photos/', import.meta.url);
const photos = {
  'burger-studio': '1586190848861-99aa4a171e90',
  'burger-fries': '1600688640154-9619e002df30',
  'burger-booth': '1619290463528-d9b976320d87',
  'fries-basket': '1630384060421-cb20d0e0649d',
  'fries-close': '1768252452214-38f555002147',
  'pancakes-syrup': '1710533820700-dd6f6623cc97',
  'pancakes-stack': '1628815756608-c8ac0cacf20b',
  'breakfast-home-fries': '1710533788728-800be38530a8',
  'breakfast-eggs-bacon': '1734770205674-d117e4ba7926',
  'chicken-tenders': '1768204039907-77a974159ef0',
  'club-sandwich': '1779798451401-561b90281075',
  'crab-cakes': '1607877200924-1762edf69437',
  'fish-basket': '1611599538235-128e54f1250f',
  'fish-fries': '1579208030886-b937da0925dc',
  'cherry-pie': '1580913387630-ddb42901e154',
  'berry-pie': '1759877409094-23392be14b45',
  'coffee-red-mug': '1778404562776-bf8d7a683a3e',
  'coffee-white-mug': '1776725050237-ad05f1db0438',
  'diner-booth': '1771471648853-ad7635b97d26',
  'diner-stools': '1767769355000-8117f1967317',
  'diner-neon-booth': '1765087909999-754261788116',
};

await mkdir(OUT, { recursive: true });
for (const [name, id] of Object.entries(photos)) {
  if (existsSync(new URL(`${name}.jpg`, OUT))) continue;
  const res = await fetch(`https://images.unsplash.com/photo-${id}?w=2200&q=85&fm=jpg`);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const jpg = await sharp(buf).rotate().jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  await writeFile(new URL(`${name}.jpg`, OUT), jpg);
  console.log('saved', name);
}

// Hero cut-out: the studio burger is shot on pure black, so we key out the dark
// background into transparency and drop the table reflection under the bun.
{
  const src = fileURLToPath(new URL('burger-studio.jpg', OUT));
  const img = sharp(src);
  const { width, height } = await img.metadata();
  const cropH = Math.round(height * 0.742); // just below the bottom bun, above the reflection
  const { data, info } = await sharp(src)
    .extract({ left: 0, top: 0, width, height: cropH })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height;
  // Background = dark pixels connected to the image border (flood fill), so dark
  // patty and shadows inside the burger stay opaque.
  const lum = (i) => Math.max(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]);
  const bg = new Uint8Array(w * h);
  const stack = [];
  const T = 34;
  for (let x = 0; x < w; x++) { stack.push(x, (h - 1) * w + x); }
  for (let y = 0; y < h; y++) { stack.push(y * w, y * w + w - 1); }
  while (stack.length) {
    const p = stack.pop();
    if (bg[p] || lum(p) > T) continue;
    bg[p] = 1;
    const x = p % w, y = (p / w) | 0;
    if (x > 0) stack.push(p - 1);
    if (x < w - 1) stack.push(p + 1);
    if (y > 0) stack.push(p - w);
    if (y < h - 1) stack.push(p + w);
  }
  // Soft edge: background pixels near the subject fade by brightness.
  for (let p = 0; p < w * h; p++) {
    if (!bg[p]) continue;
    const l = lum(p);
    data[p * 4 + 3] = l < 14 ? 0 : Math.round(((l - 14) / (T - 14)) * 160);
  }
  const alpha = await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .extractChannel(3).blur(1.2).toBuffer();
  const rgb = await sharp(data, { raw: { width: w, height: h, channels: 4 } }).removeAlpha().toBuffer();
  const trimmed = await sharp(rgb, { raw: { width: w, height: h, channels: 3 } })
    .joinChannel(alpha, { raw: { width: w, height: h, channels: 1 } })
    .png()
    .toBuffer();
  await sharp(trimmed).trim({ threshold: 1 }).png({ compressionLevel: 9 }).toFile(fileURLToPath(new URL('burger-cutout.png', OUT)));
  console.log('saved burger-cutout');
}



