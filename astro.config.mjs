// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { DEFAULT_LANG } from './src/content/paths.js';
import { SITE_URL } from './src/content/site.js';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  // La raíz lleva al idioma por omisión.
  redirects: {
    '/': `/${DEFAULT_LANG}/`,
  },
  integrations: [
    sitemap({
      // Solo las dos páginas reales; no la raíz (redirección) ni /v1/me.json.
      filter: (page) => /\/(?:es|en)\/$/.test(page),
      i18n: { defaultLocale: DEFAULT_LANG, locales: { es: 'es-MX', en: 'en-US' } },
    }),
  ],
  // Sin scripts inline: la CSP de _headers usa `script-src 'self'`.
  vite: { build: { assetsInlineLimit: 0 } },
});
