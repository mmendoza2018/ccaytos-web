---
name: web-discovery
description: Fases de definición de un sitio web — brief y descubrimiento (Fase 0), arquitectura de información, sitemap y mapa SEO (Fase 2), e inventario de contenido con sus faltantes (Fase 3). Úsalo para entrevistar al cliente, definir objetivos y KPIs, diseñar rutas y plantillas de página, asignar title/description/JSON-LD por ruta, construir la matriz contenido×sección, o detectar y perseguir contenido pendiente.
---

# Definición: brief, arquitectura de información, contenido

Cubre las fases 0, 2 y 3 del pipeline. Son las que más barato cuesta hacer bien y
más caro cuesta rehacer.

## Principio

El sitio no se diseña alrededor de lo que el cliente quiere contar, sino alrededor de
**la acción que el cliente necesita que ocurra**. Un solo CTA primario, medible. Todo
lo demás está subordinado a él.

## Fase 0 — Brief

Las preguntas que hay que arrancarle al cliente, en orden de importancia. Detalle y
guion de entrevista: `references/brief.md`.

Lo mínimo para cerrar la puerta:

1. **El objetivo medible.** No "tener presencia", sino "recibir N consultas de
   empresas al mes". Si el cliente no puede nombrar la métrica, no hay objetivo.
2. **El CTA primario, único.** Si salen dos candidatos, forzar la jerarquía: ¿cuál
   justifica el proyecto si el otro no ocurre?
3. **Los públicos**, ordenados. Un público que no cambia ninguna decisión de diseño
   no es un público, es un deseo.
4. **El inventario de activos**: logo en vector, manual de marca, fotos con
   autorización, textos, cifras con respaldo, dominio, cuentas de redes.
5. **Quién mantendrá el sitio** después del lanzamiento, y con qué habilidad técnica.
   Esto determina si el contenido va en Markdown, en un CMS o fijo en el código.
6. **Dominio y hosting**: quién lo elige, quién lo paga, quién administra la cuenta.
   Registrar nombres de personas, no "la organización".

Trampa frecuente: el cliente describe secciones ("queremos una sección de galería")
en vez de objetivos. Traducir siempre sección → objetivo → métrica antes de aceptarla.

## Fase 2 — Arquitectura de información y SEO

Procedimiento:

1. **Rutas.** Una ruta por intención de búsqueda distinta. Si dos rutas responderían a
   la misma búsqueda, se fusionan: dos páginas compitiendo por la misma keyword se
   canibalizan.
2. **Plantillas.** Agrupar las rutas en tipos de página (home, índice de sección,
   ficha, listado, formulario, legal). Cada plantilla se diseña una vez.
3. **Matriz contenido × sección.** Tabla de qué bloque de contenido alimenta qué
   sección de qué ruta. Es lo que convierte la Fase 3 en una lista concreta y lo que
   revela contenido duplicado.
4. **SEO por ruta.** Cada ruta recibe `title` (≤ 60 car.), `meta description`
   (≤ 155), keyword principal, keywords secundarias y tipo de JSON-LD.
5. **Recorrido del CTA.** Verificar sobre el sitemap que el CTA primario está a un
   clic desde cualquier ruta. Si no, añadir el elemento persistente que lo garantice.

Detalle, plantillas de tabla, y el catálogo de tipos de JSON-LD por tipo de
organización: `references/ia-seo.md`.

## Fase 3 — Contenido

El entregable no es "el texto", es **el texto más la lista de lo que falta con dueño y
fecha**. Un placeholder sin dueño es una bomba de tiempo que estalla en el lanzamiento.

Reglas:

- Todo placeholder se marca de forma **detectable** en el código:
  `<!-- PENDIENTE(dueño, AAAA-MM-DD): descripción -->`. Así se puede auditar con grep
  antes de lanzar.
- Las **cifras** (beneficiarios, voluntarios, montos) necesitan respaldo del cliente
  por escrito. Una ONG que publica una cifra sin respaldo se expone.
- Las **fotos con personas identificables** necesitan autorización, y si aparecen
  menores de edad, autorización del tutor. Esto se verifica antes de maquetar, no
  después.
- Los **logos de terceros** (aliados, patrocinadores) necesitan permiso de uso.
- El contenido legal (privacidad, uso de datos del formulario) es contenido: entra en
  el inventario, no se improvisa al final.

Guion para perseguir faltantes y formato del checklist: `references/contenido.md`.

## Qué escribir

| Fase | Archivo | Plantilla |
|---|---|---|
| 0 | `docs/00-brief.md` | `.claude/templates/docs/00-brief.md` |
| 2 | `docs/02-ia-sitemap.md` | `.claude/templates/docs/02-ia-sitemap.md` |
| 3 | `docs/03-contenido.md` | `.claude/templates/docs/03-contenido.md` |
