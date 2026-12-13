import { defineConfig } from 'astro/config';

// The site lives at its own address, https://lauraochoa.ch, served by GitHub Pages from the root.
// public/CNAME tells GitHub Pages which domain belongs to the site.
// Netlify (laura-ochoa.netlify.app) may still build from main; it also serves from the root, so it keeps working.
export default defineConfig({
  site: 'https://lauraochoa.ch',
  base: '/',
});
