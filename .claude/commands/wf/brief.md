---
description: Fase 0 — brief, objetivos, inventario de activos y parametrización del cliente
argument-hint: "[nota opcional sobre qué parte del brief trabajar]"
---

Fase 0 del pipeline. Carga el skill `web-discovery` y trabaja `docs/00-brief.md`.

Foco de esta sesión: $ARGUMENTS

Procedimiento:

1. Lee `docs/00-brief.md` (si no existe, créalo desde
   `.claude/templates/docs/00-brief.md`) y `cliente.yml`.
2. Identifica qué campos del DoD de la Fase 0 faltan.
3. Para lo que falte, **pregúntalo** usando el guion de
   `.claude/skills/web-discovery/references/brief.md`. Pregunta por bloques cortos, no
   las 29 preguntas de golpe. Si ya tengo la respuesta en algún documento del repo,
   úsala en vez de preguntar.
4. Escribe lo que vayas obteniendo en `docs/00-brief.md` y sincroniza los campos
   correspondientes en `cliente.yml`.
5. Lo que no se pueda responder hoy va a la tabla de **bloqueos** con dueño y fecha
   comprometida. Un bloqueo sin dueño no se acepta: pídelo.

Reglas de esta fase:

- Un objetivo sin métrica medible no es un objetivo. Insiste.
- Si salen dos CTA primarios, fuerza la jerarquía preguntando cuál justifica el
  proyecto si el otro no ocurre.
- Si el cliente describe secciones en vez de objetivos, traduce sección → objetivo →
  métrica antes de aceptarla.
- No propongas diseño, tecnología ni secciones en esta fase. Si surge, anótalo en una
  sección "ideas para fases posteriores" y sigue.

Al terminar, verifica el DoD de la Fase 0 y reporta qué falta para cerrar la puerta.
No marques la puerta como aprobada: eso lo decide el cliente.
