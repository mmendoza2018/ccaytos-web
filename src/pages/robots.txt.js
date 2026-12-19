/**
 * robots.txt generado, no escrito a mano.
 *
 * Era un archivo estático en `public/` con el dominio dentro. Al cambiar de
 * dominio se quedó apuntando al viejo: un sitemap que no existe, y nadie se
 * entera porque el archivo no se vuelve a mirar nunca. Ahora sale de
 * `astro.config.mjs`, que es donde vive el dominio de verdad.
 *
 * Las dos rutas internas se excluyen aquí y también del sitemap (el `filter`
 * de la integración). Las dos cosas, porque hacen cosas distintas: el sitemap
 * es una sugerencia de qué indexar, y esto una indicación de qué no rastrear.
 */
const INTERNAS = ['/estilos/', '/preloader/'];

export function GET({ site }) {
  const cuerpo = [
    'User-agent: *',
    'Allow: /',
    ...INTERNAS.map((r) => `Disallow: ${r}`),
    '',
    `Sitemap: ${new URL('sitemap-index.xml', site).href}`,
    '',
  ].join('\n');

  return new Response(cuerpo, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
