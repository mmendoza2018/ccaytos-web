---
name: web-motion
description: Especificación e implementación de motion en sitios estáticos con CSS primero — scroll-driven animations, view transitions entre documentos, dibujo de SVG por scroll, scroll horizontal, preloaders, contadores, y cuándo sí justifica una librería (GSAP, Lenis, Spline, Three.js). Úsalo en la Fase 6 para escribir la especificación de motion y en la Fase 9 para implementarla, o cada vez que haya que animar algo, elegir entre CSS y JS, o garantizar fallbacks y prefers-reduced-motion.
---

# Motion

Cubre la Fase 6 (especificación) y la Fase 9 (implementación).

## Orden de preferencia, sin excepciones tácitas

1. **CSS puro** — `animation-timeline: scroll()` / `view()`, `transition`,
   `@keyframes`, `@view-transition`, `scroll-snap`.
2. **JS vanilla** — `IntersectionObserver` para revelados y contadores, Web Animations
   API para secuencias simples.
3. **Librería** — solo si el efecto es imposible o inmantenible en los niveles
   anteriores, está autorizada en `cliente.yml` y su costo cabe en el presupuesto.

Saltar al nivel 3 sin haber escrito el intento del nivel 1 es la forma más común de
que un sitio estático acabe con 200 KB de JS.

## Especificación — formato obligatorio de `docs/06-motion.md`

| # | Efecto | Sección / ruta | Disparador | Duración | Easing | Técnica | KB | Estado inicial sin JS | Con reduced-motion |
|---|---|---|---|---|---|---|---|---|---|

Las dos últimas columnas no son opcionales:

- **Estado inicial sin JS**: si el JS no carga o falla, ¿el contenido se ve? Un
  `opacity: 0` esperando a un observador que nunca llega es contenido invisible. La
  solución correcta es que el estado oculto lo aplique una clase que el JS **añade**,
  o que el revelado sea CSS puro con `animation-timeline`.
- **Con reduced-motion**: qué hace el efecto cuando el usuario pide menos movimiento.
  "Nada" es una respuesta válida y suele ser la correcta; lo que no es válido es no
  haberlo decidido.

## Las cuatro reglas duras

1. **Ningún efecto bloquea el LCP.** El preloader es el sospechoso habitual: si tapa
   el contenido hasta que termina, el LCP es el preloader. Límite duro y salida por
   tiempo.
2. **El contenido es legible sin animación.** Verificable apagando el JS y activando
   reduced-motion.
3. **Nada que anime `width`, `height`, `top`, `left` o `margin`.** Solo `transform`,
   `opacity`, `filter`, `clip-path`. Lo demás provoca reflow y mata el INP.
4. **Reservar el espacio.** Toda imagen y todo elemento que aparece lleva dimensiones
   o `aspect-ratio`. El CLS casi siempre nace de un efecto de entrada.

## Recetas

Las implementaciones completas y comentadas están en `references/`:

| Necesidad | Archivo |
|---|---|
| Revelado por scroll, barras de progreso, parallax, scroll horizontal, sticky | `references/scroll-driven.md` |
| Transiciones entre páginas, elemento persistente entre rutas | `references/view-transitions.md` |
| Dibujo de líneas/SVG con el scroll, preloader, contadores | `references/svg-y-secuencias.md` |
| Cuándo una librería sí, y cómo cargarla sin pagar su peso siempre | `references/presupuesto.md` |

## Cuándo una librería sí está justificada

| Caso | Librería | Nota |
|---|---|---|
| Secuencia con *pinning* y *scrub* fino de varios elementos coordinados | GSAP + ScrollTrigger | Lo más difícil de replicar en CSS; justificarlo con el frame concreto |
| El cliente exige inercia de scroll tipo "pesado" | Lenis | ~3 KB; rompe `scroll-snap` nativo y la navegación por teclado si se configura mal |
| 3D interactivo sin presupuesto para escribir WebGL | Spline | Carga diferida obligatoria + póster estático de respaldo |
| Efecto de partículas o deformación de imagen | Three.js / OGL | Solo escritorio, solo tras interacción, con alternativa estática |

En los cuatro casos: registrar ADR, añadir a `stack.librerias_aprobadas`, y cargar de
forma diferida con una condición explícita (`matchMedia`, `requestIdleCallback`, o tras
interacción del usuario). Ver `references/presupuesto.md`.

## Verificación antes de cerrar la Fase 9

- [ ] Con `prefers-reduced-motion: reduce` activado en el sistema operativo
- [ ] Con JavaScript deshabilitado
- [ ] Con red lenta simulada (3G) — ¿el preloader sale por tiempo?
- [ ] Con teclado solamente — el foco no se pierde dentro de un contenedor animado
- [ ] En móvil real de gama media, no solo en el emulador
- [ ] KB de JS reales medidos contra `presupuesto_rendimiento.js_inicial_kb`
