# Scaffold, estructura, SEO y colecciones (Astro)

## Scaffold de la Fase 7

```bash
npm create astro@latest . -- --template minimal --no-install --no-git --typescript strict
npm install
npx astro add sitemap
```

`astro.config.mjs`:

```js
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://<dominio-de-cliente.yml>',   // sin `base` si hay dominio propio
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ i18n: undefined, changefreq: 'monthly' })],
  image: { formats: ['avif', 'webp'] },
});
```

`package.json` scripts:

```json
{
  "scripts": {
    "dev": "npm run tokens && astro dev",
    "build": "npm run tokens && astro check && astro build",
    "preview": "astro preview",
    "tokens": "node scripts/tokens.mjs",
    "contraste": "node scripts/contraste.mjs",
    "lint:css": "stylelint \"src/**/*.css\"",
    "lint:html": "html-validate \"dist/**/*.html\"",
    "pendientes": "node scripts/pendientes.mjs"
  }
}
```

`npm run tokens` corre antes de `dev` y `build`: así `tokens.css` nunca está
desincronizado de `tokens.json`.

## Generador de tokens — `scripts/tokens.mjs`

```js
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const t = JSON.parse(readFileSync('tokens/tokens.json', 'utf8'));
const faltantes = [];

const resolver = (v) => {
  if (typeof v !== 'string' || !v.startsWith('{')) return v;
  const ruta = v.slice(1, -1).split('.');
  const val = ruta.reduce((o, k) => (o ?? {})[k], t);
  if (val === undefined) { faltantes.push(v); return 'INVALIDO'; }
  return resolver(typeof val === 'object' ? val.valor : val);
};

const fluida = ({ min, max, unidad = 'rem', vwMin = 360, vwMax = 1440 }) => {
  const p = (max - min) / (vwMax / 16 - vwMin / 16);
  const i = min - p * (vwMin / 16);
  return `clamp(${min}${unidad}, ${i.toFixed(3)}rem + ${(p * 100).toFixed(3)}vw, ${max}${unidad})`;
};

const lineas = [];
const recorrer = (obj, prefijo = []) => {
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith('$')) continue;
    const nombre = [...prefijo, k];
    if (v && typeof v === 'object' && 'min' in v && 'max' in v) {
      lineas.push(`  --${nombre.join('-')}: ${fluida(v)};`);
    } else if (v && typeof v === 'object' && 'valor' in v) {
      lineas.push(`  --${nombre.join('-')}: ${resolver(v.valor)};`);
    } else if (v && typeof v === 'object') {
      recorrer(v, nombre);
    } else {
      lineas.push(`  --${nombre.join('-')}: ${resolver(v)};`);
    }
  }
};
// los primitivos no se exportan: solo roles y escalas
recorrer({ color: t.color.rol, font: t.font, space: t.space, radius: t.radius,
           shadow: t.shadow, motion: t.motion, layout: t.layout });

if (faltantes.length) {
  console.error('Referencias inexistentes en tokens.json:', faltantes);
  process.exit(1);
}

mkdirSync('src/styles', { recursive: true });
writeFileSync('src/styles/tokens.css',
  `/* GENERADO desde tokens/tokens.json — no editar a mano */\n:root {\n${lineas.join('\n')}\n}\n`);
console.log(`tokens.css: ${lineas.length} tokens`);
```

Falla el build si un alias apunta a un token que no existe. Esa es la mitad de su
valor.

## Layout base

```astro
---
// src/layouts/BaseLayout.astro
import Seo from '../components/seo/Seo.astro';
import '../styles/index.css';
const { seo, clase } = Astro.props;
---
<!doctype html>
<html lang="es-PE">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <Seo {...seo} />
    <link rel="preload" href="/fuentes/titulo-subset.woff2" as="font" type="font/woff2" crossorigin />
  </head>
  <body class={clase}>
    <a class="saltar" href="#contenido">Saltar al contenido</a>
    <slot name="header" />
    <main id="contenido"><slot /></main>
    <slot name="footer" />
  </body>
</html>
```

## Componente `<Seo>` que falla si falta algo

```astro
---
// src/components/seo/Seo.astro
const { title, description, ogImage = '/og/default.jpg', jsonLd, noindex = false } = Astro.props;

if (!title) throw new Error('Seo: falta `title` — ver docs/02-ia-sitemap.md');
if (!description) throw new Error('Seo: falta `description` — ver docs/02-ia-sitemap.md');
if (title.length > 60) console.warn(`Seo: title de ${title.length} car. en ${Astro.url.pathname}`);
if (description.length > 155) console.warn(`Seo: description de ${description.length} car. en ${Astro.url.pathname}`);

const canonical = new URL(Astro.url.pathname, Astro.site).href;
---
<title>{title}</title>
<meta name="description" content={description} />
<link rel="canonical" href={canonical} />
{noindex && <meta name="robots" content="noindex" />}
<meta property="og:type" content="website" />
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
<meta property="og:url" content={canonical} />
<meta property="og:image" content={new URL(ogImage, Astro.site).href} />
<meta property="og:locale" content="es_PE" />
<meta name="twitter:card" content="summary_large_image" />
{jsonLd && <script type="application/ld+json" set:html={JSON.stringify(jsonLd)} />}
```

Lanzar un error en el build cuando falta `title` es deliberado: un `title` vacío en
producción no lo nota nadie hasta que el sitio lleva meses mal indexado.

## JSON-LD de la organización

```js
// src/data/jsonld.js — lee de site.json, no se hardcodea
import site from './site.json';

export const organizacion = {
  '@context': 'https://schema.org',
  '@type': site.tipoSchema,               // ej. 'NGO'
  name: site.nombre,
  url: site.url,
  logo: new URL('/logo.svg', site.url).href,
  description: site.descripcion,
  foundingDate: site.fundacion,
  areaServed: site.areaServed,
  sameAs: Object.values(site.redes),
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    email: site.correo,
    availableLanguage: ['es'],
  },
};

export const migas = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem', position: i + 1, name: it.nombre,
    item: new URL(it.ruta, site.url).href,
  })),
});
```

## Colecciones de contenido

> **Verificado contra Astro 7.5 el 2026-12-10.** La API cambió en Astro 5: el archivo
> es `src/content.config.ts` (no `src/content/config.ts`), se usa `loader` con
> `glob()` (no `type: 'content'`), `z` se importa de `astro/zod`, y se renderiza con
> `render(entrada)` (no `entrada.render()`). Comprobar la versión antes de copiar esto.

```ts
// src/content.config.ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const noticias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/noticias' }),
  schema: ({ image }) => z.object({
    titulo: z.string().max(80),
    resumen: z.string().max(155),
    fecha: z.coerce.date(),
    portada: image().optional(),
    portadaAlt: z.string()
      .min(15, 'El alt debe describir la escena, no repetir el título')
      .optional(),
    categoria: z.enum(['campania', 'convocatoria', 'logro', 'alianza']),
    borrador: z.boolean().default(false),
  }),
});

export const collections = { noticias };
```

Dos validaciones que ahorran problemas reales: `portadaAlt` con **longitud mínima**
(fuerza un alt que describa la escena, no "foto") y, en indicadores, `periodo`
obligatorio — una cifra sin período envejece y se vuelve falsa sin que nadie la toque.

Consultar y renderizar:

```astro
---
import { getCollection, render } from 'astro:content';

export async function getStaticPaths() {
  const entradas = await getCollection('noticias', ({ data }) =>
    import.meta.env.PROD ? !data.borrador : true
  );
  return entradas.map((e) => ({ params: { slug: e.id }, props: { entrada: e } }));
}

const { entrada } = Astro.props;
const { Content } = await render(entrada);   // no entrada.render()
---
<Content />
```

Una colección vacía solo emite un aviso en el build, no un error. Eso permite crear
las rutas dinámicas antes de que exista contenido, y obliga a que los listados
tengan su **estado vacío** diseñado desde el principio.

## Auditoría de pendientes — `scripts/pendientes.mjs`

```js
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const re = /PENDIENTE\(([^,)]*)(?:,\s*([^)]*))?\)/g;
const hallados = [];
const recorrer = (d) => {
  for (const e of readdirSync(d)) {
    if (['node_modules', 'dist', '.git', '.astro'].includes(e)) continue;
    const p = join(d, e);
    if (statSync(p).isDirectory()) { recorrer(p); continue; }
    if (!/\.(astro|md|html|css|js|ts|json)$/.test(e)) continue;
    const txt = readFileSync(p, 'utf8');
    for (const m of txt.matchAll(re)) {
      hallados.push({ archivo: p, dueno: m[1]?.trim(), fecha: m[2]?.trim() });
    }
  }
};
recorrer('src');

const huerfanos = hallados.filter(h => !h.dueno || !h.fecha);
for (const h of hallados) console.log(`${h.dueno || 'SIN DUEÑO'} · ${h.fecha || 'SIN FECHA'} · ${h.archivo}`);
console.log(`\n${hallados.length} pendientes, ${huerfanos.length} sin dueño o fecha`);
process.exit(huerfanos.length ? 1 : 0);
```

Correrlo en CI: un pendiente sin dueño rompe el build. Un pendiente **con** dueño y
fecha pasa, porque es trabajo gestionado, no deuda oculta.
