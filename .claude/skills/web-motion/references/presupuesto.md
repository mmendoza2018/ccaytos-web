# Presupuesto de rendimiento y carga de librerías

## Cómo se gasta el presupuesto

El límite de `presupuesto_rendimiento.js_inicial_kb` se refiere al JS **que descarga y
ejecuta la primera visita a la ruta más importante**, comprimido. No cuenta lo que se
carga después de una interacción explícita, siempre que la página sea plenamente
utilizable sin ello.

Esa distinción es la única forma de tener un 3D y cumplir el presupuesto a la vez.

## Patrón de carga diferida con condición

Nunca `import` estático de una librería pesada en el bundle de entrada.

```js
// Carga el 3D solo si: hay espacio, el usuario no pidió menos movimiento,
// la conexión no es mala, y el elemento está a punto de verse.
const host = document.querySelector('[data-3d]');

const apto =
  host &&
  matchMedia('(min-width: 64rem)').matches &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches &&
  !(navigator.connection?.saveData) &&
  !/2g/.test(navigator.connection?.effectiveType ?? '') &&
  (navigator.deviceMemory ?? 8) >= 4;

if (apto) {
  new IntersectionObserver(async (e, obs) => {
    if (!e[0].isIntersecting) return;
    obs.disconnect();
    const { Application } = await import('@splinetool/runtime');
    // … inicializar; al terminar, ocultar el póster
    host.dataset.listo = '';
  }, { rootMargin: '200px' }).observe(host);
}
```

```html
<!-- El póster es el LCP y existe siempre. El 3D lo reemplaza si llega. -->
<div data-3d class="hero__visual">
  <img src="/og/hero-poster.avif" width="1200" height="800" alt="" fetchpriority="high">
</div>
```

```css
[data-3d][data-listo] > img { opacity: 0; }
```

Checklist de cualquier carga diferida:
- [ ] Hay un estado estático equivalente que es el LCP
- [ ] La condición incluye reduced-motion y `saveData`
- [ ] El fallo de la carga no deja un hueco (el póster se queda)
- [ ] No se descarga en móvil si el efecto no aporta ahí

## Medir de verdad

```bash
npm run build
# tamaño comprimido real de lo que se sirve
find dist -name '*.js' -exec sh -c 'printf "%s\t" "$1"; gzip -c "$1" | wc -c' _ {} \;
```

Y en el navegador, sobre el sitio desplegado:

```js
Math.round(performance.getEntriesByType('resource')
  .filter(r => r.initiatorType === 'script')
  .reduce((a, r) => a + (r.transferSize || 0), 0) / 1024) + ' KB de JS'
```

La cifra que vale es la del sitio desplegado en móvil con red 4G simulada, no la del
`dist` local.

## Tabla de costos de referencia (comprimido, orden de magnitud)

| Librería | KB aprox. | Nota |
|---|---|---|
| Lenis | ~3 | Barato, pero interfiere con scroll-snap y teclado |
| GSAP core | ~25 | |
| GSAP + ScrollTrigger | ~45 | El plugin es la mitad del costo |
| Three.js (bundle mínimo) | ~150+ | Dependiendo de lo que se importe |
| OGL | ~25 | Alternativa ligera a Three.js |
| Spline runtime | ~300+ | Más el archivo de la escena, que suele pesar más |
| Lottie (web player) | ~60 | Más el JSON de la animación |

Verificar las cifras en el momento de instalar: cambian entre versiones. Lo que no
cambia es el orden de magnitud, y es suficiente para decidir en la Fase 1.

## Fuentes

Casi siempre pesan más que el JS y bloquean el texto.

- Auto-hospedar en `woff2`. No depender de un CDN de terceros.
- **Subset** al idioma del sitio (latin + los caracteres que de verdad se usan).
- Máximo 2 familias y 3-4 pesos en total. Cada peso es un archivo.
- `font-display: swap` y `<link rel="preload">` **solo** para la fuente del titular
  que es el LCP. Precargar todas las fuentes es contraproducente.
- Definir `size-adjust` y métricas de la fuente de respaldo para evitar el salto de
  texto (CLS).

```css
@font-face {
  font-family: 'Titulo';
  src: url('/fuentes/titulo-subset.woff2') format('woff2');
  font-weight: 700;
  font-display: swap;
  unicode-range: U+0000-00FF, U+0131, U+2000-206F;
}
```

## Imágenes

- AVIF con respaldo WebP; `width`/`height` siempre explícitos.
- `loading="lazy"` en todo menos en el LCP, que lleva `fetchpriority="high"` y **no**
  lleva lazy.
- `srcset` con 2-3 anchos reales, no 8.
- La imagen del hero no debe superar ~150 KB en móvil. Si lo hace, el LCP no se
  cumple por mucho que el JS esté bien.
