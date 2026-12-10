// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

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
  // assetsInlineLimit 0: every script stays an external file, so the strict CSP needs no inline hashes.
  // comments.legal: keep /*! */ licence notices (the Hairline kernel's MIT line) in the minified bundle.
  vite: { build: { assetsInlineLimit: 0, rolldownOptions: { output: { comments: { legal: true } } } } },
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de' } }, filter: (page) => !page.includes('/404') })],
});