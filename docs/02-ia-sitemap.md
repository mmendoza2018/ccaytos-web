# 02 · Arquitectura de información y SEO — Ccaytos AQP

> Fase 2. Aprueban: técnico + cliente. DoD en `.claude/PIPELINE.md` §Fase 2.
> **Borrador** sembrado desde `docs/PLAN.md` §3 el 2026-12-09. Los `title` y
> `description` son propuestas: deben revisarse con el cliente antes de cerrar la
> puerta.

## Sitemap

```
/                         Home — experiencia "hilo" (resumen de todo + CTAs)
/nosotros/                Quiénes somos, historia, nombre, misión, visión, valores
/ejes/                    Los 3 ejes (índice)
  /ejes/social/           Tejiendo Sonrisas, Mochilas Solidarias, campañas navideñas
  /ejes/educativo/        Ccaytos Yachay, Ccaytos Joven
  /ejes/ambiental/        Jornadas de limpieza (río Chilina, Salinas), ECORETO
/proyectos/[slug]/        Ficha de cada proyecto (Markdown)
/impacto/                 Indicadores, testimonios, proyectos destacados
/aliados/                 Por qué aliarse, modalidades, formulario, logos
/dona/                    Formas de ayudar, datos de donación, campañas vigentes
/voluntariado/            Únete: qué hacemos, espacios de participación, formulario
/transparencia/           Memorias, informes, rendición de cuentas (PDFs)
/noticias/                Listado de noticias y convocatorias
  /noticias/[slug]/       Cada noticia (Markdown)
/galeria/                 Galería por categorías
/contacto/                Datos, redes, WhatsApp, formulario general
/privacidad/              Aviso de privacidad (lo exigen los formularios)
/404                      Página de error con el hilo "roto"
```

La home cuenta la historia completa con el hilo; **cada bloque enlaza a su página
profunda, que es la que posiciona en Google.** Esa es la razón de ser del MPA.

## Rutas

| Ruta | Plantilla | MVP | H1 | title (≤60) | description (≤155) | Keyword principal | JSON-LD | CTA |
|---|---|---|---|---|---|---|---|---|
| `/` | `home` | ✅ | Un hilo es frágil. Muchos hilos son fuerza. | Ccaytos AQP · Voluntariado juvenil en Arequipa | Somos un voluntariado juvenil de Arequipa. Tejemos proyectos sociales, educativos y ambientales. Súmate como voluntario o aliémonos. | voluntariado Arequipa | `NGO` + `WebPage` | Aliémonos |
| `/nosotros/` | `pagina-contenido` | ✅ | Quiénes somos | Quiénes somos · Ccaytos AQP | Desde 2021 tejemos oportunidades en Arequipa. Conoce nuestra historia, el significado de nuestro nombre, nuestra misión y nuestros 7 valores. | ONG juvenil Arequipa | `AboutPage` + `BreadcrumbList` | Únete |
| `/ejes/` | `indice-seccion` | ✅ | Nuestros tres ejes | Nuestros tres ejes de acción · Ccaytos AQP | Trabajamos en tres frentes: social, educativo y ambiental. Conoce los proyectos de cada eje y cómo puedes sumarte a ellos. | proyectos sociales Arequipa | `CollectionPage` + `BreadcrumbList` | Únete |
| `/ejes/social/` | `indice-seccion` | ✅ | Eje social | Eje social: campañas solidarias · Ccaytos AQP | Tejiendo Sonrisas, Mochilas Solidarias y campañas navideñas: así acompañamos a las comunidades de Arequipa. | campañas solidarias Arequipa | `CollectionPage` + `BreadcrumbList` | Aliémonos |
| `/ejes/educativo/` | `indice-seccion` | ✅ | Eje educativo | Eje educativo: Ccaytos Yachay y Joven · Ccaytos | Talleres y acompañamiento educativo para niños y jóvenes de Arequipa a través de Ccaytos Yachay y Ccaytos Joven. | talleres educativos niños Arequipa | `CollectionPage` + `BreadcrumbList` | Aliémonos |
| `/ejes/ambiental/` | `indice-seccion` | ✅ | Eje ambiental | Eje ambiental: limpieza del río Chilina · Ccaytos | Jornadas de limpieza en el río Chilina y Salinas, y educación ambiental en colegios con ECORETO. | limpieza río Chilina | `CollectionPage` + `BreadcrumbList` | Únete |
| `/proyectos/[slug]/` | `ficha` | — | *(nombre del proyecto)* | *(nombre)* · Ccaytos AQP | *(resumen del proyecto, ≤155)* | *(nombre del proyecto)* | `Project` + `BreadcrumbList` | Aliémonos |
| `/impacto/` | `pagina-contenido` | — | Nuestro impacto | Nuestro impacto en cifras · Ccaytos AQP | Voluntarios, beneficiarios, campañas y comunidades alcanzadas desde 2021, con testimonios de quienes lo hicieron posible. | impacto voluntariado juvenil Perú | `WebPage` + `BreadcrumbList` | Aliémonos |
| `/aliados/` | `formulario` | ✅ | Aliémonos | Aliémonos: alianzas con empresas · Ccaytos AQP | Alianza institucional, patrocinio, donación en especie, voluntariado corporativo o apoyo profesional. Escríbenos y armamos la propuesta. | alianzas ONG Arequipa | `WebPage` + `BreadcrumbList` | **Formulario de alianzas** |
| `/dona/` | `pagina-contenido` | — | Dona | Dona y apoya nuestros proyectos · Ccaytos AQP | Transferencia, Yape, Plin o donación en especie: cada aporte sostiene las campañas que hacemos en Arequipa. | donar a ONG Arequipa | `DonateAction` + `BreadcrumbList` | Donar |
| `/voluntariado/` | `formulario` | — | Únete como voluntario | Únete como voluntario en Arequipa · Ccaytos AQP | Súmate a un voluntariado juvenil con tres ejes de acción. Te contamos qué hacemos, cuánto tiempo toma y cómo postular. | ser voluntario en Arequipa | `WebPage` + `BreadcrumbList` | **Formulario de voluntariado** |
| `/transparencia/` | `pagina-contenido` | — | Transparencia | Transparencia e informes · Ccaytos AQP | Memorias anuales, informes de proyectos y rendición de cuentas de Ccaytos AQP, disponibles para descarga. | transparencia ONG Perú | `WebPage` + `BreadcrumbList` | Aliémonos |
| `/noticias/` | `listado` | — | Noticias y convocatorias | Noticias y convocatorias · Ccaytos AQP | Lo último de nuestras campañas, convocatorias de voluntariado y logros del equipo. | convocatorias voluntariado Arequipa | `CollectionPage` + `BreadcrumbList` | Únete |
| `/noticias/[slug]/` | `ficha` | — | *(titular)* | *(titular)* · Ccaytos AQP | *(resumen, ≤155)* | *(titular)* | `NewsArticle` + `BreadcrumbList` | Únete |
| `/galeria/` | `listado` | — | Galería | Galería de actividades · Ccaytos AQP | Fotos de nuestras campañas, jornadas y talleres, organizadas por eje de acción. | — *(sin keyword propia)* | `ImageGallery` + `BreadcrumbList` | Únete |
| `/contacto/` | `formulario` | ✅ | Contacto | Contacto · Ccaytos AQP | Escríbenos por WhatsApp, correo o este formulario. Respondemos en días hábiles. | contacto Ccaytos AQP | `ContactPage` + `BreadcrumbList` | WhatsApp |
| `/privacidad/` | `legal` | ✅ | Aviso de privacidad | Aviso de privacidad · Ccaytos AQP | Qué datos recogemos en nuestros formularios, para qué los usamos y cómo pedir su eliminación. | — | `WebPage` | — |
| `/404` | `404` | ✅ | Se soltó el hilo | Página no encontrada · Ccaytos AQP | *(noindex)* | — | — | Volver al inicio |

### Riesgos de canibalización a resolver antes de cerrar la puerta

1. **`/ejes/` frente a sus tres hijas.** El índice compite con las hijas si intenta
   posicionar las mismas búsquedas. Decisión propuesta: `/ejes/` se queda con la
   búsqueda genérica ("proyectos sociales Arequipa") y **no** repite el contenido de
   las hijas, solo lo resume con enlace. Validar.
2. **`/dona/` frente a `/aliados/`.** Son públicos distintos (persona vs. empresa) y
   deben sonar distintos. Si el contenido se parece, fusionarlas.
3. **`/galeria/` no tiene keyword propia** y es la ruta más caricia-visual del sitio.
   Existe por el objetivo de visibilidad, no por SEO. Si no hay fotos con autorización
   (bloqueo nº 6), esta ruta no entra en la v1.
4. **`/impacto/` y `/transparencia/`** se solapan conceptualmente. Propuesta:
   `/impacto/` son las cifras y los testimonios (emocional, para convencer);
   `/transparencia/` son los documentos descargables (racional, para auditar).
   Si el cliente no tiene documentos aprobados, `/transparencia/` se aplaza.

## Plantillas de página

| Plantilla | Rutas que la usan | Elementos fijos | Estados vacíos a diseñar |
|---|---|---|---|
| `home` | `/` | Preloader, hero, manifiesto, 4 datos, misión/visión, 3 ejes, impacto, formas de colaborar, 7 valores, últimas noticias, formulario corto, footer | Sin noticias publicadas |
| `indice-seccion` | `/ejes/` y sus 3 hijas | Intro, grilla de hijos/proyectos, CTA | Eje sin proyectos publicados |
| `pagina-contenido` | `/nosotros/`, `/impacto/`, `/dona/`, `/transparencia/` | H1, sumario, cuerpo, relacionados, CTA | Sección sin datos (p. ej. impacto sin cifras aprobadas) |
| `ficha` | `/proyectos/[slug]/`, `/noticias/[slug]/` | Datos estructurados, galería, relacionados | Sin imágenes, sin proyectos relacionados |
| `listado` | `/noticias/`, `/galeria/` | Filtros por categoría, paginación | Sin resultados, filtro sin coincidencias |
| `formulario` | `/aliados/`, `/voluntariado/`, `/contacto/` | Formulario corto arriba, prueba social, alternativa de contacto visible | Enviado con éxito, error de envío, endpoint caído |
| `legal` | `/privacidad/` | Texto, fecha de actualización | — |
| `404` | `/404` | Hilo "roto", enlaces a las 5 rutas principales | — |

**8 plantillas.** Los estados vacíos de la última columna se diseñan en la Fase 5 o se
improvisarán en la Fase 8: es la causa más común de que un sitio se vea roto el primer
día, cuando todavía no hay contenido.

## Matriz contenido × sección

| Bloque de contenido | Fuente | Ruta(s) donde aparece | Canónico en |
|---|---|---|---|
| Historia y significado del nombre | Documento guía | `/`, `/nosotros/` | `/nosotros/` |
| Misión y visión | Documento guía | `/`, `/nosotros/` | `/nosotros/` |
| Los 7 valores | Documento guía | `/`, `/nosotros/` | `/nosotros/` |
| Descripción de cada eje | Documento guía | `/`, `/ejes/`, `/ejes/<eje>/` | `/ejes/<eje>/` |
| Fichas de proyecto | Documento guía + **faltantes** | `/ejes/<eje>/`, `/proyectos/<slug>/` | `/proyectos/<slug>/` |
| Indicadores de impacto | **FALTA** (bloqueo nº 4) | `/`, `/impacto/`, `/ejes/<eje>/` | `/impacto/` |
| Modalidades de colaboración | Documento guía | `/`, `/aliados/` | `/aliados/` |
| Datos de donación | **FALTA** (bloqueo nº 7) | `/dona/` | `/dona/` |
| Testimonios | **FALTA** | `/impacto/`, `/voluntariado/` | `/impacto/` |
| Logos de aliados | **FALTA** (permiso de uso) | `/`, `/aliados/` | `/aliados/` |
| Documentos de transparencia | **FALTA** | `/transparencia/` | `/transparencia/` |
| Datos de contacto y redes | **FALTA** (bloqueo nº 8) | footer de todas, `/contacto/` | `src/data/site.json` |
| Noticias | Por crear | `/`, `/noticias/`, `/noticias/<slug>/` | `/noticias/<slug>/` |
| Fotos por eje | Parcial, **sin autorizaciones** | `/galeria/`, fichas, `/ejes/<eje>/` | `/galeria/` |

**Siete de los catorce bloques de contenido no existen todavía.** Eso es el verdadero
estado del proyecto, y es lo que la Fase 3 tiene que convertir en una lista con dueños
y fechas.

## Recorrido del CTA primario

| Ruta | Clics hasta el formulario de alianzas | Cómo se garantiza |
|---|---|---|
| Todas | 1 | Botón "Aliémonos / Dona" persistente en el header (escritorio) y en una barra inferior fija (móvil) |

**Requisito para la Fase 4:** ese par de botones persistentes es un componente del
design system, no un adorno del header. Debe diseñarse con sus estados y verificarse
que no tapa contenido en móvil ni rompe el objetivo táctil mínimo de 44 px.

## Convenciones de URL

- **Idioma:** español (`es-PE`), minúsculas, guiones, sin acentos ni ñ.
- **Barra final:** siempre (`/nosotros/`). `trailingSlash: 'always'` en la config.
- **Patrón de slugs:** `[eje]`/`[nombre-proyecto]` en kebab-case sin tildes
  (`tejiendo-sonrisas`, `ccaytos-yachay`, `ecoreto`).
- **Jerarquía que refleja la navegación:** `/ejes/social/`, no `/social-eje/`.
- Ninguna URL publicada se cambia sin plan de redirección (en hosting estático,
  `canonical` + `meta refresh` documentado en un ADR).

## Redirecciones

| URL antigua | URL nueva | Motivo |
|---|---|---|
| — | — | Sitio nuevo: no hay URLs previas que preservar |
