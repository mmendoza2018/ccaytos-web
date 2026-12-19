// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// El dominio de producción. Se usa para el canonical, el Open Graph y el
// sitemap, así que un valor equivocado aquí se publica en todas las páginas.
// Su espejo está en src/data/site.json, que se mantiene a mano.
const SITIO = 'https://ccaytosaqp.org';

export default defineConfig({
  site: SITIO,
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: { formats: ['avif', 'webp'] },
  integrations: [
    sitemap({
      // páginas de trabajo: no se indexan
      filter: (page) => !page.includes('/estilos/') && !page.includes('/preloader/'),
      changefreq: 'monthly',
    }),
  ],
});
