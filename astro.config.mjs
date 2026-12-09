import { defineConfig } from 'astro/config';

// The site is published in two places:
// - GitHub Pages, as a project site, so every page lives under /laura-ochoa/.
// - Netlify (laura-ochoa.netlify.app), which still builds from main and serves from the root.
// Netlify sets NETLIFY=true during its builds, so we pick the matching address and base.
const onNetlify = process.env.NETLIFY === 'true';

export default defineConfig({
  site: onNetlify ? 'https://laura-ochoa.netlify.app' : 'https://ikiochoa.github.io',
  base: onNetlify ? '/' : '/laura-ochoa/',
});
