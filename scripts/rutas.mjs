// Genera las páginas estáticas vacías a partir de src/data/rutas.js.
//
// Vacías de contenido, NO de SEO: cada una nace con su title, description y JSON-LD
// de docs/02-ia-sitemap.md. El contenido llega en la Fase 8, ruta por ruta.
//
// No sobrescribe una página que ya exista: en cuanto se maquete de verdad, este
// script deja de tocarla.
//
//   node scripts/rutas.mjs

import { writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { rutas } from '../src/data/rutas.js';

const PAGINAS = 'src/pages';

/** '/ejes/social/' -> 'src/pages/ejes/social.astro'  ·  '/' -> 'src/pages/index.astro' */
const archivoDe = (ruta) => {
  if (ruta === '/') return join(PAGINAS, 'index.astro');
  if (ruta === '/404') return join(PAGINAS, '404.astro');
  return join(PAGINAS, `${ruta.replace(/^\/|\/$/g, '')}.astro`);
};

const plantilla = (ruta, d) => {
  const migas = ruta !== '/' && ruta !== '/404';
  const imports = ['import BaseLayout from \'' + '../'.repeat(ruta.split('/').filter(Boolean).length || 1) + 'layouts/BaseLayout.astro\''];

  const prof = ruta === '/' || ruta === '/404' ? 1 : ruta.split('/').filter(Boolean).length;
  const arriba = '../'.repeat(prof);

  return `---
import BaseLayout from '${arriba}layouts/BaseLayout.astro';
import { rutas, migasDe } from '${arriba}data/rutas.js';
import { organizacion, paginaWeb, coleccion, migas } from '${arriba}data/jsonld.js';

const ruta = '${ruta}';
const d = rutas[ruta];

const principal =
  d.tipo === 'organizacion' ? organizacion
  : d.tipo === 'coleccion'  ? coleccion(d.h1, ruta)
  : paginaWeb(d.h1, ruta);

const jsonLd = ${migas ? '[principal, migas(migasDe(ruta))]' : 'principal'};
---

<BaseLayout
  title={d.title}
  description={d.description}
  jsonLd={jsonLd}
  noindex={d.noindex}
>
  <div class="contenedor seccion">
    <h1>{d.h1}</h1>
    <p class="texto-suave">
      <!-- PENDIENTE(Miguel, sin-fecha): contenido de ${ruta} (plantilla ${d.plantilla}) -->
      Contenido pendiente. Esta ruta existe con su SEO correcto desde la Fase 7;
      se maqueta en la Fase 8.
    </p>
  </div>
</BaseLayout>
`;
};

/**
 * Una ruta puede estar servida por una página DINÁMICA: `/ejes/social/` la
 * resuelve `src/pages/ejes/[eje].astro`. Si se le crea encima un archivo
 * estático, Astro prefiere el estático y la ruta pasa a devolver la cáscara
 * vacía en lugar de la página real. Eso ya pasó una vez con los tres ejes.
 */
const laCubreUnaDinamica = (ruta) => {
  const partes = ruta.replace(/^\/|\/$/g, '').split('/');
  if (partes.length < 2) return false;
  const carpeta = join('src/pages', ...partes.slice(0, -1));
  if (!existsSync(carpeta)) return false;
  return readdirSync(carpeta).some((f) => f.startsWith('[') && f.endsWith('.astro'));
};

let creadas = 0;
let saltadas = 0;

for (const [ruta, d] of Object.entries(rutas)) {
  const archivo = archivoDe(ruta);
  if (existsSync(archivo) || laCubreUnaDinamica(ruta)) {
    saltadas++;
    continue;
  }
  mkdirSync(dirname(archivo), { recursive: true });
  writeFileSync(archivo, plantilla(ruta, d), 'utf8');
  creadas++;
  console.log(`  + ${archivo}`);
}

console.log(`\n${creadas} creadas · ${saltadas} ya existían (no se tocan)\n`);
