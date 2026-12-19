# Estado del proyecto — Ccaytos AQP

> **Este archivo se lee al empezar cualquier sesión.** Dice en qué fase estamos, qué
> puertas están aprobadas y qué nos bloquea. Proceso completo: `.claude/PIPELINE.md`.

- **Fase actual:** 8 — Páginas · **20 rutas públicas, todas terminadas**
- **Desde:** 2026-12-11
- **Próxima acción:** desbloquear el **endpoint de formularios** (bloqueo F). El script
  y el instructivo ya están escritos: `scripts/apps-script/Codigo.gs` y
  `docs/COMO-CONECTAR-EL-FORMULARIO.md`. Solo falta que Miguel lo despliegue y pase la
  URL.
- **Objetivo vigente (2026-12-18): una primera versión presentable.** Criterio: que un
  visitante no lea en ningún sitio que algo «todavía no está». Se comprueba con
  `grep -riE "en preparación|contenido pendiente|próximamente|sin medir" dist` sobre el
  build. Hoy da cero en las 20 rutas públicas.
- **Dos formularios, no cinco** (2026-12-18). `contacto` —con la columna `motivo`— y
  `voluntariado`. `/aliados/` y la home mandan el motivo fijo en un campo oculto, y
  `/dona/` ya no tiene formulario: se coordina por correo.
- `/noticias/` **queda fuera de esta primera versión** por decisión de Miguel el
  2026-12-18: una sección de noticias sin noticias es peor que no tenerla. La ficha
  individual está guardada en `src/pages/_noticias/[slug].astro` —el guion bajo la saca
  del enrutado— y la colección sigue en pie.
- **Orden de fases nuevo** (ADR-0003): `0 → 1 → 2 → 3 → 4 → 7 → 5′ → 8 → 6+9 → 10`.
- Fases 0 y 1 cerradas en lo técnico; lo pendiente del cliente lo gestiona Miguel y no
  frena el diseño (ver más abajo).

## Puertas

| Fase | Nombre | Artefacto | Estado | Aprobó |
|---|---|---|---|---|
| 0 | Brief | `docs/00-brief.md` | 🔄 en curso | — |
| 1 | Benchmark | `docs/01-referencias.md` | 🔄 2/6 sitios · 13 de 14 efectos decididos | — |
| 2 | IA / SEO | `docs/02-ia-sitemap.md` | 🔄 borrador desde el plan | — |
| 3 | Contenido | `docs/03-contenido.md` | 🔄 faltantes identificados | — |
| 4 | Design system | `docs/04-design-system.md` + `tokens/tokens.json` | ✅ 2026-12-10 · 25/25 contraste | TEC (pendiente CLI) |
| 5′ | Maqueta en código | `/estilos/` + `docs/05-maqueta.md` | ✅ 2026-12-10 · pendiente de que el cliente la vea | TEC |
| 6+9 | Motion (spec + impl.) | `docs/06-motion.md` | 🔄 spec completa · 8 de 13 construidos (hilo trenzado, preloader `trazo` en todas las rutas por ADR-0004, barrido, cuy) | — |
| 7 | Base técnica | proyecto Astro + 17 rutas | ✅ 2026-12-10 · build limpio, 0 KB de JS | TEC |
| 8 | Páginas | sitio navegable | ✅ **2026-12-18** · 20 rutas públicas sin texto de «pendiente» · `/noticias/` aplazada | — |
| 10 | QA / lanzamiento | `docs/07-qa.md` | ⬜ | — |

Estados: ⬜ no empezada · 🔄 en curso · ⚠️ bloqueada · ✅ aprobada (con fecha)

## Bloqueos abiertos

Decisión de Miguel (TEC) el 2026-12-09: la gestión con el cliente (dominio, cuentas,
autorizaciones de fotos) la lleva él y **no bloquea el trabajo técnico**. Se reclasifican
como *gestión externa*: siguen siendo requisitos de las Fases 7-10, pero las Fases 4, 5
y 6 avanzan sin ellos.

| # | Pendiente | Necesario en fase | Dueño | Estado |
|---|---|---|---|---|
| 1 | Dominio, DNS y cuentas (GitHub, hosting) | 7, 10 | Miguel | 🔵 gestión externa |
| 2 | Fotos con autorización | 8 | Miguel | 🔵 gestión externa |
| 3 | ~~Redes y correo~~ | — | — | ✅ **resuelto 2026-12-18**: Instagram, Facebook y TikTok + `ccaytosaqp2022@gmail.com`. LinkedIn sale de la lista por decisión del cliente |
| 4 | ~~Logos de aliados~~ | — | — | ✅ **resuelto 2026-12-18**: 7 logos normalizados a 480×300 por `npm run logos`, en una sola franja deslizante |
| 3b | QR de Yape o Plin para `/dona/` · WhatsApp | 8 | Miguel | 🔵 opcional: `/dona/` ya funciona con el correo |

**Bloqueos técnicos reales (sí frenan la fase siguiente):**

| # | Bloqueo | Bloquea fase | Dueño | Estado |
|---|---|---|---|---|
| A | ~~Logo en vector~~ | — | — | ✅ **resuelto 2026-12-11**: trazado a SVG real desde el JPG (`public/marca.svg`, 4 KB) |
| B | ~~Plan de Figma~~ | — | — | ✅ **resuelto por ADR-0002**: no se usa Figma |
| C | **Cifras de impacto** — `/impacto/` publica los 3 indicadores con respaldo y resume los 5 que faltan en una línea. En cuanto haya cifra con fuente se escribe en `indicadores` del `.md` del proyecto y aparece sola | 8 | Miguel | 🔵 ya no bloquea nada |
| F | **Endpoint de formularios** (Apps Script → hoja) — **el único bloqueo duro de la primera versión.** Sin él los 5 formularios no recogen nada: en producción no se dibujan los campos, se ofrecen las tres redes (`src/data/formularios.js`). Al pegar la URL se encienden solos. Script y pasos entregados | 8, 10 | Miguel | ⚠️ **abierto · listo para desplegar** |
| G | ~~WhatsApp y correo institucional~~ | — | — | ✅ **resuelto 2026-12-18**: `ccaytosaqp2022@gmail.com` en el pie, en `/contacto/`, en `/dona/` y como respaldo de los dos formularios |
| D | **Fotos del eje educativo** — solo hay 2 en todo el archivo | 8 | Miguel | ⚠️ abierto |
| E | **Dominio** — Miguel lo tiene (2026-12-18); falta decirlo aquí. `astro.config.mjs` usa `https://ccaytos.org` como marcador: cambio de una línea ahí y otra en `site.json` | 10 | Miguel | ⚠️ pendiente de dato |
| H | **Repositorio y despliegue** — no hay remoto de git ni workflow. Va a **AWS Amplify** (decidido el 2026-12-18). Hasta que exista el repo no se puede publicar nada | 10 | Miguel | ⚠️ abierto |

Ninguno frena el scaffold ni la styleguide. Ambos frenan rutas concretas de la Fase 8.

## Decisiones registradas

| ADR | Decisión | Fecha |
|---|---|---|
| [0001](adr/0001-stack-mpa-astro-css-puro.md) | Sitio multipágina estático con Astro y CSS puro; se descarta SPA | 2026-12-09 |
| [0002](adr/0002-diseno-en-codigo.md) | Diseñar en código con styleguide viva; se descarta Figma | 2026-12-10 |
| [0003](adr/0003-reorden-fases.md) | Adelantar el scaffold antes de la maqueta; fusionar fases 6 y 9 | 2026-12-10 |

El repositorio pasó a estar bajo **git** el 2026-12-10, antes de generar el scaffold.

## Historial

### 2026-12-15 — Rediseño de la home y preloader elegido

**El cliente rechazó el diseño por «muy tradicional».** El diagnóstico no fue falta
de animaciones: eran doce secciones con la misma forma (título, párrafo, rejilla).
La home pasa a alternar tipos de sección —a sangre, declaración tipográfica a 9 rem,
cifras a 11 rem, pantallas apiladas con foto detrás, mosaico irregular— y las fotos
en uso suben de 4 a 9 de las 46.

**Mascota.** Se dibujó un cuy propio en SVG con la paleta de marca. Respira,
parpadea y mueve las orejas.

**Preloader: variante `trazo`**, elegida entre ocho comparadas en `/preloader/`. El
nombre dibujado a contorno que un ovillo entinta de oro, con el cuy asomando al
final. Sin librería de tecleo: 0 KB frente a los ~11 KB de typed.js. Detalle técnico
en `docs/06-motion.md`.

**Barrido de degradado** extendido a los titulares de sección de todo el sitio.

### 2026-12-09 — Método instalado
Pipeline de 10 fases con puertas, skills, comandos `/wf:*` y plantillas instalados en
`.claude/`. El documento de análisis original quedó en `docs/PLAN.md` como referencia
histórica.

### 2026-12-11 — `/privacidad/`, `/404` y el logo en vector
Tres cosas que no dependían de nadie.

**Aviso de privacidad**, obligatorio porque los tres formularios recogen datos
personales. Redactado a partir de lo que el sitio hace de verdad —qué campos tiene
cada formulario, que no hay cookies ni analítica, que los envíos van a una hoja de
Google— y no de una plantilla. Cita la Ley N.º 29733. **No lo ha revisado un
abogado**: debería verlo alguien con criterio legal antes de publicar, sobre todo el
plazo de conservación, que queda marcado como pendiente.

**Página 404** con el hilo roto en dos cabos y enlaces a las cinco rutas a las que la
gente iba a ir, no solo al inicio.

**Bug encontrado y corregido:** el layout pedía `/favicon.svg` y ese archivo **no
existía** — un 404 en las 25 páginas desde el scaffold.

**Logo en vector.** No hay potrace en el entorno, así que se trazó a mano
(`scripts/trazar-logo.py`): cuantización a los tres colores de marca, seguimiento de
contornos de Moore y simplificación Ramer–Douglas–Peucker. Resultado: `marca.svg` de
4 KB, visualmente indistinguible del PNG. Ya está en la cabecera —que hasta ahora era
solo texto— y se encoge con ella al bajar. Más `favicon.png` y `apple-touch-icon.png`
de respaldo. **Cierra el bloqueo A.**

### 2026-12-10 — La home: MVP completo
Las 5 rutas del MVP están maquetadas. La home sigue el flujo del §3.1 que calcamos de
Ori Scan: hero, significado del nombre, cuatro datos, los tres ejes, formas de
colaborar, impacto, noticias, aliados y formulario corto.

**Estrena el apilado sticky** (efecto 5), la firma de Ori: tres pantallas de 100vh en
`position: sticky` dentro de un contenedor de 2799 px, cada una con el color de su
eje y fondo opaco. Verificado en el navegador. En móvil y con `prefers-reduced-motion`
se desactiva: en pantallas cortas atrapa al usuario.

Esto es exactamente lo que no se podía añadir después — es markup, no decoración — y
es la razón de haber adelantado la Fase 6.

El hero lleva la foto del Corso **con el Misti al fondo**, encuadrada a propósito en
el cuadrante donde se ve el volcán: es el vínculo visual con el logo. Carga con
`fetchpriority="high"` y sin lazy, porque es el LCP.

Dos secciones (impacto y noticias) solo se renderizan en desarrollo, con su bloque de
pendiente: en producción no aparecen hasta que haya cifras y una primera noticia.

### 2026-12-10 — `/voluntariado/` y `/contacto/`: MVP cerrado salvo la home
Las dos con el contenido del documento guía: §3 (los espacios de participación que no
son proyectos) y §10 (las vías de contacto).

`/contacto/` tiene una particularidad: **la lista de vías de contacto se construye
sola desde `site.json`** y solo muestra las que existen. Hoy solo hay ámbito
geográfico, así que en su lugar aparece el bloque de pendiente —en desarrollo— con
exactamente lo que falta. En cuanto se rellene correo, WhatsApp y redes, la lista
aparece sin tocar código.

Los campos del formulario de voluntariado **son una propuesta mía**: el documento guía
especifica los de alianzas (§6.4) pero no estos. Marcado para confirmar con Ccaytos.

Los tres formularios siguen con el botón deshabilitado por el bloqueo F.

### 2026-12-10 — `/aliados/`: el CTA primario
Maquetada con el contenido del documento guía §6: las 6 modalidades de cooperación,
las 5 razones para aliarse y el formulario con los 8 campos exactos de §6.4.

El formulario está completo y es accesible —etiqueta visible por campo, errores junto
al campo con `aria-describedby`, estado con `aria-live`, honeypot fuera del foco pero
en el DOM— pero **el botón de envío está deshabilitado**: no hay endpoint. Es
deliberado. Un formulario que acepta envíos y los pierde es peor que no tenerlo, y
este es justo el formulario del que depende el objetivo nº 1 del sitio.

En desarrollo se ve un aviso explicando qué falta; en producción no aparece.

Dos bloqueos nuevos y serios: **F** (endpoint de Apps Script) y **G** (WhatsApp y
correo, que son la alternativa si el envío falla).

### 2026-12-10 — Fase 8: los ejes maquetados
`/ejes/` y sus tres hijas, más **7 fichas de proyecto** generadas desde el documento
guía §2: Tejiendo Sonrisas, Mochilas Solidarias, Campañas navideñas, Jornadas de
limpieza, ECORETO, Ccaytos Yachay y Ccaytos Joven. 25 páginas en total.

Estrena el **carril horizontal** (efecto 7): `overflow-x` + `scroll-snap` nativos, con
`role="region"`, `tabindex="0"` y flechas de 260 bytes. Sin el script el carril sigue
siendo usable con barra, dedo y teclado.

Las tres hijas salen de una sola ruta dinámica `/ejes/[eje].astro`, no de tres
archivos casi iguales.

Dos decisiones de honestidad con los datos: `desde` pasó a opcional en el esquema de
proyectos —el documento guía no da el año de cada uno y ponerlo sería inventarlo— y
las fotos solo se asignaron a los proyectos cuya imagen he mirado, porque el `alt` lo
tiene que escribir quien conoce la escena.

Bug corregido: `TituloLineas` concatenaba las líneas sin espacio y un lector de
pantalla leía «Ejesocial».

### 2026-12-10 — El hilo se trenza y el preloader entra
El cliente eligió, viendo las opciones en pantalla, que **el hilo se trence**: arranca
como uno solo y en cada tramo del scroll se suma otro, hasta cuatro entrelazados en el
pie. Los cuatro son la organización (oro) y sus tres ejes. Cero JavaScript.

**Preloader aprobado** pese a mi recomendación contraria: «será nuestro sello, no
importa sacrificar segundos». Planteé la objeción, el cliente la reafirmó, se
construyó con todas las mitigaciones: solo en la home, solo primera visita de la
sesión, tope duro de 1,2 s, nace oculto (sin JS no aparece) y no se muestra con
`prefers-reduced-motion`.

Medido en local: **LCP 80 ms y el elemento del LCP es el `<h1>`, no el preloader** —
el contenido de debajo ya está pintado cuando lo cubre. Pero LCP mide el pintado, no
lo que el usuario ve: la espera percibida sube entre 400 ms y 1,2 s. La medición que
vale es con Lighthouse y 4G sobre el sitio desplegado, en la Fase 10.

Coste real: la home pasa de 0 a **1,68 KB de JS inline**. El resto de rutas sigue en
cero, y no hay ni un archivo .js externo.

### 2026-12-10 — Fase 6: especificación de motion y el hilo construido
`docs/06-motion.md` completo: 16 efectos con disparador, técnica, KB, estado sin JS y
comportamiento bajo `prefers-reduced-motion`. Total **≈2 KB de JS** contra 100 de
presupuesto; 9 de los efectos son CSS puro a coste cero.

La fase se adelantó porque **tres efectos son estructura, no decoración** — apilado
sticky, el hilo y el scroll horizontal — y dos tocan el `BaseLayout`. Maquetar la home
sin saberlo habría obligado a rehacerla. `/nosotros/` no se vio afectada: es
`pagina-contenido` y su motion es aditivo.

Construidos ya los 4 efectos de 0 KB que no dependían de decisiones abiertas: el hilo
con su guía y su nudo viajero, la persistencia entre páginas por `view-transition-name`,
y los revelados en `/nosotros/`. Sigue en **0 archivos JS**.

Aplazados con motivo: el 3D de Spline (586 KB), la galería «Unwoven» (su referencia
sigue sin medir) y los contadores de hilos (dependen de cifras que no existen).

**Recomendación registrada: no poner preloader en la v1.** Ori lo necesita porque
carga 586 KB; nosotros enviamos 0. Queda especificado por si el cliente lo pide.

### 2026-12-10 — Llegó el documento guía: `/nosotros/` completa
Miguel aportó el PDF de la organización (11 páginas, en `docs/fuente/`). Resolvió de
golpe misión, visión, propósito, los 7 valores y los hitos de la historia.

`/nosotros/` pasa de 4 a **7 secciones completas en producción**, sin un solo hueco.
Los 7 valores son los de la guía §1.6; la línea de tiempo, los hitos de §1.2.

El documento desbloquea además, sin maquetar todavía: los 3 ejes con sus proyectos
(§2), las 6 modalidades de alianza y los campos del formulario (§6), las formas de
donar (§7) y los espacios de participación para voluntarios (§3).

**Lo que sigue faltando también falta en el documento**, que lo marca como
"información por completar": todos los indicadores de impacto, el detalle de ECORETO
y de Sin Límites Sin Etiquetas, la cuenta de donaciones, el correo y las redes, y los
cifras de impacto con respaldo. Tabla completa en `docs/03-contenido.md`.

Dos bugs corregidos al maquetar: `grid-template-columns: 1fr auto` dejaba la columna
de prosa en ~170px, y la **compresión de espacios al estilo JSX de Astro 7** se comía
el espacio entre etiquetas («ccaito ogaytu»); se fuerza con `{' '}`.

### 2026-12-10 — Fase 8 abierta: `/nosotros/` maquetada
Primera ruta con contenido. **~40% del contenido es real** (el significado de
*Ccaito/gaytu* en habla loncca, la fundación, los 3 ejes, los años transcurridos);
misión, visión, los 7 valores y los hitos de la historia siguen en el PDF del cliente.

Patrón nuevo: el componente `Pendiente.astro` muestra los huecos **solo en
desarrollo**, con dueño y fecha. En producción la sección entera —titular incluido—
no se renderiza: un `<h2>` suelto sobre una sección vacía hace que el sitio parezca
roto. En producción `/nosotros/` muestra 4 secciones completas, no 7 a medias.

`scripts/pendientes.mjs` creado y en verde. Admite dos formatos:
`PENDIENTE(persona, fecha)` para contenido de terceros y `PENDIENTE(fase-N)` para
maquetación nuestra — ponerle fecha inventada a lo segundo sería precisión falsa.

Dos fallos de imágenes corregidos: `formats` no es prop de `<Image>` (solo de
`<Picture>`), así que **no se estaba generando AVIF**; y el `<img>` de respaldo salía
al tamaño del original (1440px, 646 KB). Ahora: AVIF de **68 KB en móvil** y 181 KB en
escritorio. Total de imágenes de 1,5 MB a 800 KB.

Verificado: 1 `<h1>`, sin saltos de nivel, 5 landmarks etiquetados, 0 imágenes sin
alt, 0 enlaces vagos, sin scroll horizontal a 390px, y con **Tab real** el primer
enfocable es «Saltar al contenido» con su anillo visible.

### 2026-12-10 — Fases 7 y 5′: el sistema ya se ve en el navegador
Proyecto **Astro 7.5** en la raíz, 17 rutas en pie (16 estáticas + 2 dinámicas), cada
una con su `title`, `description`, canonical absoluto y JSON-LD de la Fase 2. El
componente `<Seo>` **rompe el build** si falta título o descripción.

`tokens.css` se genera desde `tokens.json` y el generador **falla** si un alias no
existe (probado). Fuentes auto-hospedadas, nada desde un CDN. 46 fotos normalizadas
(5 colisiones de nombre resueltas).

**El sitio envía 0 archivos JavaScript al navegador.** Cero valores literales de color
en los componentes.

Styleguide en `/estilos/`: la puerta de diseño que sustituye a Figma. Importa los
componentes reales y calcula los 25 ratios de contraste en tiempo de build.

Tres bugs que encontró construirla, detallados en `docs/05-maqueta.md`: el icono de
error visible en campos sin error (`[hidden]` perdía contra `display:flex`), la barra
de CTA tapando 15 px del final de cada página, y la **ausencia total de navegación en
móvil** — resuelta con `<details>` nativo, 0 KB.

Mejora del método: `.claude/skills/web-build/references/astro.md` documentaba la API
de colecciones anterior a Astro 5. Corregida y fechada contra Astro 7.5.

### 2026-12-10 — Fase 4 cerrada: design system
Paleta **extraída del logo**, no inventada: granate `#9E2024`, oro `#B48340`, marrón
`#623417`. Derivados resueltos buscando la luminosidad mínima que cumple AA.
`npm run contraste` → **25/25 pares, salida 0**.

Tres hallazgos que la verificación automática atrapó y una revisión manual no:
1. **El oro de marca no sirve para texto** (3,09:1). Restringido a superficies e
   iconos; para texto existe `oro-700 #7C641D`.
2. **El anillo de foco azul es invisible sobre un botón granate** (1,48:1). Añadido
   `foco-inverso` blanco para superficies de color. Habría llegado a producción como
   un sitio inoperable con teclado.
3. Los ejes educativo y ambiental **no pasaban sobre el fondo alterno**; oscurecidos
   a `#7C641D` y `#29754F`.

Decisión de ejes: 3 hues, el social toma el granate (ΔE 16 contra un cuarto rojo =
indistinguible). Se compensa con la regla de que ningún eje se comunica solo por color.

Inventario de las 49 fotos: eje educativo con **solo 2 fotos** (faltante 13), 5
colisiones de nombre al normalizar (faltante 14), 36 nombres con espacios o tildes,
14,3 MB sin optimizar.

### 2026-12-09 — Fase 1, sesión 1: Ori Scan y QADRI analizados
Las dos referencias principales (KOJI) **no usan GSAP ni WebGL propio**. Su "flujo" es
`position: sticky` (CSS puro, 0 KB) + Webflow IX2 escribiendo `opacity`/`translate3d`
inline — equivalente a `animation-timeline: view()`, también 0 KB. El único coste real
es Spline en Ori: **586 KB en 63 chunks**, el 93% de su JavaScript.

Decisión: 13 de 14 efectos resueltos con **~1,8 KB de JS** frente a 100 KB de
presupuesto. `stack.librerias_aprobadas` queda **vacío**. Spline aplazado a v2; Lenis
descartado (rompe `scroll-snap`, que es la técnica elegida para el scroll horizontal).

La ficha pública de Webflow atribuye "GSAP + WebGL" a QADRI: la medición lo desmiente.
Pendiente sesión 2: Species in Pieces, Unwoven (el único candidato a justificar WebGL)
y las 4 referencias de ONG.

Mejora incorporada al método: tres trampas de medición verificadas en campo (FCP
falso por pestaña en segundo plano, pesos opacos sin `Timing-Allow-Origin`, falsos
positivos de `animation-timeline` en `<source>`) documentadas en
`.claude/skills/web-benchmark/references/checklist-teardown.md` §4 bis.

### 2026-12-09 — Artefactos sembrados desde el plan
`00-brief.md`, `02-ia-sitemap.md` y `03-contenido.md` poblados con lo que ya estaba
resuelto en `docs/PLAN.md`. Registrado el ADR-0001 del stack. Las fases 1, 4, 5, 6 y
10 quedan con sus plantillas en blanco.
