---
description: Fase 5 — trabajo en Figma vía MCP: variables, componentes, wireframes, UI y motion
argument-hint: "[qué trabajar: variables | componentes | wireframe <plantilla> | ui <plantilla>]"
---

Fase 5 del pipeline. Carga el skill `web-design-system` y trabaja `docs/05-figma.md`.

Alcance de esta sesión: $ARGUMENTS

Antes de empezar, verifica en este orden:

1. ¿El Figma MCP está conectado? Compruébalo con `/mcp`. Si no lo está, muestra los
   comandos de instalación de
   `.claude/skills/web-design-system/references/figma-mcp.md` y detente.
2. ¿`diseno.figma_plan` de `cliente.yml` permite **escribir** en el canvas
   (Professional / Education / Organization / Enterprise)? Si es `free`, solo se puede
   **leer**: aplica el plan B (diseñar a mano, usar el MCP para leer) y regístralo en
   `docs/05-figma.md`. No intentes escribir y fallar.
3. ¿La Fase 4 está aprobada? Sin tokens cerrados, construir componentes en Figma
   genera trabajo que habrá que rehacer.

Procedimiento, respetando el orden del skill (cada paso consume el anterior):

1. Variables = tokens de `tokens/tokens.json`, con nombres idénticos.
2. Estilos de texto por nivel semántico.
3. Componentes base con auto layout y todas las variantes de estado.
4. Wireframes de baja fidelidad por plantilla → validar con el cliente antes de pintar.
5. UI final en 1440 y 390, incluidos los **estados vacíos** (listado sin resultados,
   formulario enviado, error). Si no se diseñan aquí, se improvisarán en la Fase 8.
6. Prototipo de las interacciones clave.
7. Frames de guía de motion (estado inicial, final, duración, easing, disparador):
   son el insumo de la Fase 6.

Actualiza en `docs/05-figma.md`:

- La tabla **ruta ↔ frame** (escritorio y móvil) con su estado: `wireframe` / `UI` /
  `aprobado`. Es lo que hace que la Fase 8 sea mecánica.
- Las divergencias pendientes entre Figma y `tokens.json`.
- Fecha y persona que aprobó cada plantilla.

Si encuentras en un frame un valor que no corresponde a ningún token, **no inventes el
token**: anótalo como divergencia y resuélvelo en la Fase 4. Por esa vía se degrada
un design system en silencio.
