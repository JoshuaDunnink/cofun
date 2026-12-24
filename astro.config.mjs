import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The deploy scripts set DEPLOY_BASE to build the test site for a subfolder. Production uses '/'.
export default defineConfig({
  site: 'https://cofun.nl/',
  base: process.env.DEPLOY_BASE || '/',
  output: 'static',
  // Apache redirects /pagina to /pagina/. Links, canonicals and sitemap use the final URL.
  trailingSlash: 'always',
  build: {
    assets: '_assets',
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  i18n: {
    defaultLocale: 'nl',
    locales: ['nl', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // Self-hosted: no visitor data goes to a font CDN.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Outfit',
      cssVariable: '--font-outfit',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      options: {
        variants: [
          { weight: '400 700', style: 'normal', src: ['./src/assets/fonts/outfit-latin.woff2'] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Nunito Sans',
      cssVariable: '--font-nunito',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            weight: '400 700',
            style: 'normal',
            src: ['./src/assets/fonts/nunito-sans-latin.woff2'],
          },
        ],
      },
    },
  ],
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'nl', locales: { nl: 'nl-NL', en: 'en-GB' } },
    }),
  ],
});
