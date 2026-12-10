# 00 · Brief — Ccaytos AQP

> Fase 0. Aprueba: cliente. DoD en `.claude/PIPELINE.md` §Fase 0.
> Sembrado desde `docs/PLAN.md` el 2026-12-09. Los campos marcados **PENDIENTE** son
> los bloqueos de la Fase 0 (ver `docs/ESTADO.md`).

## 1. La organización

| | |
|---|---|
| Nombre | Ccaytos AQP |
| Qué hace | Voluntariado juvenil con tres ejes: social, educativo y ambiental |
| Desde cuándo | 2021-12-21 |
| Ámbito geográfico | Arequipa, Perú |
| Significado del nombre | *Ccaito / gaytu* = hilo o cordón de lana en el habla loncca arequipeña |
| Quién decide en este proyecto | **PENDIENTE** — hace falta un decisor único por escrito antes de la Fase 5, o el diseño no se aprueba nunca |

## 2. Objetivos

| # | Objetivo | Público | Métrica de éxito | Cómo se mide |
|---|---|---|---|---|
| 1 | **Conseguir alianzas** (prioridad del documento guía) | Empresas, municipalidades, ONG, colegios | **PENDIENTE** — nº de envíos del formulario de alianzas al mes | Hoja de cálculo de envíos |
| 2 | Captar voluntarios | Jóvenes de Arequipa | **PENDIENTE** — nº de postulaciones al mes | Formulario "Únete" |
| 3 | Donaciones | Personas y empresas | **PENDIENTE** — nº de contactos por donación | Clics en "Dona" + contactos por WhatsApp |
| 4 | Visibilidad e identidad | Comunidad, jóvenes | Visitas, tiempo en página | Analítica |
| 5 | Transparencia | Aliados y donantes | Descargas de informes | Analítica |

⚠️ **Los objetivos 1-3 no tienen número comprometido.** "Más alianzas" no es una
métrica. Al cerrar la Fase 0 hay que fijar la cifra con la que se juzgará el sitio a
los 90 días, aunque sea una estimación. Sin ella, la revisión a 30 días no puede
concluir nada.

## 3. CTA

- **Primario:** Aliémonos — formulario de alianzas
- **Secundario:** Únete como voluntario
- **Justificación de la jerarquía:** el documento guía de la organización pone las
  alianzas como prioridad; es el objetivo que sostiene los demás (sin aliados no hay
  recursos para proyectos ni para captar voluntarios).
- **Regla UX nº 1:** el efecto "wow" engancha, pero **una empresa tiene que llegar al
  formulario de alianzas en un clic desde cualquier página**. Dos botones persistentes
  en todas las rutas: "Únete como voluntario" y "Aliémonos / Dona".

## 4. Públicos

| Orden | Público | Qué hace al llegar | Cómo nos encuentra hoy | Qué objeción tiene antes de actuar |
|---|---|---|---|---|
| 1 | Empresas e instituciones | Rellena el formulario de alianzas | **PENDIENTE** | Desconfianza: ¿existen de verdad, qué han hecho, a quién rinden cuentas |
| 2 | Jóvenes de Arequipa | Rellena "Únete" | Redes sociales | No saber qué implica el compromiso |
| 3 | Donantes | Escribe por WhatsApp o transfiere | **PENDIENTE** | No saber en qué se usa el dinero |
| 4 | Comunidad / beneficiarios | Lee, se informa | **PENDIENTE** | — |

Las objeciones del público 1 y 3 son la razón de que existan `/impacto/` y
`/transparencia/`: no son secciones decorativas, responden a la objeción que frena la
conversión.

## 5. Inventario de activos

| Activo | ¿Existe? | Estado | Notas |
|---|---|---|---|
| Documento guía de la organización | Sí | Disponible (PDF) | Fuente del contenido; ver `docs/PLAN.md` |
| Logo en vector | **PENDIENTE** | — | Hace falta SVG; bloquea Fases 4 y 5 |
| Manual de marca | **PENDIENTE** | Probablemente no existe | Si no existe, la Fase 4 lo define |
| Fotos | Parcial | Sin inventariar | **Autorizaciones sin verificar; crítico si aparecen menores** |
| Textos | Sí, parcial | En el documento guía | Reorganizar en Fase 3 |
| Cifras con respaldo | **No** | — | Bloqueo nº 4 |
| Documentos públicos (memorias, informes) | **PENDIENTE** | Sin aprobar para publicar | Bloquea `/transparencia/` |
| Testimonios | **No** | — | Con autorización |
| Logos de aliados | **PENDIENTE** | Sin permiso escrito | Municipalidad de Yanahuara, I.E. de Cerro Colorado, Comisaría de Casimiro Cuadros, entre otros |
| Dominio | **No** | — | Bloqueo nº 1 |
| Cuentas de redes | Existen | Sin recopilar las URL | Necesarias para `sameAs` del JSON-LD |

## 6. Operación

| | |
|---|---|
| Quién mantendrá el sitio | **PENDIENTE** (bloqueo nº 9) |
| Su nivel técnico | **PENDIENTE** — determina si el contenido va en Markdown, en un CMS o fijo |
| Frecuencia de contenido nuevo | **PENDIENTE** — decide si `/noticias/` tiene sentido; para una organización pequeña es lo que más ayuda al posicionamiento |
| Quién responde los formularios | **PENDIENTE** (bloqueo nº 10) |
| Dónde deben caer los envíos | Hoja de cálculo de Ccaytos + aviso por correo a **PENDIENTE** |
| Plazo de respuesta comprometido | **PENDIENTE** — un formulario sin dueño es peor que no tener formulario |

## 7. Infraestructura y dinero

| | |
|---|---|
| Dominio elegido | **PENDIENTE** (bloqueo nº 1) |
| Quién lo paga | **PENDIENTE** |
| Quién administra la cuenta | **PENDIENTE** — debe ser la organización, no una persona que puede irse |
| Hosting | GitHub Pages (gratis), repo idealmente en una organización de GitHub de Ccaytos (bloqueo nº 2) |
| Correo institucional | **PENDIENTE** — GitHub Pages no lo da; opciones: reenvío del registrador, Zoho Mail gratis, Google Workspace para ONG |
| Presupuesto para herramientas | **PENDIENTE** — afecta al plan de Figma (bloqueo nº 3) |

## 8. Límites y riesgos

- **Qué no debe mostrarse:** **PENDIENTE** — preguntar explícitamente por datos de
  beneficiarios, direcciones y cualquier cifra interna.
- **Restricciones legales / de datos:** hay formularios que recogen datos personales →
  hace falta aviso de privacidad. Fotos de menores → autorización del tutor.
- **Fecha límite y de dónde viene:** **PENDIENTE**. Nota del plan original: el proyecto
  "Sin Límites, Sin Etiquetas" (IYF, USD 1 500) se ejecuta en 2027; comprobar si eso
  impone una fecha real.

## 9. Referencias de gusto

| Sitio | Qué gusta exactamente | Qué no |
|---|---|---|
| [Ori Scan 2.0 (KOJI)](https://ori-koji-global.webflow.io) | Flujo completo y estilo: landing de conversión, 3D, scroll horizontal, scroll suave, preloader | — |
| [QADRI (KOJI)](https://webflow.com/made-in-webflow/website/qadri-koji-global) | El hilo que une capítulos | — |
| [Species in Pieces](http://species-in-pieces.com/) | Piezas que se juntan para formar una figura | — |
| [Unwoven (Codrops)](https://tympanus.net/codrops/?p=120129) | Imágenes que se tejen y deshilachan | Three.js: costo a evaluar |
| Age of Union · Farm Africa · Obama Foundation · SolarAid | Referencias de tono para ONG | — |

**Qué sitios le disgustan: PENDIENTE.** Las aversiones definen más rápido que los
gustos; falta preguntarlo.

## 10. MVP

Subconjunto de rutas, no recorte de puertas.

- **Rutas del MVP:** `/`, `/nosotros/`, `/ejes/`, `/aliados/` (con formulario),
  `/contacto/` — con el hilo en SVG/CSS.
- **Segunda etapa:** el 3D del hero, la galería tipo "Unwoven", `/transparencia/`,
  `/noticias/`, `/impacto/`, `/dona/`, `/galeria/`.

## 11. Concepto creativo aprobado

**"Un hilo que se vuelve tejido."** Cada voluntario es un hilo; juntos forman un tejido
fuerte. El hilo es a la vez el conductor **visual** (una línea que recorre y une las
secciones, y que persiste entre páginas vía view transitions) y **narrativo** del sitio.

Dirección visual a validar en la Fase 4: paleta "lana andina" (crudo/hueso, granate,
mostaza, terracota, verde) con un color por eje; tipografía display expresiva para
titulares + sans legible; texturas de fibra sutiles en SVG o noise ligero (nunca
imágenes pesadas); tono juvenil, cálido, local y creíble — no "ONG genérica".

## 12. Bloqueos de esta fase

Ver la tabla completa en `docs/ESTADO.md`. Los 10 bloqueos están **sin dueño y sin
fecha**: asignarlos es la acción más urgente del proyecto.
