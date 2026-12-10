# Arquitectura de información y SEO (Fase 2)

## Tabla de rutas — formato obligatorio

| Ruta | Plantilla | H1 | title (≤60) | description (≤155) | Keyword principal | JSON-LD | CTA |
|---|---|---|---|---|---|---|---|

Reglas de llenado:

- **`title`**: `<tema> · <marca>` o `<tema> en <ciudad> · <marca>`. Lo distintivo
  primero: Google corta por la derecha.
- **`description`**: no es para el ranking, es para el clic. Debe contener la promesa
  y, si aplica, la acción. 155 caracteres es el límite duro.
- **Keyword principal**: una sola por ruta. Si se repite en dos rutas, fusionarlas o
  reenfocar una.
- **CTA**: qué acción primaria ofrece esa ruta. Si la columna queda vacía, la ruta no
  sirve al objetivo del sitio: justificar por qué existe.

## Plantillas de página — catálogo típico

| Plantilla | Para qué | Elementos fijos |
|---|---|---|
| `home` | Resumen y derivación | Hero, bloques resumen con enlace profundo, CTA doble |
| `indice-seccion` | Agrupa hijos | Intro, grilla de hijos, CTA |
| `pagina-contenido` | Texto largo | H1, sumario, cuerpo, enlaces relacionados |
| `ficha` | Entidad repetible (proyecto, servicio) | Datos estructurados, galería, relacionados |
| `listado` | Colección con fecha (noticias) | Filtros, paginación, feed |
| `formulario` | Conversión | Formulario corto arriba, prueba social, alternativa de contacto |
| `legal` | Privacidad, términos | Texto, fecha de actualización |
| `404` | Error | Búsqueda o enlaces a las 5 rutas principales |

Regla: si una plantilla se usa una sola vez y no es la home, probablemente sea una
variación de otra. Menos plantillas = menos diseño = menos deriva visual.

## Matriz contenido × sección

| Bloque de contenido | Fuente | Ruta(s) donde aparece | ¿Canónico en? |
|---|---|---|---|

La columna **canónico** es la importante: un mismo texto en tres rutas debe tener una
ruta dueña y en las otras aparecer resumido con enlace. Texto idéntico duplicado entre
rutas es contenido duplicado para Google.

## JSON-LD por tipo de organización

Elegir el tipo más específico que aplique; `Organization` es el genérico.

| Entidad | Tipo | Dónde | Campos mínimos |
|---|---|---|---|
| La organización | `NGO` / `LocalBusiness` / `Organization` | home | `name`, `url`, `logo`, `description`, `foundingDate`, `areaServed`, `sameAs[]`, `contactPoint` |
| Una página cualquiera | `WebPage` | todas | `name`, `url`, `inLanguage`, `isPartOf` |
| Migas | `BreadcrumbList` | rutas internas | `itemListElement[]` con `position`, `name`, `item` |
| Noticia | `NewsArticle` | `/noticias/<slug>/` | `headline`, `datePublished`, `dateModified`, `author`, `image`, `publisher` |
| Campaña con fecha | `Event` | ficha de campaña | `name`, `startDate`, `location`, `organizer`, `eventStatus` |
| Proyecto / programa | `Project` (o `CreativeWork`) | ficha | `name`, `description`, `funder`, `sponsor` |
| Preguntas frecuentes | `FAQPage` | ruta con FAQ real | `mainEntity[]` |
| Donación | `DonateAction` | `/dona/` | `recipient`, `target` |

Errores que invalidan el marcado:
- Marcar contenido que no está visible en la página.
- `FAQPage` sin preguntas visibles reales.
- Dos entidades `Organization` distintas en el mismo sitio.
- Fechas sin zona horaria en `Event`.

Validar siempre con el Rich Results Test antes de cerrar la Fase 8 de una ruta.

## Convención de URLs

- Idioma del cliente, minúsculas, guiones, sin acentos ni ñ (`/ninez/` no `/niñez/`).
- Barra final consistente en todo el sitio (`trailingSlash` en la config del generador).
- Jerarquía que refleja la navegación: `/ejes/social/`, no `/social-eje/`.
- Nunca cambiar una URL publicada sin redirección 301. En hosting estático sin
  servidor, eso significa dejar la página antigua con `<link rel="canonical">` a la
  nueva y un `meta refresh`: documentarlo en un ADR.

## Verificación del recorrido del CTA

Sobre el sitemap, para cada ruta: ¿cuántos clics hasta el CTA primario? Si alguna
supera 1, el sitio necesita un elemento persistente (header fijo o barra inferior en
móvil) y eso es un requisito de diseño que entra en la Fase 4, no una ocurrencia de
la Fase 8.
