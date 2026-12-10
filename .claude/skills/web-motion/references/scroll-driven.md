# Scroll-driven animations en CSS puro

Soporte: `Baseline` en los navegadores principales desde Firefox 159 (oct. 2026).
Aun así, envolver siempre en `@supports` cuando el estado sin animación no sea el
estado legible.

## Patrón base

Dos tipos de línea de tiempo:

- `scroll()` — progreso del **scroll de un contenedor**. Para barras de progreso y
  efectos ligados a toda la página.
- `view()` — progreso del **elemento atravesando el viewport**. Para revelados.
  Es el que se usa el 90% de las veces.

```css
@keyframes aparecer {
  from { opacity: 0; transform: translateY(2rem); }
  to   { opacity: 1; transform: none; }
}

.revelar {
  animation: aparecer linear both;
  animation-timeline: view();
  /* empieza cuando el elemento entra 15% y acaba cuando ha subido 40% */
  animation-range: entry 15% cover 40%;
}

/* El contenido es visible sin soporte y sin JS: la animación solo lo mejora */
@supports not (animation-timeline: view()) {
  .revelar { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .revelar { animation: none; opacity: 1; transform: none; }
}
```

Clave: el estado "visible" es el **estado por defecto** y la animación con `both`
aplica el `from` solo mientras la línea de tiempo está activa. Nunca poner
`opacity: 0` como estado base del elemento.

Valores útiles de `animation-range`: `cover` (todo el cruce), `entry` (entrando),
`exit` (saliendo), `contain` (mientras está completamente dentro).

## Barra de progreso de lectura

```css
@keyframes crecer { from { scale: 0 1; } to { scale: 1 1; } }

.progreso {
  position: fixed; inset-block-start: 0; inset-inline: 0;
  height: 3px; background: var(--color-accion-fondo);
  transform-origin: left center;
  animation: crecer linear both;
  animation-timeline: scroll(root block);
}
```

## Parallax ligero

```css
@keyframes deriva { to { translate: 0 -12%; } }

.fondo-parallax {
  animation: deriva linear both;
  animation-timeline: view();
  animation-range: cover;
  will-change: translate;
}
```

`will-change` solo en elementos que de verdad se animan durante el scroll, y nunca en
más de 3-4 elementos simultáneos: cada uno cuesta memoria de GPU.

## Scroll horizontal de una sección

El enfoque robusto sin librería: un contenedor con scroll horizontal nativo y snap. Se
opera con dedo, con rueda (shift+rueda) y con teclado, y no secuestra el scroll de la
página.

```css
.carril {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: min(80vw, 28rem);
  gap: var(--space-4);
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  scroll-snap-type: inline mandatory;
  scroll-padding-inline: var(--gutter);
  /* ocultar la barra sin perder la funcionalidad */
  scrollbar-width: thin;
}
.carril > * { scroll-snap-align: start; }
```

Accesibilidad obligatoria: el carril necesita `tabindex="0"` y
`role="region"` + `aria-label` para ser alcanzable y anunciable, y debe tener controles
visibles (flechas) además del gesto.

**El scroll horizontal "pinneado"** (la página se queda quieta mientras una sección
avanza lateralmente) sí requiere `position: sticky` + una animación por scroll:

```css
.pin { height: 300vh; }                 /* altura = recorrido disponible */
.pin__visor { position: sticky; top: 0; height: 100vh; overflow: hidden; }
@keyframes correr { to { translate: calc(-100% + 100vw) 0; } }
.pin__carril {
  display: flex;
  animation: correr linear both;
  animation-timeline: scroll(nearest block);
  /* alternativa: view() sobre .pin */
}
```

Riesgos del pinneado, a declarar en la especificación: en móvil suele ser mejor
degradarlo a scroll vertical normal (`@media (width < 48rem) { .pin { height: auto } }`),
y atrapa el foco del teclado si los hijos son interactivos.

## Sticky sin JS

```css
.sticky-cabecera {
  position: sticky;
  top: 0;
  /* detectar si está pegado, sin JS: Chrome/Safari recientes */
  /* @container scroll-state(stuck: top) — comprobar soporte antes de usar */
}
```

Si hace falta el estado "pegado" con soporte amplio, un `IntersectionObserver` sobre
un centinela de 1px es más barato que cualquier librería.

## Errores que se repiten

| Error | Consecuencia |
|---|---|
| `opacity: 0` como estado base | Contenido invisible si falla el soporte o el JS |
| `animation-timeline` sin `linear` | El easing se aplica dos veces; movimiento raro |
| Olvidar `both` | El elemento salta al final del rango |
| Animar dentro de un contenedor con `overflow: hidden` sin altura | El rango no se calcula |
| `view()` en un elemento `position: fixed` | No tiene cruce de viewport; no dispara |
| 20 elementos con `will-change` | Consumo de memoria y jank en móvil |
