import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://etiqueta-clara.pages.dev',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
