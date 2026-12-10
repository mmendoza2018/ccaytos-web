---
description: Fase 1 — teardown técnico de sitios de referencia y tabla de decisión de librerías
argument-hint: "[url o nombre del sitio a analizar; vacío = los pendientes del plan]"
---

Fase 1 del pipeline. Carga el skill `web-benchmark` y trabaja `docs/01-referencias.md`.

Sitio(s) a analizar: $ARGUMENTS
Si está vacío, toma los que falten de la lista de referencias del proyecto
(`docs/PLAN.md` §13 o `docs/01-referencias.md`), en el orden en que estén priorizados.

Procedimiento:

1. Carga los tools del navegador en **una sola** llamada a ToolSearch (lista en el
   skill).
2. `tabs_context_mcp` y abre una **pestaña nueva**. No reutilices las del usuario.
3. Por cada sitio, ejecuta el checklist de
   `.claude/skills/web-benchmark/references/checklist-teardown.md`: sonda de detección,
   red, prueba CSS-vs-JS, rendimiento, viewport móvil.
4. Graba un GIF corto de cada efecto que nos interese imitar, con nombre descriptivo,
   en `docs/media/`.
5. Escribe la ficha del sitio en `docs/01-referencias.md`.
6. Actualiza la tabla de decisión *efecto → cómo lo hacen → cómo lo haremos → KB →
   fallback → decisión*.

Reglas:

- Máximo 2-3 sitios por sesión. Más que eso degrada el detalle.
- Cada conclusión necesita las tres partes: cómo lo hacen, cómo lo haremos, **qué
  perdemos**. "Usa GSAP" no es una conclusión.
- No instales nada. Esta fase decide, no ejecuta.
- No toques botones que puedan abrir un `alert`/`confirm`. No inicies sesión en sitios
  de terceros.
- Si un sitio falla 2-3 veces, detente y pregunta en vez de insistir.

Al cerrar la fase: suma la columna de KB, compárala con
`presupuesto_rendimiento.js_inicial_kb` de `cliente.yml`, y copia las librerías
marcadas como autorizadas a `stack.librerias_aprobadas`. Si la suma excede el
presupuesto, la puerta no cierra: propón qué degradar o aplazar.
