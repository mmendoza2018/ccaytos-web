# Auditoría de rendimiento

## Objetivos

Los de `presupuesto_rendimiento` en `cliente.yml`. Por defecto:

| Métrica | Objetivo | Se mide en |
|---|---|---|
| LCP | < 2,5 s | Móvil, 4G simulada |
| CLS | < 0,1 | Móvil y escritorio |
| INP | < 200 ms | Interacción real, no simulada |
| JS inicial | < 100 KB comprimido | Ruta principal |
| Peso total de la home | < 1,5 MB | Primera visita, caché vacía |

## Procedimiento

Sobre el sitio **desplegado**:

```bash
npx lighthouse https://<dominio>/ \
  --preset=perf --form-factor=mobile --throttling-method=simulate \
  --output=html --output-path=./docs/media/lh-home-movil.html
```

Repetir por cada ruta importante y en `--form-factor=desktop`. Guardar los informes:
el histórico sirve para detectar regresiones cuando alguien añada un efecto.

Lighthouse CI en el workflow de PR, con presupuesto declarado, evita que el
rendimiento se degrade sin que nadie lo note:

```json
// lighthouserc.json
{
  "ci": {
    "collect": { "url": ["http://localhost:4321/"], "numberOfRuns": 3 },
    "assert": {
      "assertions": {
        "largest-contentful-paint": ["error", { "maxNumericValue": 2500 }],
        "cumulative-layout-shift": ["error", { "maxNumericValue": 0.1 }],
        "total-byte-weight": ["error", { "maxNumericValue": 1500000 }],
        "unused-javascript": ["warn", { "maxNumericValue": 20000 }]
      }
    }
  }
}
```

## Diagnóstico por métrica

### LCP alto

Identificar **qué elemento** es el LCP antes de optimizar:

```js
new PerformanceObserver(l => {
  const e = l.getEntries().at(-1);
  console.log('[LCP]', Math.round(e.startTime), 'ms', e.element, e.url);
}).observe({ type: 'largest-contentful-paint', buffered: true });
```

| El LCP es… | Arreglo |
|---|---|
| La imagen del hero | AVIF, `srcset` real, `fetchpriority="high"`, sin `loading="lazy"`, < 150 KB en móvil |
| Un bloque de texto | Precargar solo la fuente de ese texto; `font-display: swap` |
| El preloader | El preloader está tapando el contenido: límite de tiempo y que no bloquee |
| Un `<canvas>` 3D | El 3D debe cargar después; el LCP debe ser el póster estático |
| Nada visible | Hay un `opacity: 0` esperando JS. Ver `web-motion` §estado inicial |

### CLS alto

```js
new PerformanceObserver(l => {
  for (const e of l.getEntries()) {
    if (e.hadRecentInput) continue;
    console.log('[CLS]', e.value.toFixed(4), e.sources?.map(s => s.node));
  }
}).observe({ type: 'layout-shift', buffered: true });
```

Causas, por frecuencia: imágenes sin `width`/`height`; fuente que se intercambia y
cambia la métrica del texto; contadores cuyo número crece de ancho; contenido
insertado arriba (banner, aviso de cookies); animación de entrada que anima `height`
o `margin`.

Arreglos: `aspect-ratio` o dimensiones explícitas; `size-adjust` en `@font-face`;
`font-variant-numeric: tabular-nums` + ancho mínimo en los contadores; reservar el
espacio de cualquier cosa que aparezca.

### INP alto

Casi siempre es JS en el hilo principal durante la interacción. Buscar:
- listeners de `scroll` o `resize` sin limitar (usar `IntersectionObserver` o
  `requestAnimationFrame`)
- animación de propiedades que provocan reflow (`width`, `top`, `margin`)
- un bundle grande que se evalúa al cargar
- `will-change` en demasiados elementos

### JS por encima del presupuesto

```bash
npm run build
find dist -name '*.js' -exec sh -c 'printf "%s\t" "$1"; gzip -c "$1" | wc -c' _ {} \;
```

Si una librería aparece en el bundle inicial y no debería, revisar el patrón de carga
diferida de `web-motion/references/presupuesto.md`.

## Caché y cabeceras

En GitHub Pages las cabeceras no son configurables; el versionado de nombres de
archivo que hace el generador ya permite caché larga. Si el hosting sí lo permite:
activos con hash → `max-age=31536000, immutable`; HTML → `max-age=0, must-revalidate`.

## Registrar en docs/07-qa.md

| Ruta | Dispositivo | LCP | CLS | INP | JS KB | Peso KB | Lighthouse perf | Informe |
|---|---|---|---|---|---|---|---|---|

Y una fila por cada incumplimiento con su causa y la decisión: arreglado, aplazado
(con ADR) o aceptado (con justificación del cliente).
