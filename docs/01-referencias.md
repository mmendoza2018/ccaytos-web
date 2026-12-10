# 01 · Benchmark técnico de referencias — Ccaytos AQP

> Fase 1. Aprueba: responsable técnico. DoD en `.claude/PIPELINE.md` §Fase 1.
> Guion: `.claude/skills/web-benchmark/references/checklist-teardown.md`.
> Sesión 1 · 2026-12-09 · analizados 2 de 6 sitios previstos.

## Resumen para quien no lea el resto

Las dos referencias principales del proyecto (Ori Scan y QADRI, ambas del estudio
KOJI) **no usan GSAP, ni Three.js propio, ni ninguna librería de animación**. Todo su
"flujo" se consigue con dos cosas:

1. **`position: sticky`** sobre secciones de 100vh apiladas → esto es CSS puro, 0 KB.
2. **Webflow IX2**, que escribe `opacity` y `translate3d(0, ±5vh, 0)` inline en cada
   frame → esto es exactamente lo que hacen las *scroll-driven animations* de CSS,
   que también son 0 KB.

El único coste real de Ori Scan es **Spline: 586 KB en 63 chunks**, casi el 93% de su
JavaScript, para el escáner 3D del hero.

**Conclusión:** podemos replicar el flujo completo de nuestras referencias con
**~4 KB de JavaScript** frente a los 100 KB de presupuesto. El 3D es la única
decisión cara, y es prescindible.

---

## Tabla de decisión

| # | Efecto deseado | Dónde lo vimos | Cómo lo hacen | Cómo lo haremos | KB | Fallback | Decisión |
|---|---|---|---|---|---|---|---|
| 1 | Apilado de secciones 100vh que se cubren al hacer scroll (**el "flujo" de Ori**) | Ori (10 pantallas), QADRI (18 secciones) | `position: sticky; top: 0` dentro de contenedores altos. **Sin JS**: la opacidad es 1 y no hay estilo inline | Idéntico: `position: sticky` | **0** | Secciones apiladas normales | **CSS puro** |
| 2 | Revelado de cada bloque: fade + desplazamiento de 5vh, ligado al scroll | Ori, QADRI (85 y 149 elementos) | Webflow IX2 escribe `opacity: 0.0021; transform: translate3d(0,-4.98vh,0)` inline en cada frame | `animation-timeline: view()` + `animation-range: entry 15% cover 40%` | **0** | `@supports not` → contenido visible | **CSS puro** |
| 3 | Reveal de imagen a través de una forma que se abre | QADRI (`/how-its-made`) | Contenedor con forma SVG escalado por IX2 | `clip-path: polygon()` animado con `view()` | **0** | Imagen completa sin recorte | **CSS puro** |
| 4 | Frase manifiesto gigante con degradado | Ori: *"Half the Cost. Double the Value."* | Texto HTML real + degradado CSS; sin animación de entrada | `background-clip: text` + `clamp()` | **0** | Texto en color sólido | **CSS puro** |
| 5 | Hilo SVG que se dibuja con el scroll | **Ninguna de las dos lo hace** (0 paths con `stroke-dasharray`) | — | `pathLength="1"` + `stroke-dashoffset` animado con `view()` | **0** | Línea completa dibujada | **CSS puro** |
| 6 | Scroll horizontal de los proyectos de un eje | **No encontrado en Ori** (sin contenedor `overflow-x`, Swiper cargado pero sin instancias) | — | `overflow-x: auto` + `scroll-snap-type: inline mandatory` nativo | **0** | Lista vertical | **CSS puro** |
| 7 | Transición entre páginas que mantiene el hilo | **Ninguna de las dos lo usa** | Navegación normal | `@view-transition { navigation: auto }` + `view-transition-name` | **0** | Navegación normal (Firefox) | **CSS puro** |
| 8 | Preloader | Ori: `div.preloader` controlado por IX2 | JS de Webflow | CSS + ~0,4 KB de JS con límite de 1,2 s y `sessionStorage` | **0,4** | Sin preloader | **JS vanilla** |
| 9 | Contadores de impacto | No medido en estas referencias | — | `IntersectionObserver`, valor final ya en el HTML | **0,6** | El número final, estático | **JS vanilla** |
| 10 | Formularios | — | — | `fetch` + validación + estados | **0,8** | `<form>` nativo con `action` | **JS vanilla** |
| 11 | Scroll suave con inercia | Ori (Lenis 1.0.34) y QADRI (Lenis 1.0.39) | Librería Lenis desde unpkg | `scroll-behavior: smooth` nativo | **0** | — | **Descartado** (ver nota) |
| 12 | Hero 3D (ovillo de lana) | Ori: escáner 3D | **Spline: 586 KB en 63 chunks** + 2 escenas desde `prod.spline.design`. Canvas con `data-engine="three.js r185 webgpu"` | Póster estático o vídeo corto en bucle; el hilo en SVG anima el hero | **0** | — | **Aplazado a v2** |
| 13 | Vídeo en bucle como textura de fondo | QADRI: 8 `<video autoplay loop>` transcodificados | MP4 transcodificados con póster JPG | Solo si hay material; `poster` obligatorio, `preload="none"` | por medir | Póster estático | **Condicional** |
| 14 | Galería tipo "Unwoven" | Pendiente (sitio no analizado) | — | — | — | — | **Pendiente sesión 2** |

### Presupuesto

| | KB |
|---|---|
| Suma de lo autorizado (ítems 8, 9, 10) | **~1,8 KB** |
| Presupuesto (`cliente.yml` → `js_inicial_kb`) | **100 KB** |
| Margen | **98 KB** |

**Cabe de sobra.** El margen permite reconsiderar el 3D en la Fase 9 si el cliente lo
pide, pero con carga diferida y póster estático como LCP (ver
`.claude/skills/web-motion/references/presupuesto.md`).

### Librerías autorizadas

| Librería | Versión | KB | Para qué efecto | ADR |
|---|---|---|---|---|
| *(ninguna)* | — | 0 | — | — |

**El proyecto arranca sin una sola dependencia de JavaScript en el cliente.** Esto no
es austeridad: es lo que midió esta fase. Las referencias que nos gustan no necesitan
librerías para los efectos que queremos; solo las necesitan para el 3D, que es el
único efecto que hemos aplazado.

`stack.librerias_aprobadas` en `cliente.yml` queda vacío.

### Notas sobre descartes

**Lenis (ítem 11).** Ambas referencias lo usan, y es barato (~3 KB publicados). Lo
descarto igualmente para la v1 por tres motivos: rompe `scroll-snap` nativo, que es la
técnica elegida para el scroll horizontal del ítem 6; interfiere con la navegación por
teclado; y durante este análisis impidió que `window.scrollTo()` disparara las
animaciones, dejando los titulares de Ori en `opacity: 0` — un síntoma de lo
frágil que es acoplar el contenido al scroll secuestrado. Si en la Fase 6 el cliente
insiste en la inercia, se reevalúa con un ADR.

**Spline (ítem 12).** 586 KB es **5,8 veces el presupuesto completo de JS** del
proyecto. Para una ONG cuyo público llega por móvil de gama media en Arequipa, es
inasumible como coste de entrada. Queda aplazado, no descartado: si aparece el
material y el cliente lo prioriza, entra en v2 con carga condicionada a escritorio.

---

## Ficha 1 — Ori Scan 2.0 (KOJI)

`https://ori-koji-global.webflow.io/` · referencia principal de flujo y estilo

| | |
|---|---|
| Hecho con | **Webflow** (`w-mod-js w-mod-ix`, 85 elementos `data-w-id`, IX2 activo) |
| Librerías de animación | **Ninguna.** No hay GSAP, ScrollTrigger, Three.js propio, Lottie ni Motion |
| Otras librerías | jQuery 3.5.1, Lenis 1.0.34 (unpkg), Swiper 11 (cargado, **sin instancias en esta página**), `slider.js` propio desde Vercel |
| 3D | **Spline.** `@splinetool/runtime` desde jsDelivr: **586 KB en 63 chunks** (`runtime-chunk-*.js` 144,6 + 106,2 + 60,1 + 58,4 + 37,4 …) + 2 escenas `.splinecode` desde `prod.spline.design`. El canvas declara `data-engine="three.js r185 webgpu"` |
| Scroll | Lenis (`html.lenis.lenis-smooth`) |
| Transición entre páginas | No |
| Peso total (caché fría) | **629 KB** · 83 peticiones |
| JS | **628 KB** — de los cuales 586 KB son Spline (**93%**) |
| Altura de la página | 36 858 px |
| CLS | **0** (reserva bien el espacio) |
| FCP / DCL / load | 472 ms / 853 ms / 1 035 ms (caché templada, pestaña visible) |
| Animaciones CSS | **0 keyframes, 0 `animation-timeline`, 0 `document.getAnimations()`** |
| respeta reduced-motion | **No** — 0 reglas `prefers-reduced-motion` en todo el sitio |
| SEO | `lang=""` **vacío**, **0 JSON-LD**, un solo `<h1>` ("Ori Scan 2.0"), meta description presente |

### Arquitectura del flujo

13 contenedores `position: sticky`, de los cuales **10 son pantallas completas**
(`main__sticky-screen-1` … `-10`), más `program__sticky` y `case__sticky`. El canvas
de Spline vive en `.main__spline` dentro de `.main__sticky`, detrás de todas ellas.

Cada pantalla se fija arriba mientras su contenedor alto pasa de largo, y la siguiente
la cubre. **Verificado: las pantallas en sí no tienen animación alguna** — opacidad 1,
sin estilo inline, en todas las posiciones de scroll que muestreé. El efecto es
estructura, no animación.

Lo que sí anima IX2 son los **hijos** de cada pantalla. Muestra real tomada a
`scrollY = 2000`:

```
.main__sticky-screen-1-heading
  will-change: opacity, transform;
  opacity: 0.00215;
  transform: translate3d(0px, -4.98925vh, 0px) scale3d(1,1,1) …
```

Es decir: fade + 5vh de desplazamiento, con el progreso ligado al scroll. Exactamente
lo que hace `animation-timeline: view()` sin un byte de JavaScript.

### Efectos de interés

1. **El apilado sticky** — la firma del sitio, y es gratis. Es el hallazgo más valioso
   de esta sesión.
2. **Hero con tipografía gigante en degradado** sobre fondo oscuro, con el producto 3D
   detrás. El degradado es CSS; el texto es HTML real.
3. **Manifiesto a dos líneas** ("Half the Cost. Double the Value.") ocupando la
   pantalla completa — el equivalente directo de nuestro "Un hilo es frágil. Muchos
   hilos son fuerza."
4. **Tarjetas numeradas 01/02/03** presentes en tres grupos distintos.

### Lo que no nos llevamos

- **Spline.** Ver nota de descarte.
- **Su SEO.** `lang` vacío y cero datos estructurados. Para una web comercial con
  tráfico de pago da igual; para una ONG que necesita aparecer en "voluntariado
  Arequipa", sería fatal. Aquí no copiamos: superamos.
- **Su accesibilidad.** Cero reglas de `prefers-reduced-motion` en un sitio que es
  todo movimiento.

---

## Ficha 2 — QADRI (KOJI)

`https://qadri-koji-global.webflow.io/how-its-made` · el hilo que une capítulos

Marca de cachemira del Himalaya. Temáticamente es la referencia más cercana a Ccaytos:
fibra, lana, oficio artesanal, paleta de tierras.

| | |
|---|---|
| Hecho con | **Webflow** + IX2 (149 elementos `data-w-id`) |
| Librerías de animación | **Ninguna** |
| Otras librerías | jQuery 3.5.1, Lenis 1.0.39 |
| 3D / WebGL | **Ninguno.** 0 elementos `<canvas>` |
| Scroll | Lenis |
| Altura de la página | **66 729 px** (la narrativa larga) |
| Estructura | **18 contenedores sticky** de 917 px (`land-s1__sticky` … `land-s17__100vh`) |
| Medios | **8 `<video autoplay loop>`** MP4 transcodificados, cada uno con póster JPG |
| SVG | 85 SVG, 88 paths — **ninguno con `stroke-dasharray`** |
| Animaciones CSS | **0 `animation-timeline`**, 0 keyframes |
| SEO | `lang="en"`, **0 JSON-LD**, **sin `<h1>`** (la página empieza en `<h2>`) |
| Peso | **No determinado** — ver limitaciones |

### Corrección a la ficha pública de Webflow

El escaparate de Webflow describe este sitio como **"GSAP + WebGL + JS propio"**. La
medición lo desmiente: en esta página no hay GSAP, ni WebGL, ni canvas, ni script
propio más allá de los inline de Webflow. Los únicos externos son jQuery, los tres
chunks de Webflow y Lenis.

Es justamente la razón de ser de esta fase: elegir el stack por la ficha de un
escaparate habría metido GSAP y Three.js en el proyecto sin necesitarlos.

### Efectos de interés

1. **Reveal poligonal:** la imagen se descubre a través de una forma que se abre con
   el scroll, con texto gigante encima. Replicable con `clip-path: polygon()` animado
   por `view()`.
2. **Vídeo en bucle como textura:** así consiguen la sensación de materia y
   movimiento (hilos, telar, manos) sin una sola línea de WebGL. Es la alternativa
   barata al 3D, y encaja con nuestro concepto del tejido — **si hay material grabado**.
3. **Narrativa por capítulos sticky:** 18 secciones encadenadas, misma técnica que Ori.
4. **Sin `<h1>`** — error que no copiamos.

---

## Lo que no pudimos verificar

| Qué | Por qué | Cómo resolverlo |
|---|---|---|
| **Peso real de QADRI** y de los recursos de Webflow en Ori | `cdn.prod.website-files.com` no envía la cabecera `Timing-Allow-Origin`: la Resource Timing API devuelve 0 en `transferSize` y `encodedBodySize`. Los chunks de Spline sí se midieron porque jsDelivr sí la envía | DevTools con la pestaña Network abierta, o WebPageTest |
| **Comportamiento en móvil** de ambos sitios (¿apagan Spline y los vídeos?) | Dos intentos fallidos: el `resize_window` no cambió el viewport interno (siguió en 1920×917) y el CSS de terceros no es legible por CORS | Abrir DevTools en modo dispositivo manualmente, o WebPageTest con perfil móvil |
| **LCP** | La API no devolvió entrada de `largest-contentful-paint` en estas ejecuciones | Lighthouse |
| El peso de los 8 vídeos de QADRI | Mismo problema de CORS | DevTools |

La primera medición de Ori arrojó un **FCP de 17 872 ms**. No es real: la pestaña se
cargó en segundo plano y Chrome difiere el primer pintado. Al recargar con la pestaña
visible bajó a 472 ms. **La cifra válida es la segunda**; dejo constancia porque es un
error fácil de cometer midiendo con automatización.

## Pendiente — sesión 2

| Sitio | Por qué interesa |
|---|---|
| `species-in-pieces.com` | Piezas que se juntan para formar una figura → nuestro "cientos de hilos forman el número de voluntarios" |
| Unwoven (Codrops, Three.js) | Imágenes que se tejen y deshilachan → galería. **Es el candidato a justificar WebGL**: hay que medir su coste antes de decidir |
| Age of Union · Farm Africa · Obama Foundation · SolarAid | Referencias de tono y de estructura para ONG; interesa más su manejo de donaciones y transparencia que sus efectos |

El ítem 14 de la tabla de decisión queda abierto hasta entonces. Los ítems 1-13 ya
tienen decisión y no dependen de esa sesión.
