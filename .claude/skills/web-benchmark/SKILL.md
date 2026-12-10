---
name: web-benchmark
description: Teardown técnico de sitios de referencia con el navegador (Claude in Chrome) para decidir con qué construir antes de instalar nada. Úsalo en la Fase 1, cuando haya que averiguar con qué está hecho un sitio, qué librerías carga, cómo logra un efecto concreto, cuánto pesa, o para producir la tabla efecto → técnica → nuestra vía → costo en KB que autoriza (o veta) cada librería del proyecto.
---

# Benchmark técnico de referencias

## Por qué esta fase existe

Decidir el stack mirando capturas lleva a instalar tres librerías para efectos que el
CSS ya hace. El entregable de esta fase es **la lista de librerías autorizadas** del
proyecto, con su costo. Lo que no pase por aquí no entra después.

## Procedimiento por sitio

Cargar los tools de navegador en **una sola** llamada a ToolSearch antes de empezar.
Núcleo + lo necesario para esta fase:

```
select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__tabs_create_mcp,
mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__read_network_requests,
mcp__claude-in-chrome__javascript_tool,mcp__claude-in-chrome__read_console_messages,
mcp__claude-in-chrome__computer,mcp__claude-in-chrome__gif_creator
```

Luego, por cada sitio:

1. `tabs_context_mcp` y abrir **pestaña nueva** (no reutilizar las del usuario).
2. Navegar y dejar cargar.
3. Correr la sonda de detección (`references/checklist-teardown.md` §1).
4. Leer la red: scripts, su tamaño real, dominios de terceros.
5. Reproducir cada efecto que nos interesa haciendo scroll/hover y observar **si los
   estilos cambian inline** (JS) o no (CSS).
6. Grabar un GIF corto de cada efecto que queramos imitar, con nombre descriptivo.
7. Rellenar la ficha del sitio.

No analizar más de 2-3 sitios por sesión: el detalle se degrada y la tabla final se
vuelve genérica.

## Qué hay que concluir, no solo observar

La observación "usa GSAP" no sirve. La conclusión útil tiene esta forma:

> El hilo que recorre la página es un `<path>` SVG cuyo `stroke-dashoffset` cambia con
> el scroll. Lo hacen con ScrollTrigger (GSAP 3.12, 71 KB gz con el plugin). Nosotros
> lo haremos con `animation-timeline: scroll()` sobre el mismo `stroke-dashoffset`:
> 0 KB, soportado en todos los navegadores principales desde Firefox 159. Perdemos el
> control fino del *scrub* en secciones pinneadas; si en la Fase 9 hace falta pinning,
> se reevalúa y se registra un ADR.

Las tres partes obligatorias: **cómo lo hacen**, **cómo lo haremos**, **qué perdemos**.

## Tabla final — formato obligatorio

| Efecto deseado | Dónde lo vimos | Cómo lo hacen | Cómo lo haremos | Costo KB | Fallback | Decisión |
|---|---|---|---|---|---|---|

Columna **Decisión**: `CSS puro` · `librería X (autorizada)` · `aplazado a v2` ·
`descartado`. Al cerrar la fase, las librerías marcadas como autorizadas se copian a
`stack.librerias_aprobadas` en `cliente.yml`. Esa es la única puerta de entrada.

## Presupuesto

Sumar la columna de KB y compararla con `presupuesto_rendimiento.js_inicial_kb` de
`cliente.yml`. Si la suma lo excede, la fase **no cierra**: hay que degradar efectos a
CSS, aplazarlos o cargarlos de forma diferida con una condición explícita (solo
escritorio, solo tras interacción). Decir "ya optimizaremos" aquí garantiza no
optimizar nunca.

## Seguridad y cortesía

- No tocar botones que puedan disparar `alert`/`confirm`: bloquean la extensión.
- No iniciar sesión ni rellenar formularios de sitios de terceros.
- Si un sitio falla 2-3 veces, detenerse y preguntar; no insistir.

Detalle completo de sondas, clases delatoras, medición de rendimiento y plantilla de
ficha: `references/checklist-teardown.md`.
