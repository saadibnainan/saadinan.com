// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { rm } from 'node:fs/promises';

// Dev serves the encoded loops from public/media (a symlink to media-out/); production reads them from R2.
// This hook keeps them out of the deployed build: R2 is their only home.
const dropLocalMedia = {
  name: 'drop-local-media',
  hooks: { 'astro:build:done': async (/** @type {{ dir: URL }} */ { dir }) => { await rm(new URL('media/', dir), { recursive: true, force: true }); } },
};

export default defineConfig({
  site: 'https://saadinan.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: { prefixDefaultLocale: false, redirectToDefaultLocale: false },
  },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de' } }, filter: (p) => !p.includes('/404') && !p.includes('/thanks') && !p.includes('/impressum') }),
    dropLocalMedia,
  ],
});
