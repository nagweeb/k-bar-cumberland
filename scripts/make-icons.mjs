// Generates favicon.svg and the PNG app icons in public/ from the K Bar sign mark.
// Run: node scripts/make-icons.mjs
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

// K Bar's window sign: red "K" over "BAR", white outline, on black. Same paths as Wordmark.astro.
const LETTERS = `<g fill="#d7261e" stroke="#fff" stroke-width="1.1" paint-order="stroke" stroke-linejoin="round">
    <path d="M14 6h11v13l12-13h13L35.5 20.5 51 38H38l-9.5-12-3.5 3.6V38H14Z"/>
    <g transform="translate(-2.5 0)">
      <path fill-rule="evenodd" d="M13 42h7.5c3.6 0 5.8 1.8 5.8 4.3 0 1.7-1 3-2.6 3.5 2 .5 3.3 2 3.3 4 0 2.9-2.3 4.2-6.1 4.2H13Zm3.6 3v3.4H20c1.3 0 2-.6 2-1.7S21.3 45 20 45Zm0 6.2v3.9h3.8c1.5 0 2.3-.7 2.3-1.95s-.8-1.95-2.3-1.95Z"/>
      <path fill-rule="evenodd" d="M28.5 58 33 42h4.6L42 58h-3.8l-.9-3.4h-4.6l-.9 3.4Zm5-6.3h2.9L35 46.2Z"/>
      <path fill-rule="evenodd" d="M43 42h7c3.5 0 5.4 1.8 5.4 4.7 0 2-1 3.5-2.7 4.2L56 58h-4.1l-2.7-6.4h-2.6V58H43Zm3.6 3v3.7h3.1c1.4 0 2.1-.7 2.1-1.85S51.1 45 49.7 45Z"/>
    </g>
  </g>`;

// Favicon: the sign on a rounded black square
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="7" fill="#161413"/>
  ${LETTERS}
</svg>`;

// App icon: full-bleed black, the sign scaled into the maskable safe zone
const square = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#161413"/>
  <g transform="translate(32 32) scale(.8) translate(-32 -32)">${LETTERS}</g>
</svg>`;
const pub = (f) => new URL(`../public/${f}`, import.meta.url);
await writeFile(pub('favicon.svg'), favicon);
await sharp(Buffer.from(favicon), { density: 384 }).resize(32, 32).png().toFile(pub('favicon-32.png').pathname.slice(1));
for (const [name, size] of [['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await sharp(Buffer.from(square), { density: 600 }).resize(size, size).png().toFile(pub(name).pathname.slice(1));
}
console.log('icons written');
