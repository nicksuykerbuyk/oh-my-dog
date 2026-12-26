// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/site.config';

export default defineConfig({
  // Commit van deze build (Cloudflare Workers Builds), zichtbaar op /build.txt voor de automatische klikronde.
  vite: { define: { __BUILD_ID__: JSON.stringify(process.env.WORKERS_CI_COMMIT_SHA ?? 'lokaal') } },
  site: site.url,
  // Pagina's worden vooraf als HTML gebouwd; er draait niets op de server.
  output: 'static',
  // Pagina's vooraf laden zodra een link in beeld komt (ook op gsm), zodat een klik meteen opent.
  // Alleen de HTML wordt opgehaald; Astro slaat het over bij "databesparing" of trage verbindingen.
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  integrations: [
    sitemap({
      filter: (page) => !['/privacy/', '/404/'].some((p) => page.endsWith(p)),
    }),
  ],

  /** Alata, zoals op de vorige site. Astro host het lettertype op de site zelf (GDPR-proof). */
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Alata',
      cssVariable: '--font-brand-body',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            weight: '400',
            style: 'normal',
            src: ['./node_modules/@fontsource/alata/files/alata-latin-400-normal.woff2'],
          },
        ],
      },
    },
  ],
});
