# Dibujo de SVG por scroll, preloaders y contadores

## Línea que se dibuja con el scroll — CSS puro, 0 KB

El recurso visual más usado en narrativas con scroll. No necesita librería.

```html
<svg class="guia" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
  <path class="guia__trazo" d="M50,0 C20,150 80,300 50,450 C20,600 80,750 50,1000"
        fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
</svg>
```

```css
.guia__trazo {
  /* pathLength normaliza la longitud a 1: no hay que medir el path */
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
  animation: dibujar linear both;
  animation-timeline: view();
  animation-range: entry 0% exit 100%;
}

@keyframes dibujar {
  from { stroke-dashoffset: 1; }
  to   { stroke-dashoffset: 0; }
}

@supports not (animation-timeline: view()) {
  .guia__trazo { stroke-dashoffset: 0; }   /* línea completa, sin animación */
}
@media (prefers-reduced-motion: reduce) {
  .guia__trazo { animation: none; stroke-dashoffset: 0; }
}
```

Con el atributo `pathLength="1"` en el `<path>`, `stroke-dasharray: 1` equivale a la
longitud total sin calcular nada en JS. Es el truco que evita la librería.

Para que la línea cruce varias secciones, usar `scroll(root block)` en lugar de
`view()` y un SVG de posición fija o de altura igual al contenedor.

Nodos o "nudos" en hitos: elementos posicionados sobre el trazo con su propia
animación `view()` y `animation-range` ajustado a su sección.

## SVG decorativo vs. informativo

- Decorativo → `aria-hidden="true"` y sin `<title>`.
- Informativo (un gráfico, un mapa) → `role="img"` + `<title>` + `<desc>`, y el dato
  también en texto HTML cerca.

Nunca meter texto importante dentro del SVG como único lugar donde existe.

## Preloader que no mata el LCP

Reglas:
1. **Límite duro de tiempo** (1.2 s máximo) con salida garantizada.
2. Si el usuario ya visitó el sitio en esta sesión, **no mostrarlo**.
3. Respetar reduced-motion: no mostrarlo.
4. El contenido debajo debe estar ya renderizado, no esperando al preloader.

```js
// src/scripts/preloader.js — ~400 bytes
const pre = document.querySelector('[data-preloader]');
if (!pre) { /* nada */ }
else if (
  sessionStorage.getItem('visto') ||
  matchMedia('(prefers-reduced-motion: reduce)').matches
) {
  pre.remove();
} else {
  const salir = () => { pre.setAttribute('data-saliendo', ''); 
                        pre.addEventListener('transitionend', () => pre.remove(), { once: true }); };
  sessionStorage.setItem('visto', '1');
  const limite = setTimeout(salir, 1200);
  addEventListener('load', () => { clearTimeout(limite); setTimeout(salir, 150); }, { once: true });
}
```

```css
[data-preloader] { position: fixed; inset: 0; z-index: 100; transition: opacity 320ms; }
[data-preloader][data-saliendo] { opacity: 0; pointer-events: none; }
/* El preloader se pinta con CSS; nunca espera a una imagen o a un 3D */
```

Si el preloader espera a que cargue un recurso pesado (un modelo 3D, un vídeo), el
LCP es el preloader y el presupuesto se rompe. Espera a `load` con límite, nunca al
recurso.

## Contadores

```js
// Anima solo si el usuario lo permite; si no, muestra el valor final.
const io = new IntersectionObserver((entradas) => {
  for (const e of entradas) {
    if (!e.isIntersecting) continue;
    io.unobserve(e.target);
    const fin = Number(e.target.dataset.valor);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { e.target.textContent = fin; continue; }
    const dur = 900, t0 = performance.now();
    const paso = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      e.target.textContent = Math.round(fin * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }
}, { threshold: 0.4 });

document.querySelectorAll('[data-valor]').forEach(el => io.observe(el));
```

```html
<!-- El valor final está en el HTML: visible sin JS y leído por buscadores -->
<p class="dato"><span data-valor="120">120</span> voluntarios</p>
```

El valor en el HTML y el `data-valor` deben coincidir. Dejar `0` en el HTML convierte
el dato en invisible para quien no ejecuta JS, y es exactamente lo que no queremos de
una cifra de impacto.

Reservar el ancho del número con `font-variant-numeric: tabular-nums` y un
`min-inline-size`: si no, el layout salta en cada frame y el CLS se dispara.
