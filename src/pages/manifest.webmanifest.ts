import type { APIRoute } from 'astro';
import { restaurant } from '../config/restaurant';
import { withBase } from '../lib/url';

export const GET: APIRoute = () => {
  const manifest = {
    name: `${restaurant.name} · Cumberland, MD`,
    short_name: restaurant.name,
    description: restaurant.tagline,
    start_url: withBase(''),
    scope: withBase(''),
    display: 'standalone',
    background_color: '#fffbf2',
    theme_color: '#b52b24',
    icons: [
      { src: withBase('icon-192.png'), sizes: '192x192', type: 'image/png' },
      { src: withBase('icon-512.png'), sizes: '512x512', type: 'image/png' },
      { src: withBase('icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
  });
};
