---
name: web-design-system
description: Design system y flujo con Figma — definir tokens (color, tipografía fluida, espaciado, radios, sombras, duraciones), verificar contraste AA, mantener la equivalencia 1:1 entre variables de Figma y custom properties de CSS, generar tokens.css desde tokens.json, y operar el Figma MCP (leer diseño, escribir en canvas, plan B con cuenta gratuita). Úsalo en las Fases 4 y 5, o cuando haya que crear, cambiar o sincronizar un token o leer un frame de Figma antes de maquetar.
---

# Design system y Figma

Cubre las fases 4 (tokens) y 5 (Figma) del pipeline.

## La regla que sostiene todo

**`tokens/tokens.json` es la única fuente de verdad.** De ahí sale `tokens.css`
(generado, nunca editado a mano) y ahí se reflejan las variables de Figma con
**nombres idénticos**. Si un componente necesita un valor que no existe como token,
la respuesta no es escribirlo a mano: es decidir si el token falta en el sistema o si
el diseño está improvisando.

Consecuencia operativa: un valor hex o un `px` literal en un archivo de componente es
un bug, no un atajo.

## Convención de nombres — idéntica en Figma y CSS

| Figma (variable) | CSS (custom property) |
|---|---|
| `color/base/fondo` | `--color-base-fondo` |
| `color/eje/social` | `--color-eje-social` |
| `font/size/titulo-xl` | `--font-size-titulo-xl` |
| `space/4` | `--space-4` |
| `radius/md` | `--radius-md` |
| `motion/duracion/media` | `--motion-duracion-media` |

Regla mecánica: la barra de Figma se convierte en guion, se prefija con `--`, todo en
minúsculas, sin acentos. Así el Figma MCP traduce sin interpretar y cualquier
divergencia es detectable con una comparación textual.

## Escalas

Definir **escalas cerradas**, no valores sueltos. Si hace falta un valor intermedio,
se añade a la escala con nombre, no se mete inline.

- **Espaciado:** progresión geométrica (`0.25 · 0.5 · 0.75 · 1 · 1.5 · 2 · 3 · 4 · 6 · 8` rem).
- **Tipografía:** escala fluida con `clamp()`, un paso por nivel semántico (no por
  tamaño). Ver `references/tokens.md` para la fórmula y la tabla.
- **Radios, sombras, duraciones, easings:** 3-5 valores máximo cada uno. Más que eso
  no se recuerda y se usa al azar.
- **Color:** roles, no nombres de color. `--color-accion-fondo`, no `--color-granate`.
  Los nombres de pintura se vuelven mentira al primer rediseño.

## Contraste: se verifica, no se estima

Toda combinación texto/fondo que el diseño vaya a usar se verifica contra WCAG AA
(4.5:1 texto normal, 3:1 texto grande y elementos de interfaz) y se registra en
`docs/04-design-system.md` con el ratio. Procedimiento y script de verificación:
`references/tokens.md` §Contraste.

Una paleta cálida de tierra (crudos, mostazas, terracotas) **falla contraste con
frecuencia**. Se detecta en la Fase 4 o se descubre en la Fase 10, cuando rehacer la
paleta es carísimo.

## Figma MCP

Instalación, verificación de permisos, orden de trabajo en el archivo, qué hacer con
plan gratuito y cómo leer un frame antes de maquetar: `references/figma-mcp.md`.

Resumen operativo:
- **Leer** diseño (frames, variables, auto layout) funciona con cualquier plan.
- **Escribir en canvas** requiere plan Professional / Education / Organization /
  Enterprise y permiso de edición. Verificarlo **antes** de planificar la Fase 5.
- Antes de maquetar un componente en la Fase 8, **leer su frame**. Maquetar de memoria
  o de una captura produce deriva visual que nadie detecta hasta la revisión final.

## Generar tokens.css

El generador vive en `scripts/tokens.mjs` (se crea en la Fase 7) y se ejecuta con
`npm run tokens`. Contrato: lee `tokens/tokens.json`, escribe
`src/styles/tokens.css` con un encabezado `/* GENERADO — no editar */`, y falla si
algún token referencia otro que no existe.

Hasta la Fase 7, `tokens.json` se mantiene a mano y es igualmente la fuente de verdad.

## Componentes base — inventario mínimo

Cada uno con todos sus estados, o el diseño está incompleto:

| Componente | Estados obligatorios |
|---|---|
| Botón primario / secundario | reposo, hover, foco visible, activo, deshabilitado, cargando |
| Enlace en texto | reposo, hover, foco, visitado |
| Campo de formulario | vacío, con foco, relleno, error con mensaje, deshabilitado |
| Tarjeta | reposo, hover, con y sin imagen, título de 1 y de 3 líneas |
| Navegación | escritorio, móvil cerrada, móvil abierta, ruta activa |
| Contador / dato | valor corto y largo, estado inicial antes de animar |

El estado **foco visible** se olvida siempre y es el que decide si el sitio es usable
con teclado. Si no está en el Figma, pedirlo.
