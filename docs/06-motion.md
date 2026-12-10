# 06 · Especificación de motion — Ccaytos AQP

> Fase 6+9 (fusionadas por ADR-0003). Aprueban: técnico + cliente.
> Insumos: `docs/01-referencias.md` (qué técnica usa cada efecto y cuánto cuesta) y
> `docs/PLAN.md` §2.1 (las ideas por sección).
> Técnicas y recetas: skill `web-motion` y sus `references/`.

## Por qué esta fase va antes de seguir maquetando

Tres de estos efectos **no son decoración, son estructura**, y si se maquetan las
páginas sin saberlo hay que rehacerlas:

| Efecto | Qué obliga |
|---|---|
| Apilado sticky | Contenedores altos con pantallas de 100vh dentro. Es markup |
| El hilo que recorre y une secciones | Un contenedor que las abarque, en el layout compartido |
| Scroll horizontal de los ejes | Un carril con su propia estructura |

Y dos tocan el `BaseLayout`, compartido por las 17 rutas: el preloader y el
`view-transition-name` del hilo.

`/nosotros/` no se ve afectada: es `pagina-contenido` y su motion es puramente
aditivo (revelados). Se le aplica la pasada de la Fase 9 sin tocar su HTML.

---

## El hilo: qué es, exactamente

Es la decisión que sostiene todas las demás, así que va primero.

**El hilo es un único `<path>` SVG vertical, ligeramente ondulado, que vive en el
`BaseLayout` y recorre toda la página.** Se dibuja a medida que bajas, y hace un
**nudo** en los puntos de anclaje de cada plantilla.

- **Dónde:** en el canalón izquierdo en escritorio (fuera de la columna de texto);
  en móvil no se dibuja — no hay canalón y competiría con el contenido.
- **Cómo se dibuja:** `pathLength="1"` + `stroke-dashoffset` animado con
  `animation-timeline: scroll(root block)`. Cero JS.
- **Los nudos:** círculos posicionados sobre el trazo, con su propia animación
  `view()` anclada a la sección correspondiente. En `/nosotros/` los nudos de la
  línea de tiempo **ya existen** y son los del hilo: no se duplican.
- **Entre páginas:** lleva `view-transition-name: hilo`. Al navegar, el navegador
  interpola su geometría y el hilo no se corta. Ese es el efecto que hace que un
  sitio multipágina se sienta continuo, y es lo que justifica el MPA del ADR-0001.
- **Color:** `--color-adorno-oro`. Es el rol que existe justamente para esto
  (3,09:1 — vale como adorno, no como texto).

**Es decorativo:** `aria-hidden="true"`. Nunca lleva información que no esté en texto.

---

## Especificación

| # | Efecto | Sección / ruta | Disparador | Duración | Easing | Técnica | KB | Estado inicial sin JS | Con reduced-motion |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Hilo que se dibuja** | todas (BaseLayout), solo ≥60rem | scroll de la página | ligado al scroll | `linear` | `stroke-dashoffset` + `scroll(root block)` + `pathLength="1"` | **0** | Hilo completo, dibujado | Hilo completo, estático |
| 2 | **Hilo persistente entre páginas** | todas | navegación | 320ms | `--motion-easing-salida` | `view-transition-name: hilo` | **0** | Navegación normal | `navigation: none` |
| 3 | **Nudo en cada hito** | `/nosotros/` historia, home | el hito entra en viewport | 320ms | salida | `scale` + `opacity` con `view()` | **0** | Nudo visible | Nudo visible, sin escala |
| 4 | **Revelado de bloque** (fade + 5vh) | todas las plantillas | el bloque cruza el viewport | ligado | `linear` | `animation-timeline: view()`, `animation-range: entry 15% cover 40%` | **0** | **Contenido visible** (`@supports not`) | Sin animación |
| 5 | **Apilado sticky de secciones** | **solo `home`** | scroll | ligado | — | `position: sticky` + contenedores altos | **0** | Secciones apiladas normales | Igual (es estructura, no animación) |
| 6 | **Manifiesto gigante con degradado** | home | entrada en viewport | 700ms | salida | `background-clip: text` + revelado `view()` | **0** | Texto en color sólido | Texto estático |
| 7 | **Scroll horizontal de proyectos** | `/ejes/` y sus 3 hijas | gesto / rueda / teclado | — | — | `overflow-x: auto` + `scroll-snap-type: inline mandatory` nativo | **0** | Lista horizontal con scroll nativo | Igual; `scroll-behavior: auto` |
| 8 | **Reveal por `clip-path`** | home (bloque de ejes) | scroll | ligado | `linear` | `clip-path: polygon()` + `view()` | **0** | Imagen completa sin recortar | Imagen completa |
| 9 | **Barra de progreso de lectura** | `pagina-contenido`, `ficha` | scroll | ligado | `linear` | `scale` + `scroll(root block)` | **0** | Barra oculta | Barra fija al 100% o oculta |
| 10 | **Preloader «Tejiendo…»** | **solo `/`** | primera visita de la sesión | máx **1,2 s** | salida | CSS + JS con `sessionStorage` y salida por tiempo | **0,4** | **No se muestra** (se inyecta por JS) | No se muestra |
| 11 | **Contadores de impacto** | home, `/impacto/` | entra en viewport | 900ms | `easeOutCubic` | `IntersectionObserver` | **0,6** | **El número final, ya en el HTML** | El número final, sin contar |
| 12 | **Formularios** | `/aliados/`, `/voluntariado/`, `/contacto/` | envío | — | — | `fetch` + estados + `aria-live` | **0,8** | `<form>` nativo con `action` | Igual |
| 13 | **Cerrar menú móvil con Escape** | todas | tecla Escape | — | — | listener sobre `<details>` | **0,15** | El menú abre y cierra con el `<summary>` | Igual |
| 14 | Hero 3D (ovillo Spline) | home | — | — | — | — | **—** | — | — |
| 15 | Galería tipo «Unwoven» | `/galeria/` | — | — | — | — | **—** | — | — |
| 16 | Hilos que forman el número (Species in Pieces) | `/impacto/` | — | — | — | — | **—** | — | — |

### Presupuesto

| | KB |
|---|---|
| Efectos 1-9 (CSS puro) | **0** |
| Preloader | 0,4 |
| Contadores | 0,6 |
| Formularios | 0,8 |
| Escape del menú | 0,15 |
| **Total** | **≈ 2 KB** |
| Presupuesto (`cliente.yml`) | **100 KB** |
| Margen | **98 KB** |

---

## Los tres efectos aplazados, y por qué

**14 · Hero 3D (Spline).** Aplazado a v2 por la Fase 1: 586 KB en 63 chunks, **5,8×
el presupuesto completo de JS**, para un público que llega por móvil de gama media en
Arequipa. En su lugar, el hero lleva una foto real con el Misti al fondo —la misma
silueta del logo— y el hilo bajando por el canalón.

**15 · Galería «Unwoven».** El sitio de referencia (Codrops, Three.js) sigue sin
analizar: es el ítem 14 abierto de `docs/01-referencias.md` y **el único candidato que
podría justificar WebGL**. No se especifica hasta medirlo. Además `/galeria/` depende
de las autorizaciones de fotos, que están pendientes.

**16 · Hilos que forman el número.** Depende de cifras que hoy no existen con
respaldo (faltante nº 1). Sin el dato no hay efecto que mostrar.

---

## El preloader: la decisión discutible

Lo especifico, pero con una advertencia que conviene leer antes de aprobarlo.

**A favor:** está en el concepto («hilos sueltos que se enredan y forman el logo,
*Tejiendo…*») y es la primera impresión que engancha.

**En contra, y es serio:**

1. **Ori Scan necesita preloader porque carga 586 KB de Spline.** Nosotros enviamos
   **0 KB de JavaScript**. Un preloader aquí tapa una página que ya estaba lista.
2. **Riesgo de ser el LCP.** Si cubre el contenido hasta que termina, el LCP *es* el
   preloader y se rompe el presupuesto de 2,5 s.
3. **Fricción contra el objetivo nº 1.** Una empresa que llega buscando el formulario
   de alianzas se encuentra una pantalla de espera antes del contenido.

**Mitigaciones de la especificación**, que son condiciones para implementarlo:

- Solo en `/`, nunca en rutas internas
- Solo en la **primera visita de la sesión** (`sessionStorage`)
- **Límite duro de 1,2 s** con salida garantizada por temporizador, no por `load`
- El contenido debajo se renderiza desde el principio; el preloader solo lo cubre
- Se inyecta por JS: **sin JavaScript no aparece**, que es el comportamiento correcto
- No se muestra con `prefers-reduced-motion`

**Mi recomendación: no ponerlo en la v1.** Lanzar sin él, medir el LCP real, y
añadirlo después si el cliente lo echa de menos. Cuesta 0,4 KB ponerlo más tarde y no
obliga a rehacer nada. Pero queda especificado por si decides lo contrario.

---

## Qué implica para la maquetación (Fase 8)

Esto es lo que había que saber antes de seguir:

| Plantilla | Estructura que debe nacer con ella |
|---|---|
| `home` | **Contenedores altos con pantallas de 100vh** para el apilado sticky (efecto 5) y el bloque de ejes preparado para `clip-path` (efecto 8) |
| `indice-seccion` (`/ejes/*`) | **Carril con `overflow-x`** y `scroll-snap` para los proyectos (efecto 7) |
| `pagina-contenido`, `ficha` | Nada especial. Revelados y barra de progreso son aditivos |
| `formulario`, `listado`, `legal`, `404` | Nada especial |
| `BaseLayout` (todas) | **El SVG del hilo** con su `view-transition-name`, y el hueco del preloader si se aprueba |

`/nosotros/` ya está maquetada y **no necesita cambios estructurales**: solo recibirá
la pasada de revelados.

---

## Accesibilidad: las reglas que no se negocian

- **Ningún efecto bloquea el LCP.**
- **El contenido se lee sin animación y sin JS.** Los revelados son CSS con
  `@supports not (animation-timeline: view())` → contenido visible. Nunca un
  `opacity: 0` esperando a un observador.
- **Solo se animan** `transform`, `opacity`, `filter`, `clip-path`. Nada de `width`,
  `height`, `top`, `left` ni `margin`.
- **Todo lo que aparece reserva su espacio** (`aspect-ratio` o dimensiones).
- El carril horizontal es alcanzable con teclado (`tabindex="0"`,
  `role="region"` + `aria-label`) y lleva flechas visibles además del gesto.
- El hilo es `aria-hidden`; nunca comunica información que no esté en texto.
- `will-change` en 3-4 elementos como mucho.

Hoy `motion.css` ya apaga toda animación bajo `prefers-reduced-motion`, incluidas las
view transitions.

---

## Verificación para cerrar la Fase 9

- [ ] Con `prefers-reduced-motion: reduce` activado en el sistema operativo
- [ ] Con JavaScript deshabilitado — el contenido se lee entero
- [ ] Con red 3G simulada — si hay preloader, sale por tiempo
- [ ] Solo con teclado — el foco no se pierde en el carril ni en secciones sticky
- [ ] En móvil real de gama media
- [ ] En Firefox: las view transitions degradan a navegación normal sin saltos
- [ ] KB de JS reales medidos contra los 100 KB de `cliente.yml`
- [ ] LCP < 2,5 s en móvil 4G sobre el sitio desplegado

## Estado de implementación (2026-12-10)

Los cuatro efectos de 0 KB que no dependían de ninguna decisión pendiente ya están
construidos, porque aprobar «el hilo» desde una tabla es justo lo que el ADR-0002
decidió no hacer. Míralo en `http://localhost:4321/nosotros/`.

| # | Efecto | Estado |
|---|---|---|
| 1 | Hilo que se dibuja | ✅ en el `BaseLayout`, las 17 rutas |
| 2 | Hilo persistente entre páginas | ✅ `view-transition-name: hilo`, sin duplicados |
| 3 | Nudo | ✅ viaja con el scroll, desvío horizontal 0 px |
| 4 | Revelado de bloques | ✅ aplicado a `/nosotros/`, 20 elementos |
| 9 | Barra de progreso | ✅ clase lista, sin aplicar aún |
| 5, 7, 8 | Apilado sticky, scroll horizontal, clip-path | ⬜ nacen con sus plantillas (Fase 8) |
| 10-13 | Preloader, contadores, formularios, Escape | ⬜ los ~2 KB de JS |

**Sigue en 0 archivos JavaScript.**

Decisiones de diseño tomadas al construirlo, que no estaban en la tabla:

- **El hilo lleva una guía tenue de fondo** (opacidad 0,28) además del trazo que se
  dibuja. Sin ella, en la primera pantalla no hay nada dibujado y el «hilo conductor»
  simplemente no existe donde más importa.
- **La ondulación es leve** (±3 de 20 unidades, ~3 px). El nudo baja en vertical sobre
  el mismo timeline; con una curva pronunciada se despegaba visiblemente del trazo.
  Un hilo tendido, no una serpiente.
- **El nudo es granate**, no oro: es el único punto de color fuerte y marca dónde
  estás. El hilo es adorno; el nudo es posición.

## Aprobación

| Qué | Fecha | Quién |
|---|---|---|
| Especificación completa | ⬜ | TEC+CLI |
| Definición del hilo | ⬜ | TEC+CLI |
| **Preloader: sí o no** | ⬜ | CLI |
| Aplazar 3D, galería Unwoven y contadores de hilos | ⬜ | CLI |
