# ADR-0001 — Sitio multipágina estático con Astro y CSS puro

- **Fecha:** 2026-12-09
- **Estado:** aceptado
- **Fase:** 7 (decidido en el análisis previo, registrado al instalar el método)
- **Decide:** Miguel Mendoza (TEC)

## Contexto

Ccaytos AQP necesita un sitio que cumpla dos cosas a la vez que suelen tirar en
direcciones opuestas:

1. **Posicionar en Google.** Una organización pequeña vive de que la encuentren
   buscando "voluntariado Arequipa". Eso exige HTML real por ruta, indexable.
2. **Tener una experiencia visual memorable** (el concepto del hilo), que es lo que
   engancha al público joven y diferencia a la organización de una "ONG genérica".

Restricciones:

- **Sin presupuesto de hosting ni de backend.** El destino es GitHub Pages, que sirve
  archivos estáticos y nada más.
- **Mantenedor no determinado** y probablemente no técnico (bloqueo nº 9 en
  `docs/ESTADO.md`). El mecanismo de contenido tiene que ser lo más simple posible.
- **Presupuesto de rendimiento ajustado**: el público llega por móvil, con red 4G y
  equipos de gama media. LCP < 2,5 s, JS inicial < 100 KB.

## Decisión

**Sitio multipágina estático (MPA) generado con Astro, maquetado en CSS puro con
custom properties.** Una ruta real por página (`/nosotros/`, `/aliados/`…), sin router
en el cliente. La animación se resuelve primero con CSS (scroll-driven animations y
view transitions entre documentos) y solo con librería cuando el CSS no llegue y esté
autorizado en la Fase 1.

## Alternativas consideradas

| Alternativa | Por qué no |
|---|---|
| **SPA con router en el cliente** (hash `#/nosotros` o History API) | En GitHub Pages obliga a trucos con `404.html`, perjudica la indexación y rompe el principio de "HTML real por ruta". Es exactamente lo contrario del objetivo nº 1 |
| **Vite multi-página sin framework** | Funciona, pero header y footer se duplican o requieren un plugin de partials; las noticias en Markdown y el sitemap hay que resolverlos a mano. Más control a cambio de más mantenimiento sobre un proyecto que va a mantener alguien no técnico |
| **WordPress u otro CMS** | Necesita hosting con PHP y base de datos (costo recurrente que no hay), y expone superficie de ataque y actualizaciones que nadie va a atender |
| **Webflow / Framer** | Resolverían la parte visual rápido, pero son suscripción mensual, el contenido queda cautivo y no hay control sobre el peso del JS |
| **Tailwind en vez de CSS puro** | El sitio se construye sobre tokens que vienen de Figma y una paleta muy específica; con CSS puro la equivalencia token ↔ variable es 1:1 y verificable. Tailwind añadiría una capa de traducción y una dependencia de build sin beneficio claro en un sitio de ~17 rutas |

## Consecuencias

**A favor**

- HTML real por ruta: cada página es indexable y compartible por sí sola.
- Astro entrega **0 KB de JS por defecto**: el presupuesto de rendimiento arranca con
  todo el margen disponible.
- Rutas por archivos, componentes para header/footer, sitemap automático y
  optimización de imágenes integrada.
- **Content collections en Markdown con esquema validado**: el equipo puede publicar
  una noticia editando un archivo, y si llena mal un campo el build falla en lugar de
  publicar una página rota.
- Deploy oficial a GitHub Pages con GitHub Actions, gratis.
- Las view transitions entre documentos permiten que el hilo persista al navegar: el
  sitio se siente continuo **sin** pagar el precio de una SPA.

**En contra / lo que perdemos**

- Cada navegación es una carga de documento. Con view transitions se disimula, pero en
  Firefox (soporte parcial) se verá una navegación normal.
- Las secuencias de animación coordinadas entre varias secciones son más difíciles en
  CSS que con GSAP. Si la Fase 6 exige *pinning* con *scrub* fino, habrá que autorizar
  GSAP y gastar ~45 KB del presupuesto.
- Astro es una dependencia de build: el proyecto necesita Node y `npm ci` para
  compilar. Quien lo mantenga no puede editar el sitio solo desde el navegador salvo
  por la interfaz web de GitHub sobre archivos Markdown.
- CSS puro exige disciplina: sin la regla de "cero valores literales, todo desde
  tokens", el sistema se degrada más rápido que con un framework que la impone.

**Qué habría que rehacer si esto cambia**

Cambiar de MPA a SPA invalidaría la arquitectura de información de la Fase 2 y toda la
estrategia SEO. Cambiar de Astro a otro generador conservaría el CSS, el contenido
Markdown y los tokens: se rehacen las plantillas, no el diseño. Cambiar de CSS puro a
un framework de utilidades obligaría a rehacer todos los componentes.

## Referencias

- `docs/PLAN.md` §5 — análisis original del stack
- `docs/02-ia-sitemap.md` — las 17 rutas que justifican el MPA
- `cliente.yml` → `presupuesto_rendimiento`
- Astro → GitHub Pages: https://docs.astro.build/en/guides/deploy/github/
- View transitions entre documentos:
  https://developer.chrome.com/docs/web-platform/view-transitions/cross-document
- Scroll-driven animations, Baseline desde Firefox 159:
  https://infoq.com/news/2026/12/firefox-159-scroll-animations
