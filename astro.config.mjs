// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Adresse de production. Aujourd'hui GitHub Pages (gratuit). Pour passer sur boharchi.group :
//   SITE_URL=https://boharchi.group SITE_BASE=/ npm run build
const SITE = process.env.SITE_URL ?? 'https://ejahid-del.github.io';
const BASE = process.env.SITE_BASE ?? '/boharchi-group';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'monthly',
      priority: 0.7,
      serialize(item) {
        const path = new URL(item.url).pathname.replace(BASE === '/' ? '' : BASE, '');
        if (path === '/' || path === '' || path === '/en/') item.priority = 1;
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  outDir: process.env.OUT_DIR ?? './dist',
  build: { inlineStylesheets: 'always', format: 'directory' },
  // Navigateurs visés : iPhone depuis iOS 14, Chrome, Firefox et Edge récents.
  // Sans cible, Astro 7 compile pour les seuls derniers navigateurs (esnext) : le minifieur CSS réécrivait
  // `max-width: 860px` en `(width<=860px)`, que Safari n'applique qu'à partir d'iOS 16.4. Sur un iPhone
  // plus ancien, aucune règle téléphone ne s'appliquait et le site s'affichait en version ordinateur écrasée.
  vite: {
    build: {
      target: ['safari14', 'ios14', 'chrome87', 'firefox78', 'edge88'],
      cssTarget: ['safari14', 'ios14', 'chrome87', 'firefox78', 'edge88'],
    },
  },
});
