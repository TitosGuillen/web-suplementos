import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://web-suplementos.etiquetaclara.workers.dev',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
