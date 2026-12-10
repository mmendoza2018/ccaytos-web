---
description: Fase 8/9 — implementar una ruta, un componente o un efecto de motion
argument-hint: "<ruta | componente | efecto>  ej: /nosotros/  ·  tarjeta-proyecto  ·  motion:hilo"
---

Fase 8 (páginas) o 9 (motion) del pipeline. Carga el skill `web-build`; si el objetivo
empieza por `motion:`, carga además `web-motion`.

Objetivo: $ARGUMENTS

## Antes de escribir una línea

Verifica, y si algo falta **eso** es el trabajo, no maquetar:

- [ ] La puerta de diseño de esta sección está aprobada en `docs/ESTADO.md`
- [ ] El frame correspondiente existe y está marcado `aprobado` en `docs/05-figma.md`
- [ ] El contenido existe en `src/content`/`src/data`, o está marcado con
      `PENDIENTE(dueño, fecha)`
- [ ] Los tokens que hacen falta existen en `tokens/tokens.json`
- [ ] Si es motion: el efecto está especificado en `docs/06-motion.md` y su librería,
      si la usa, está en `stack.librerias_aprobadas`

## Procedimiento

1. **Lee el frame de Figma** vía MCP. No una captura, no de memoria.
2. Maqueta traduciendo, no copiando: HTML semántico en vez de `div` anidados, grid/flex
   en vez de posiciones absolutas, `var(--token)` en vez de valores literales, y los
   atributos de accesibilidad que Figma no conoce.
3. Rellena el `<Seo>` con lo que dice `docs/02-ia-sitemap.md` para esa ruta, incluido
   el JSON-LD.
4. Comprueba el resultado en 1440 y 390 contra el frame.
5. Si encuentras un valor del frame que no tiene token, anótalo como divergencia y
   resuélvelo en la Fase 4. **No inventes el token sobre la marcha.**

## DoD antes de dar por hecha la ruta

- [ ] Fiel al frame en 1440 y 390, incluidos los estados vacíos
- [ ] Un solo `<h1>`, jerarquía de encabezados sin saltos, landmarks presentes
- [ ] `<Seo>` completo; JSON-LD validado
- [ ] Navegable solo con teclado, foco visible siempre
- [ ] `alt` descriptivo en todas las imágenes (vacío solo si son decorativas)
- [ ] Imágenes con dimensiones o `aspect-ratio`; `loading="lazy"` salvo el LCP
- [ ] **Cero valores literales** de color, espaciado, radio o duración en el CSS
- [ ] Sin `PENDIENTE(` sin dueño y fecha
- [ ] Si lleva motion: probado con reduced-motion y con JS deshabilitado
- [ ] Lighthouse SEO ≥ 95 y a11y ≥ 95 en esa ruta

Reporta el resultado del DoD ítem por ítem. Si algo no se cumple, dilo: no lo
presentes como terminado.
