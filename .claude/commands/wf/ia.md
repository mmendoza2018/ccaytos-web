---
description: Fase 2 — sitemap, plantillas de página, matriz de contenido y mapa SEO por ruta
argument-hint: "[ruta o sección concreta a trabajar; vacío = todo el sitemap]"
---

Fase 2 del pipeline. Carga el skill `web-discovery` y trabaja `docs/02-ia-sitemap.md`.

Alcance de esta sesión: $ARGUMENTS

Procedimiento:

1. Lee `docs/00-brief.md` (objetivos y CTA primario) y `docs/02-ia-sitemap.md`.
2. Define o revisa:
   - **Rutas**: una por intención de búsqueda. Si dos rutas responden a lo mismo,
     fusiónalas y di por qué.
   - **Plantillas**: agrupa las rutas en tipos de página. Menos plantillas es mejor.
   - **Matriz contenido × sección**, con la columna *canónico* rellena.
   - **SEO por ruta**: `title` ≤ 60, `description` ≤ 155, keyword principal única,
     tipo de JSON-LD (catálogo en
     `.claude/skills/web-discovery/references/ia-seo.md`).
3. Verifica sobre el sitemap que el CTA primario de `cliente.yml` está a **un clic**
   desde cualquier ruta. Si no, especifica el elemento persistente que lo garantiza y
   anótalo como requisito para la Fase 4.
4. Comprueba que ninguna keyword principal se repite entre rutas.

Reglas:

- Rutas en el idioma de `cliente.idioma`, minúsculas, sin acentos, con barra final.
- Toda ruta necesita un CTA. Si la columna queda vacía, justifica por qué existe esa
  ruta o quítala.
- No diseñes ni maquetes nada aquí. Tampoco decidas animaciones.
- Si el MVP de `cliente.yml` no está vacío, marca en la tabla qué rutas son MVP.

Al terminar, verifica el DoD de la Fase 2 y reporta qué falta. Esta puerta la aprueban
TEC+CLI.
