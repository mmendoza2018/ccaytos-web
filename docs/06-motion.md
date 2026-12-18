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

**Decisión del cliente (2026-12-10): el hilo se trenza.**

Arranca como **un hilo** arriba. En cada tramo del scroll **se suma otro** y empiezan
a entrelazarse; al llegar al pie hay **cuatro trenzados**. Es la tesis de la
organización contada por el recorrido de la página: *un hilo es frágil, muchos hilos
son fuerza*.

Los cuatro son la organización (oro) y sus tres ejes (granate, oro oscuro, verde),
cada uno entrando en su tramo con `animation-range` sobre el mismo
`scroll(root block)`. Todo en un SVG del `BaseLayout`.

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
| 10 | **Preloader: el nombre entintándose** | **todas las públicas** (ADR-0004) | primera visita de la sesión | **4 s fijos** | salida | CSS + JS con `sessionStorage` y salida por tiempo | **0,4** | **No se muestra** (se inyecta por JS) | No se muestra |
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

## El preloader: la variante elegida

Se construyeron ocho variantes y se compararon en el navegador en `/preloader/`.
La elegida el 2026-12-15 es **trazo entintado**: «Ccaytos» dibujado a contorno
vacío, un ovillo que rueda por encima entintando las letras de oro, y el cuy
asomando cuando el nombre ya está completo.

**Sin librería de tecleo.** El tecleo clásico de CSS anima el ancho con
`steps()`, que solo cae en el límite exacto de cada letra con tipografía
monoespaciada; Fraunces no lo es. La solución —cada letra con su propio cursor,
visible solo en su turno— acierta siempre y cuesta **0 KB**, frente a los ~11 KB
de typed.js. `stack.librerias_aprobadas` sigue vacío.

Tres fallos que solo aparecieron al verificarlo en el navegador y que conviene
recordar:

1. `container-type: inline-size` aplica **contención de tamaño**: el contenido
   deja de contribuir al ancho intrínseco. Puesto sobre una caja que se dimensiona
   por su contenido, la deja en 0 px. El contenedor de consulta tiene que ir en un
   hijo absoluto, no en la caja medida.
2. `stroke-dasharray` va en unidades del `viewBox`. Con
   `preserveAspectRatio="none"` esas unidades se estiran y el trazo sale a trozos.
   `pathLength="100"` normaliza la longitud; y el hueco debe ser mayor que el guion
   para que el patrón no se repita por delante.
3. Un elemento desplazado con `translate: 0 100%` **no está oculto** si nada lo
   recorta: queda justo debajo, a la vista.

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

- ~~Solo en `/`, nunca en rutas internas~~ → **corregido por ADR-0004 (2026-12-18)**:
  va en todas las rutas públicas. Limitarlo a `/` hacía que el preloader apareciera
  a mitad de sesión, en la cuarta página vista, a quien entraba por una ruta interna
  —y que no lo viera nunca quien no pasaba por la home. Se apaga en `/estilos/`,
  `/preloader/` y `/404`.
- Solo en la **primera visita de la sesión** (`sessionStorage`), sea cual sea la
  página de llegada
- **Límite duro de 1,2 s** con salida garantizada por temporizador, no por `load`
- El contenido debajo se renderiza desde el principio; el preloader solo lo cubre
- Se inyecta por JS: **sin JavaScript no aparece**, que es el comportamiento correcto
- No se muestra con `prefers-reduced-motion`

**Decisión del cliente (2026-12-10): va.** «Será nuestro sello, no importa sacrificar
segundos.» Planteé la objeción, el cliente la reafirmó: se construye, con todas las
mitigaciones de arriba.

**Medición en local** (servidor local, `load` en 136 ms — *no* representa móvil 4G):

| | |
|---|---|
| LCP | **80 ms** |
| Elemento del LCP | `<h1>` — **no el preloader** |
| JS inline añadido a la home | **1,68 KB** (antes: 0) |

El LCP no se rompe porque el contenido de debajo ya está pintado cuando el preloader
lo cubre. **Pero conviene saber que LCP mide el pintado, no lo que el usuario ve**:
la métrica puede salir bien mientras la espera percibida sube entre 400 ms y 1,2 s.
Eso es exactamente lo que se aceptó a cambio del sello.

La medición que vale es con el sitio desplegado y Lighthouse con 4G simulada: queda
en la verificación de la Fase 10.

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

## Species in Pieces — la técnica que faltaba medir

Analizado el 2026-12-10, cerrando el ítem que quedaba abierto de la Fase 1.

**34 `<div class="shard">`**, cada uno con `clip-path: polygon()` de tres puntos y
`transition: clip-path 1.24s cubic-bezier(.62,.02,.34,1) 0.5s` — con **duración y
retardo distintos en cada pieza**. Sin canvas, sin SVG, sin WebGL, sin GSAP. Solo
jQuery y Modernizr, que no intervienen en la animación.

El escalonado es lo que lo hace parecer orgánico, y es lo que copiamos.

Aplicado en la variante «piezas» del preloader: la silueta del Misti armándose desde
fragmentos dispersos, con los colores de los tres ejes **convergiendo al oro de la
marca**. Eso último no lo hacen ellos y aquí significa algo: muchos hilos distintos
que se vuelven uno.

## Micro-interacciones medidas en las referencias (2026-12-10)

Segunda pasada, buscando lo que la Fase 1 no catalogó:

| | Ori Scan | QADRI |
|---|---|---|
| Elementos con `transition` CSS | **171** | 57 |
| Texto partido en líneas o caracteres | **0** | 0 |
| Cursor personalizado | contenedor presente, **desactivado** | no |
| Revelado por forma | no | SVG 1905×3884 con `clipPath` |

**El hallazgo aprovechable:** bajo cada enlace del menú de Ori hay una línea de
1,3 px con `transition: width 0.3s`, que pasa de `0` a `38px` al pasar el cursor; la
ruta activa la lleva ya extendida. En nuestro sitio eso no es un subrayado: **es el
hilo**, que se teje al tocar el enlace.

Y un hueco que podemos ocupar: **ninguna de las dos anima el texto**. Los titulares
que suben línea por línea no existen en las referencias y no cuestan nada.

## Estado de implementación (2026-12-10)

Los cuatro efectos de 0 KB que no dependían de ninguna decisión pendiente ya están
construidos, porque aprobar «el hilo» desde una tabla es justo lo que el ADR-0002
decidió no hacer. Míralo en `http://localhost:4321/nosotros/`.

| # | Efecto | Estado |
|---|---|---|
| 1 | Hilo **trenzado**: 4 hilos escalonados | ✅ en el `BaseLayout`, las 17 rutas |
| 2 | Hilo persistente entre páginas | ✅ `view-transition-name: hilo`, sin duplicados |
| 3 | Nudo | ✅ viaja con el scroll, desvío horizontal 0 px |
| 4 | Revelado de bloques | ✅ aplicado a `/nosotros/`, 20 elementos |
| 9 | Barra de progreso | ✅ clase lista, sin aplicar aún |
| 5, 7, 8 | Apilado sticky, scroll horizontal, clip-path | ⬜ nacen con sus plantillas (Fase 8) |
| 10 | **Preloader: trazo entintado** | ✅ solo en la home · «Ccaytos» a contorno que el ovillo entinta de oro · el cuy asoma al final |
| 11-13 | Contadores, formularios, Escape | ⬜ ~1,5 KB restantes |

**0 archivos JavaScript externos.** La home lleva 1,68 KB inline por el preloader;
el resto de rutas, cero.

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
| Definición del hilo | ✅ 2026-12-10 · se trenza | CLI |
| **Preloader: sí o no** | ✅ 2026-12-10 · **sí** | CLI |
| Variante del preloader | ✅ 2026-12-15 · **trazo entintado** (el nombre a contorno que el ovillo entinta, y el cuy) | CLI |
| Dibujo de la mascota | ✅ 2026-12-17 · **propuesta B** del banco: cuerpo entero con volumen por degradados, sin contorno | CLI |
| Duración del preloader | ✅ 2026-12-17 · **4 s**: el cuy saluda y la pantalla se queda casi un segundo más | CLI |
| Aplazar 3D, galería Unwoven y contadores de hilos | ⬜ | CLI |
