// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PROVISIONAL: el dominio no está decidido (cliente.yml -> hosting.dominio: TODO).
// Es un bloqueo de la Fase 10, no del desarrollo. Cambiar aquí y en src/data/site.json.
const SITIO = 'https://ccaytos.org';

export default defineConfig({
  site: SITIO,
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: { formats: ['avif', 'webp'] },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/estilos/'), // la styleguide no se indexa
      changefreq: 'monthly',
    }),
  ],
});
