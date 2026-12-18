// Constructores de JSON-LD. Todo sale de site.json: nada hardcodeado.
// Tipos asignados por ruta en docs/02-ia-sitemap.md.
import site from './site.json';

const redesConfirmadas = Object.values(site.redes ?? {}).filter(
  (url) => url && !String(url).startsWith('PENDIENTE')
);

const abs = (ruta) => new URL(ruta, site.url).href;

export const organizacion = {
  '@context': 'https://schema.org',
  '@type': site.tipoSchema,
  name: site.nombre,
  url: site.url,
  logo: abs('/logo.svg'),
  description: site.descripcion,
  foundingDate: site.fundacion,
  areaServed: site.areaServed,
  // sameAs se omite mientras no haya URLs de redes confirmadas: un sameAs vacío
  // o con enlaces equivocados es peor que no declararlo. Y se filtra PENDIENTE:
  // bastaba con que el objeto no estuviera vacío para publicar el centinela
  // como dato estructurado.
  ...(redesConfirmadas.length ? { sameAs: redesConfirmadas } : {}),
};

export const paginaWeb = (titulo, ruta) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: titulo,
  url: abs(ruta),
  inLanguage: site.idioma,
  isPartOf: { '@type': 'WebSite', name: site.nombre, url: site.url },
});

export const migas = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.nombre,
    item: abs(it.ruta),
  })),
});

export const coleccion = (titulo, ruta) => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: titulo,
  url: abs(ruta),
  inLanguage: site.idioma,
});
