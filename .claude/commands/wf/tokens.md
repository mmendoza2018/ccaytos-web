---
description: Fase 4 — design system: tokens, escalas, contraste AA e inventario de componentes
argument-hint: "[qué parte: color | tipografia | espaciado | motion | componentes]"
---

Fase 4 del pipeline. Carga el skill `web-design-system` y trabaja
`docs/04-design-system.md` + `tokens/tokens.json`.

Alcance de esta sesión: $ARGUMENTS

Procedimiento:

1. Lee `docs/00-brief.md` (dirección visual y tono), `docs/02-ia-sitemap.md`
   (plantillas que hay que vestir) y `tokens/tokens.json`.
2. Define o ajusta las escalas, en este orden:
   - **Color**: primitivos (la pintura) y roles (el uso). Los componentes solo usarán
     roles. Declara `sobre` y `minimo` en cada rol de texto.
   - **Tipografía**: niveles semánticos, no tamaños. Máximo 6. `min`/`max` para el
     `clamp()`.
   - **Espaciado, radios, sombras**: escalas cerradas y cortas.
   - **Motion**: 3 duraciones y 2 easings. Nada más.
   - **Layout**: ancho de contenido, ancho de texto (60-75 caracteres), gutter.
3. **Verifica el contraste** de todos los pares declarados con el script de
   `.claude/skills/web-design-system/references/tokens.md`. Si alguno falla AA,
   corrige el token: no lo dejes para después. Las paletas cálidas de tierra fallan
   con frecuencia y descubrirlo en la Fase 10 es carísimo.
4. Completa el inventario de componentes base **con todos sus estados**, incluido
   `foco visible` — el que siempre se olvida y el que decide si el sitio es usable con
   teclado.
5. Registra en `docs/04-design-system.md` la tabla de tokens, los ratios de contraste
   medidos y las decisiones (por qué esta escala, por qué este nivel).

Reglas:

- Los nombres de token son los mismos en Figma y en CSS (barra → guion, prefijo `--`,
  minúsculas, sin acentos). Esa equivalencia 1:1 es lo que hace el flujo verificable.
- Nombra los colores por **rol** (`--color-accion-fondo`), no por pintura
  (`--color-granate`).
- Si hace falta un valor intermedio, se añade a la escala con nombre. No se mete inline.
- Decide **ahora** si hay modo oscuro: añade una variante a cada verificación de
  contraste y se hace más caro después.

Al terminar, verifica el DoD de la Fase 4. Esta puerta la aprueban TEC+CLI.
