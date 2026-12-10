# Estado del proyecto — Ccaytos AQP

> **Este archivo se lee al empezar cualquier sesión.** Dice en qué fase estamos, qué
> puertas están aprobadas y qué nos bloquea. Proceso completo: `.claude/PIPELINE.md`.

- **Fase actual:** 7 — Base técnica (scaffold)
- **Desde:** 2026-12-10
- **Próxima acción:** `/wf:scaffold` — proyecto Astro, generador de tokens, layout con
  SEO y las 17 rutas vacías. Es lo que permite renderizar la styleguide de la Fase 5′.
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
| 5′ | Maqueta en código | ruta `/estilos/` | ⬜ | — |
| 6+9 | Motion (spec + impl.) | `docs/06-motion.md` | ⬜ | — |
| 7 | Base técnica | repo + deploy | ⬜ | — |
| 8 | Páginas | sitio navegable | ⬜ | — |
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
| 3 | Datos de donación, correo, WhatsApp y redes | 8 | Miguel | 🔵 gestión externa |
| 4 | Logos de aliados con permiso | 8 | Miguel | 🔵 gestión externa |
| 5 | Documentos de transparencia | 8 | Miguel | 🔵 gestión externa |

**Bloqueos técnicos reales (sí frenan la fase siguiente):**

| # | Bloqueo | Bloquea fase | Dueño | Estado |
|---|---|---|---|---|
| A | ~~Logo en vector~~ | — | — | ✅ **resuelto**: el JPG 2048px bastó para derivar la paleta; el SVG se traza en la Fase 8 |
| B | ~~Plan de Figma~~ | — | — | ✅ **resuelto por ADR-0002**: no se usa Figma |
| C | **Cifras de impacto** — no se maquetan contadores sin dato respaldado | 8 | Miguel | ⚠️ abierto |
| D | **Fotos del eje educativo** — solo hay 2 en todo el archivo | 8 | Miguel | ⚠️ abierto |

Ninguno frena el scaffold ni la styleguide. Ambos frenan rutas concretas de la Fase 8.

## Decisiones registradas

| ADR | Decisión | Fecha |
|---|---|---|
| [0001](adr/0001-stack-mpa-astro-css-puro.md) | Sitio multipágina estático con Astro y CSS puro; se descarta SPA | 2026-12-09 |
| [0002](adr/0002-diseno-en-codigo.md) | Diseñar en código con styleguide viva; se descarta Figma | 2026-12-10 |
| [0003](adr/0003-reorden-fases.md) | Adelantar el scaffold antes de la maqueta; fusionar fases 6 y 9 | 2026-12-10 |

## Historial

### 2026-12-09 — Método instalado
Pipeline de 10 fases con puertas, skills, comandos `/wf:*` y plantillas instalados en
`.claude/`. El documento de análisis original quedó en `docs/PLAN.md` como referencia
histórica.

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
