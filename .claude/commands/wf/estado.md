---
description: Dónde vamos en el pipeline, qué sigue y qué bloquea
---

Carga el skill `web-pipeline` y reporta el estado del proyecto.

1. Lee `docs/ESTADO.md` y `cliente.yml`.
2. Lee de `.claude/PIPELINE.md` **solo** la sección de la fase actual.
3. Verifica el DoD de la fase actual contra los archivos reales — abriéndolos, no de
   memoria.

Responde con esta estructura, sin rodeos:

**Fase actual** — número, nombre, desde cuándo.

**DoD de la fase** — tabla de ítems con ✅ cumplido / ⬜ pendiente / ⚠️ no verificable.
Para los pendientes, di qué falta concretamente.

**Bloqueos abiertos** — qué, de quién, desde cuándo, si venció la fecha.

**Lo siguiente** — una sola acción recomendada, con el comando que la ejecuta. Si hay
varias posibles, recomienda una y di por qué, no listes opciones.

**Deuda detectada** — si al revisar encuentras divergencias (tokens sin usar, valores
literales en CSS, `PENDIENTE(` sin dueño, artefacto que contradice un ADR), dilo aquí.
Si no hay, omite la sección.

No modifiques nada en este comando. Es solo lectura.
