// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

export default defineConfig({
  site: 'https://saadinan.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    // `/` is English, `/de/` German; no Accept-Language redirect.
    routing: { prefixDefaultLocale: false, redirectToDefaultLocale: false },
  },

  image: { responsiveStyles: false },
  integrations: [react()],
});