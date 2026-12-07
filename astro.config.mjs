import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://golrokh51.github.io',
  base: '/iipha-site',
  integrations: [
    sitemap({
      // The root route only chooses a language and is intentionally noindex.
      filter: (page) =>
        new URL(page).pathname.replace(/\/$/, '') !== '/iipha-site',
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          fa: 'fa',
        },
      },
    }),
  ],
  trailingSlash: 'never',
  server: { port: Number(process.env.PORT) || 4321 },
});
