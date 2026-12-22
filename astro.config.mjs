import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = 'https://web-suplementos.etiquetaclara.workers.dev';

/** Quita del sitemap las páginas con noindex (borradores): pedir a Google que las visite y a la vez que las ignore es contradictorio. */
const sitemapSinBorradores = {
  name: 'sitemap-sin-borradores',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const base = fileURLToPath(dir);
      const fuera = new Set();
      for (const f of await readdir(base, { recursive: true })) {
        if (!f.endsWith('index.html')) continue;
        if (/<meta name="robots" content="noindex/.test(await readFile(base + f, 'utf8'))) {
          fuera.add(new URL(f.replaceAll('\\', '/').replace(/index\.html$/, ''), site + '/').href);
        }
      }
      for (const f of await readdir(base)) {
        if (!/^sitemap-\d+\.xml$/.test(f)) continue;
        const xml = await readFile(base + f, 'utf8');
        await writeFile(base + f, xml.replace(/<url><loc>([^<]+)<\/loc>.*?<\/url>/g, (url, loc) => (fuera.has(loc) ? '' : url)));
      }
      logger.info(`${fuera.size} páginas en borrador fuera del sitemap`);
    },
  },
};

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [sitemap(), sitemapSinBorradores],
});
