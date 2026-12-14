// Generates favicon.svg and the PNG app icons in public/ from the K Bar sign mark.
// Run: node scripts/make-icons.mjs
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const K = 'M20 17h9v11.5L38.5 17H49L37.6 29.6 49.5 47H38.8l-7.7-11.6-2.1 2.3V47h-9V17Z';

// Round favicon: the sign disc with a dotted inner ring
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <circle cx="32" cy="32" r="31" fill="#b52b24"/>
  <circle cx="32" cy="32" r="26.5" fill="none" stroke="#fffbf2" stroke-width="1.6" stroke-dasharray="2 3" opacity=".75"/>
  <path d="${K}" fill="#fffbf2"/>
</svg>`;

// Square app icon (full-bleed red, safe-zone friendly for maskable use)
const square = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#b52b24"/>
  <g transform="translate(32 32) scale(.78) translate(-32 -32)">
    <circle cx="32" cy="32" r="26.5" fill="none" stroke="#fff4dc" stroke-width="1.6" stroke-dasharray="2 3" opacity=".75"/>
    <path d="${K}" fill="#fff4dc"/>
  </g>
</svg>`;

const pub = (f) => new URL(`../public/${f}`, import.meta.url);
await writeFile(pub('favicon.svg'), favicon);
await sharp(Buffer.from(favicon), { density: 384 }).resize(32, 32).png().toFile(pub('favicon-32.png').pathname.slice(1));
for (const [name, size] of [['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await sharp(Buffer.from(square), { density: 600 }).resize(size, size).png().toFile(pub(name).pathname.slice(1));
}
console.log('icons written');
