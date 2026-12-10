---
description: Fase 10 — auditorías de rendimiento, accesibilidad, SEO técnico y funcional
argument-hint: "[rendimiento | accesibilidad | seo | funcional; vacío = las cuatro]"
---

Fase 10 del pipeline. Carga el skill `web-qa` y trabaja `docs/07-qa.md`.

Auditoría(s) a ejecutar: $ARGUMENTS — si está vacío, las cuatro.

Trabaja sobre el **sitio desplegado**, no en local: el local no tiene la latencia real
ni las cabeceras del hosting. Si no hay despliegue, dilo y detente.

Para cada auditoría, sigue el procedimiento de su referencia:

| Auditoría | Referencia |
|---|---|
| Rendimiento | `.claude/skills/web-qa/references/rendimiento.md` |
| Accesibilidad | `.claude/skills/web-qa/references/accesibilidad.md` |
| SEO técnico | `.claude/skills/web-qa/references/seo-tecnico.md` |
| Funcional | el propio `SKILL.md` de `web-qa` |

Condiciones de prueba obligatorias (no solo el navegador de escritorio):

- Red 4G simulada
- Sin JavaScript
- Solo teclado
- `prefers-reduced-motion` activado
- Zoom 200%
- Viewport de 390 px

Lo que requiere un dispositivo físico o un lector de pantalla no lo puedes ejecutar:
**dilo explícitamente** y déjalo como tarea para el responsable técnico, en vez de
darlo por aprobado.

Registra todo en `docs/07-qa.md`:

- Tabla de métricas por ruta y dispositivo, con enlace al informe guardado
- Tabla de problemas: `# · problema · plantilla · criterio · gravedad · estado`
- Gravedad `bloqueante` para lo que impide usar el sitio. Los bloqueantes no se
  negocian: impiden lanzar.

Al terminar, reporta un veredicto claro: **listo para lanzar** o **qué falta**. No
suavices un incumplimiento de presupuesto ni un problema bloqueante.
