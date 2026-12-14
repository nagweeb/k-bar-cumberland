// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Where the site lives. Used for canonical URLs, Open Graph images and the sitemap.
 * - SITE_URL:  the domain, e.g. https://nagweeb.github.io (or the restaurant's own domain later)
 * - BASE_PATH: '/' for a domain of its own, or '/k-bar-cumberland' for the GitHub Pages demo
 * The GitHub Pages workflow (.github/workflows/deploy.yml) sets both.
 */
const SITE_URL = process.env.SITE_URL || 'https://nagweeb.github.io';
const BASE_PATH = process.env.BASE_PATH || '/k-bar-cumberland';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'always',
  output: 'static',
  integrations: [sitemap()],
  image: {
    breakpoints: [360, 640, 960, 1280, 1600, 2000],
  },
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    css: { postcss: { plugins: [] } },
  },
});
