import type { APIRoute } from 'astro';
import { seo } from '../config/restaurant';
import { absoluteUrl } from '../lib/url';

export const GET: APIRoute = ({ site }) => {
  const sitemap = absoluteUrl('sitemap-index.xml', site);
  const body = seo.indexing
    ? `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`
    : `# Design concept preview: indexing is disabled until K Bar approves an official launch.\n# Build with INDEXABLE=true (see README) to open it up.\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
