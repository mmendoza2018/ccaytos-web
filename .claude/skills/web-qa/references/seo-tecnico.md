# Auditoría de SEO técnico

## Sonda por ruta

Sobre el sitio desplegado, con el navegador:

```js
(() => {
  const m = (sel, attr = 'content') => document.querySelector(sel)?.getAttribute(attr);
  const r = {
    url: location.href,
    lang: document.documentElement.lang,
    title: document.title,
    titleLen: document.title.length,
    desc: m('meta[name=description]'),
    descLen: (m('meta[name=description]') || '').length,
    canonical: m('link[rel=canonical]', 'href'),
    robots: m('meta[name=robots]'),
    h1: [...document.querySelectorAll('h1')].map(h => h.textContent.trim()),
    jerarquia: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => h.tagName),
    og: Object.fromEntries([...document.querySelectorAll('meta[property^="og:"]')]
      .map(e => [e.getAttribute('property'), e.content])),
    twitter: m('meta[name="twitter:card"]'),
    jsonLd: [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map(s => { try { return JSON.parse(s.textContent); } catch { return 'ILEGIBLE'; } }),
    imgSinAlt: [...document.images].filter(i => !i.hasAttribute('alt')).map(i => i.src),
    imgAltVacio: [...document.images].filter(i => i.alt === '').length,
    enlacesVagos: [...document.querySelectorAll('a')]
      .filter(a => /^(leer más|más|aquí|click|ver)$/i.test(a.textContent.trim()))
      .map(a => a.href),
    enlacesSinTexto: [...document.querySelectorAll('a')]
      .filter(a => !a.textContent.trim() && !a.getAttribute('aria-label')).length,
    palabras: document.querySelector('main')?.innerText.split(/\s+/).length,
  };
  console.log('[SEO]', JSON.stringify(r, null, 2));
  return r;
})();
```

## Verificaciones

### Por ruta
- [ ] `title` único en todo el sitio, ≤ 60 caracteres, coincide con `02-ia-sitemap.md`
- [ ] `description` única, ≤ 155 caracteres
- [ ] `canonical` absoluto, con el protocolo y el dominio correctos, con barra final
- [ ] Un solo `<h1>`, sin saltos de nivel en la jerarquía
- [ ] OG completo: `og:title`, `og:description`, `og:url`, `og:image`, `og:type`,
      `og:locale`
- [ ] `og:image` existe, es accesible públicamente y mide 1200×630
- [ ] JSON-LD presente, del tipo asignado en la Fase 2, y **válido**
- [ ] Todas las imágenes con `alt` (vacío solo si son decorativas)
- [ ] Sin enlaces con texto vago ("leer más" a secas)
- [ ] Contenido real en HTML, no solo dentro de `canvas`/JS

### Del sitio
- [ ] `sitemap.xml` existe, lista todas las rutas públicas y ninguna privada
- [ ] `robots.txt` apunta al sitemap y no bloquea nada que deba indexarse
- [ ] Ninguna ruta pública con `noindex` por accidente
- [ ] Barra final consistente: `/nosotros` redirige o no existe; solo `/nosotros/`
- [ ] Sin contenido duplicado entre rutas (misma copia en dos URLs)
- [ ] Dos rutas no compiten por la misma keyword principal
- [ ] El 404 devuelve estado 404, no 200
- [ ] HTTPS forzado; `http://` redirige
- [ ] `www` y dominio raíz resuelven al mismo sitio (uno redirige al otro)

### Validadores externos
- Rich Results Test (Google) — para cada tipo de JSON-LD usado
- Schema Markup Validator — estructura general
- Facebook Sharing Debugger y el previsualizador de WhatsApp — tarjeta OG real
- Search Console → Inspección de URL — cómo lo ve Google de verdad

## Errores frecuentes

| Error | Efecto |
|---|---|
| `canonical` relativo o apuntando a localhost | Google indexa mal o nada |
| `og:image` con ruta relativa | La tarjeta sale sin imagen al compartir |
| JSON-LD describiendo contenido que no está visible | Penalización por marcado engañoso |
| Dos `Organization` distintas en el sitio | Google no sabe quién es la entidad |
| `description` idéntica en varias rutas | Google la ignora y escribe otra |
| `title` que empieza por el nombre de la marca | Lo distintivo se corta en el resultado |
| Texto del hero dentro de un `canvas` | Esa página no tiene contenido para Google |
| Sitemap con rutas que devuelven 404 | Pérdida de confianza del rastreador |

## Contenido y posicionamiento local

Para una organización pequeña, el posicionamiento viene de tres sitios, en este orden:

1. **Contenido nuevo con frecuencia.** Es lo que más mueve la aguja. Una sección de
   noticias actualizada vale más que cualquier optimización técnica.
2. **Enlaces desde terceros**: aliados, municipalidades, prensa local, perfiles
   sociales. Pedirlos explícitamente al cliente: cada aliado que enlace cuenta.
3. **Especificidad geográfica**: la ciudad y la región en los `title`, en el
   contenido y en el JSON-LD (`areaServed`). Las búsquedas reales llevan el lugar.

Registrar en `docs/07-qa.md` un plan de contenido posterior al lanzamiento: qué se
publica, con qué frecuencia y quién lo escribe. Sin eso, el SEO técnico perfecto se
estanca en dos meses.
